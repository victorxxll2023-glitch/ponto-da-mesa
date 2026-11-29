'use strict';

const money = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const cart = new Map();
let products = [];
let activeCategory = 'Todos';
let submitting = false;
let toastTimer;
const addedTimers = new WeakMap();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = selector => document.querySelector(selector);
const apiBase = (window.PONTO_API_BASE || '').replace(/\/$/, '');

// Elementos recebem texto, sem interpretar dados da API como HTML.
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function notify(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 2200);
}

function showAdded(button) {
  clearTimeout(addedTimers.get(button));
  button.textContent = 'Adicionado ✓';
  button.classList.add('is-added');
  addedTimers.set(button, setTimeout(() => {
    button.textContent = 'Adicionar +';
    button.classList.remove('is-added');
    addedTimers.delete(button);
  }, 900));
}

// Destaca só o produto alterado e os valores que acabaram de mudar.
function highlightOrder(code, totalChanged) {
  if (reducedMotion.matches) return;
  const row = $('#cart').querySelector(`.cart-item[data-product="${code}"]`);
  if (row) {
    row.animate([{ backgroundColor: '#b932201a' }, { backgroundColor: 'transparent' }], { duration: 400, easing: 'ease-out' });
    row.querySelector('.cart-quantity').animate([
      { opacity: .4, transform: 'translateY(4px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 220, easing: 'ease-out' });
  }
  if (totalChanged) {
    for (const total of [$('#total'), $('#mobile-total')]) {
      total.getAnimations().forEach(animation => animation.cancel());
      total.animate([{ color: '#b93220', opacity: .5 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' });
    }
  }
}

// O estado do pedido muda na hora; a saída visual não bloqueia outros cliques.
function animateRemoval(removed, oldPositions, oldBottom) {
  if (reducedMotion.matches || !removed.length) return;
  for (const { row, rect } of removed) {
    row.classList.add('leaving-item');
    row.inert = true;
    row.setAttribute('aria-hidden', 'true');
    Object.assign(row.style, {
      position: 'fixed', left: `${rect.left}px`, top: `${rect.top}px`,
      width: `${rect.width}px`, height: `${rect.height}px`
    });
    document.body.append(row);
    const exit = row.animate([
      { opacity: 1, transform: 'translateX(0)' },
      { opacity: 0, transform: 'translateX(12px)' }
    ], { duration: 180, easing: 'ease-out', fill: 'forwards' });
    exit.finished.catch(() => {}).finally(() => row.remove());
  }
  const remaining = [...$('#cart').querySelectorAll('.cart-item')];
  for (const row of [...remaining, $('.order-bottom')]) {
    const oldTop = row.classList.contains('order-bottom') ? oldBottom : oldPositions.get(row.dataset.product);
    if (oldTop === undefined) continue;
    const distance = oldTop - row.getBoundingClientRect().top;
    if (!distance) continue;
    row.getAnimations().forEach(animation => animation.cancel());
    row.animate([{ transform: `translateY(${distance}px)` }, { transform: 'translateY(0)' }], {
      duration: 220, easing: 'cubic-bezier(.22,1,.36,1)'
    });
  }
}

// A cópia voa até a miniatura do mesmo produto no resumo do pedido.
function flyToOrderItem(photo, code) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !photo.animate) return;
  const target = $(`.cart-photo[data-product="${code}"]`);
  if (!target) return;
  const start = photo.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  if (!start.width || !end.width) return;

  // Evita acumular cópias quando vários itens são adicionados rapidamente.
  const previous = document.querySelectorAll('.flying-item');
  if (previous.length >= 5) previous[0].getAnimations().forEach(animation => animation.cancel());
  const flying = element('img', 'flying-item');
  flying.src = target.currentSrc || target.src;
  flying.dataset.destination = code;
  flying.alt = '';
  flying.setAttribute('aria-hidden', 'true');
  Object.assign(flying.style, {
    left: `${start.left}px`, top: `${start.top}px`,
    width: `${start.width}px`, height: `${start.height}px`
  });
  document.body.append(flying);

  const dx = end.left + end.width / 2 - (start.left + start.width / 2);
  const dy = end.top + end.height / 2 - (start.top + start.height / 2);
  const lift = Math.min(100, Math.max(35, start.top - 16));
  const endScale = Math.min(1, end.width / start.width);
  const frames = [];
  for (let step = 0; step <= 12; step++) {
    const progress = step / 12;
    const x = dx * progress;
    const y = dy * progress - Math.sin(Math.PI * progress) * lift;
    frames.push({
      offset: progress,
      transform: `translate(${x}px, ${y}px) scale(${1 - progress * (1 - endScale)}) rotate(${Math.sin(Math.PI * progress) * -8}deg)`,
      opacity: progress < .8 ? 1 : (1 - progress) / .2
    });
  }
  const flight = flying.animate(frames, { duration: 650, easing: 'cubic-bezier(.2,.65,.3,1)', fill: 'forwards' });
  flight.finished.then(() => {
    // Busca novamente porque outro clique pode ter atualizado o resumo.
    const landing = $(`.cart-photo[data-product="${code}"]`);
    if (landing && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      landing.animate([
        { transform: 'scale(1)' }, { transform: 'scale(1.16)', offset: .45 }, { transform: 'scale(1)' }
      ], { duration: 240, easing: 'ease-out' });
    }
  }).catch(() => {}).finally(() => flying.remove());
}

async function loadMenu() {
  $('#products').setAttribute('aria-busy', 'true');
  try {
    const response = await fetch(`${apiBase}/api/cardapio`);
    if (!response.ok) throw new Error('Falha ao carregar');
    products = await response.json();
    renderProducts();
    if (typeof iniciarVitrine === 'function') iniciarVitrine(products);
  } catch {
    const message = element('div', 'loading', 'Não foi possível carregar o cardápio. Confira se o sistema está em execução.');
    const retry = element('button', 'retry', 'Tentar novamente');
    retry.addEventListener('click', loadMenu);
    message.append(document.createElement('br'), retry);
    $('#products').replaceChildren(message);
    $('#menu-count').textContent = '';
  } finally {
    $('#products').setAttribute('aria-busy', 'false');
  }
}

function renderProducts() {
  const filtered = products.filter(p => activeCategory === 'Todos' || p.categoria === activeCategory);
  $('#menu-count').textContent = `${filtered.length} opções`;
  const nodes = filtered.map((product, index) => {
    const article = element('article', 'product');
    article.style.setProperty('--item-delay', `${Math.min(index, 4) * 55}ms`);
    const detail = element('div', 'product-detail');
    detail.append(element('span', 'product-code', `Cód. ${product.codigo}`));
    detail.append(element('h3', '', product.nome), element('p', 'description', product.descricao), element('span', 'price', money(product.preco)));
    const photo = element('img', 'product-image');
    photo.src = `./assets/produtos/${product.codigo}.webp`;
    photo.alt = '';
    photo.width = 104;
    photo.height = 104;
    photo.loading = 'lazy';
    photo.decoding = 'async';
    const add = element('button', 'add-button', 'Adicionar +');
    add.setAttribute('aria-label', `Adicionar ${product.nome}`);
    add.dataset.product = product.codigo;
    add.disabled = submitting;
    add.addEventListener('click', event => {
      const quantity = cart.get(product.codigo) || 0;
      if (quantity >= 99) return notify('O limite é de 99 unidades por produto.');
      cart.set(product.codigo, quantity + 1);
      $('#order-error').textContent = '';
      renderCart(undefined, undefined, product.codigo);
      showAdded(add);
      if (event.detail > 0) flyToOrderItem(photo, product.codigo);
      notify(`${product.nome} adicionado ao pedido.`);
    });
    article.append(photo, detail, add);
    return article;
  });
  $('#products').replaceChildren(...(nodes.length ? nodes : [element('p', 'loading', 'Nenhum produto nesta categoria.')]));
  if (typeof prepareMenuMotion === 'function') prepareMenuMotion(nodes);
}

function renderCart(focusCode, focusAction, changedCode) {
  const oldRows = [...$('#cart').querySelectorAll('.cart-item')];
  const oldPositions = new Map(oldRows.map(row => [row.dataset.product, row.getBoundingClientRect().top]));
  const removed = oldRows.filter(row => !cart.has(Number(row.dataset.product)))
    .map(row => ({ row, rect: row.getBoundingClientRect() }));
  const oldBottom = $('.order-bottom').getBoundingClientRect().top;
  const oldTotal = $('#total').textContent;
  const oldUnits = Number($('#item-count').textContent);
  let units = 0;
  // Soma em centavos para evitar imprecisões no resumo apresentado no navegador.
  let totalCents = 0;
  const nodes = [];
  for (const [code, quantity] of cart) {
    const product = products.find(p => p.codigo === code);
    if (!product) continue;
    units += quantity;
    const cents = Math.round(Number(product.preco) * 100) * quantity;
    totalCents += cents;
    const article = element('article', 'cart-item');
    article.dataset.product = code;
    const photo = element('img', 'cart-photo');
    photo.dataset.product = code;
    photo.src = `./assets/destaques/${code}.webp`;
    photo.alt = '';
    photo.width = 64;
    photo.height = 64;
    photo.decoding = 'async';
    const header = element('div', 'cart-item-header');
    header.append(element('h3', '', product.nome), element('strong', '', money(cents / 100)));
    const actions = element('div', 'cart-actions');
    const stepper = element('div', 'stepper');
    stepper.setAttribute('role', 'group');
    stepper.setAttribute('aria-label', `Quantidade de ${product.nome}`);
    const minus = element('button', '', '−');
    minus.setAttribute('aria-label', `Diminuir ${product.nome}`);
    minus.disabled = submitting || quantity === 1;
    minus.dataset.cartCode = code;
    minus.dataset.action = 'minus';
    minus.addEventListener('click', () => { cart.set(code, quantity - 1); renderCart(code, 'minus', code); });
    const value = element('span', 'cart-quantity', quantity);
    value.setAttribute('aria-live', 'polite');
    const plus = element('button', '', '+');
    plus.setAttribute('aria-label', `Aumentar ${product.nome}`);
    plus.disabled = submitting || quantity === 99;
    plus.dataset.cartCode = code;
    plus.dataset.action = 'plus';
    plus.addEventListener('click', () => { cart.set(code, quantity + 1); renderCart(code, 'plus', code); });
    stepper.append(minus, value, plus);
    const remove = element('button', 'remove-button', 'Remover');
    remove.setAttribute('aria-label', `Remover ${product.nome}`);
    remove.disabled = submitting;
    remove.addEventListener('click', () => {
      const codes = [...cart.keys()];
      const nextCode = codes.find(c => c !== code);
      cart.delete(code);
      renderCart(nextCode, 'plus', code);
      if (!cart.size) document.querySelector('.add-button')?.focus();
      notify(`${product.nome} removido.`);
    });
    actions.append(stepper, remove);
    article.append(photo, header, element('p', 'cart-unit', `${money(product.preco)} por unidade`), actions);
    nodes.push(article);
  }
  if (!nodes.length) {
    const empty = element('div', 'empty-cart');
    const symbol = element('img', 'empty-symbol');
    symbol.src = './logo.svg';
    symbol.alt = '';
    symbol.width = 56;
    symbol.height = 56;
    symbol.setAttribute('aria-hidden', 'true');
    empty.append(symbol, element('strong', '', 'Sua mesa está esperando'), element('p', '', 'Adicione seus favoritos do cardápio para começar.'));
    nodes.push(empty);
  }
  $('#cart').replaceChildren(...nodes);
  $('#item-count').textContent = units;
  $('#item-count').setAttribute('aria-label', `${units} unidades no pedido`);
  $('#total').textContent = money(totalCents / 100);
  $('#mobile-total').textContent = money(totalCents / 100);
  // Não anima o esvaziamento que acontece atrás da confirmação do pedido.
  if (!$('#confirmation').open) {
    animateRemoval(removed, oldPositions, oldBottom);
    if (changedCode !== undefined) highlightOrder(changedCode, oldTotal !== $('#total').textContent);
    if (units !== oldUnits && typeof animateBag === 'function') animateBag();
  }
  $('#checkout').disabled = !cart.size || submitting;
  $('#checkout').setAttribute('aria-busy', String(submitting));
  $('#checkout').textContent = submitting ? 'Registrando pedido…' : 'Confirmar pedido ↗';
  if (focusCode !== undefined) {
    const target = document.querySelector(`[data-cart-code="${focusCode}"][data-action="${focusAction}"]`);
    if (target && !target.disabled) target.focus();
    else document.querySelector(`[data-cart-code="${focusCode}"]:not(:disabled)`)?.focus();
  }
}

async function submitOrder() {
  if (!cart.size || submitting) return;
  submitting = true;
  $('#order-error').textContent = '';
  renderCart();
  document.querySelectorAll('.add-button').forEach(button => { button.disabled = true; });
  try {
    const response = await fetch(`${apiBase}/api/pedidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itens: [...cart].map(([codigoProduto, quantidade]) => ({ codigoProduto, quantidade })) })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.mensagem || 'Não foi possível registrar o pedido.');
    const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' }).format(new Date(result.criadoEm));
    $('#receipt-number').textContent = `Pedido #${String(result.id).padStart(4, '0')} · ${date}`;
    $('#receipt-items').replaceChildren(...result.itens.map((item, index) => {
      const line = element('div', 'receipt-line');
      line.style.setProperty('--receipt-delay', `${280 + index * 45}ms`);
      const photo = element('img', 'receipt-photo');
      photo.src = `./assets/destaques/${item.codigoProduto}.webp`;
      photo.alt = '';
      photo.width = 48;
      photo.height = 48;
      line.append(photo, element('span', '', `${item.quantidade} × ${item.nome}`), element('strong', '', money(item.subtotal)));
      return line;
    }));
    // A confirmação usa o total calculado pelo Java.
    $('#receipt-total').textContent = money(result.total);
    cart.clear();
    $('#confirmation').showModal();
    $('#new-order').focus();
  } catch (error) {
    $('#order-error').textContent = error instanceof TypeError
      ? 'Não foi possível confirmar a resposta do servidor. Confira a conexão antes de tentar novamente.'
      : error.message;
  } finally {
    submitting = false;
    renderCart();
    document.querySelectorAll('.add-button').forEach(button => { button.disabled = false; });
  }
}

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.category;
  document.querySelectorAll('.filter').forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  renderProducts();
}));
$('#checkout').addEventListener('click', submitOrder);
$('#new-order').addEventListener('click', () => $('#confirmation').close());
$('#confirmation').addEventListener('close', () => document.querySelector('.add-button')?.focus());
renderCart();
loadMenu();
