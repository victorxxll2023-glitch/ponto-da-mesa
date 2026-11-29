'use strict';

// Usa os nomes e preços do mesmo cardápio que alimenta os pedidos.
function iniciarVitrine(cardapio) {
  const vitrine = document.querySelector('.hero-showcase');
  if (vitrine.dataset.ready || cardapio.length < 2) return;
  vitrine.dataset.ready = 'true';
  const viewport = vitrine.querySelector('.showcase-viewport');
  const counter = vitrine.querySelector('.showcase-counter');
  const progress = vitrine.querySelector('.showcase-progress span');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let hovered = false;
  let focused = false;
  let visible = true;
  let moving = false;
  let progressAnimation;
  let touchX = null;

  function criarSlide(position) {
    const produto = cardapio[position];
    const slide = document.createElement('figure');
    slide.className = 'hero-slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${position + 1} de ${cardapio.length}`);
    const media = document.createElement('div');
    media.className = 'hero-media';
    const image = document.createElement('img');
    image.src = `./assets/destaques/${produto.codigo}.webp`;
    image.alt = produto.nome;
    image.width = image.height = 1254;
    image.decoding = 'async';
    const caption = document.createElement('figcaption');
    const name = document.createElement('span');
    const price = document.createElement('strong');
    name.textContent = produto.nome;
    price.textContent = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(produto.preco);
    media.append(image);
    caption.append(name, price);
    slide.append(media, caption);
    return slide;
  }

  function programar() {
    if (reduced.matches || moving) return;
    if (!progressAnimation) {
      // A própria barra controla o tempo da troca para os dois ficarem juntos.
      progressAnimation = progress.animate([
        { transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }
      ], { duration: 4200, easing: 'linear', fill: 'forwards' });
      progressAnimation.onfinish = () => trocar(1);
    }
    const playing = !hovered && !focused && visible && !document.hidden && !document.body.classList.contains('site-opening');
    if (playing) progressAnimation.play();
    else progressAnimation.pause();
  }

  function atualizarControles() {
    counter.textContent = `${index + 1} / ${cardapio.length}`;
  }

  async function trocar(direction, manual = false) {
    if (moving) return;
    if (progressAnimation) progressAnimation.cancel();
    progressAnimation = null;
    moving = true;
    const nextIndex = (index + direction + cardapio.length) % cardapio.length;
    const next = criarSlide(nextIndex);
    const current = viewport.querySelector('.hero-slide');
    // Carrega a imagem antes da passagem para não mostrar um quadro vazio.
    try {
      await next.querySelector('img').decode();
    } catch {
      moving = false;
      programar();
      return;
    }
    current.setAttribute('aria-hidden', 'true');
    viewport.append(next);
    index = nextIndex;
    atualizarControles();
    if (!reduced.matches) {
      const options = { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' };
      const outgoing = current.animate([
        { transform: 'translateX(0)', opacity: 1 },
        { transform: `translateX(${-direction * 70}%)`, opacity: 0 }
      ], { ...options, fill: 'forwards' });
      const incoming = next.animate([
        { transform: `translateX(${direction * 75}%)`, opacity: 0 },
        { transform: 'translateX(0)', opacity: 1 }
      ], options);
      await Promise.allSettled([outgoing.finished, incoming.finished]);
    }
    current.remove();
    moving = false;
    if (manual) vitrine.querySelector('#showcase-status').textContent = `${cardapio[index].nome}, ${counter.textContent}`;
    programar();
  }

  viewport.replaceChildren(criarSlide(0));
  vitrine.querySelector('.showcase-controls').hidden = false;
  atualizarControles();
  document.querySelector('#showcase-prev').addEventListener('click', () => trocar(-1, true));
  document.querySelector('#showcase-next').addEventListener('click', () => trocar(1, true));
  vitrine.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') { hovered = true; programar(); }
  });
  vitrine.addEventListener('pointerleave', () => { hovered = false; programar(); });
  vitrine.addEventListener('focusin', () => { focused = true; programar(); });
  vitrine.addEventListener('focusout', event => {
    focused = vitrine.contains(event.relatedTarget);
    programar();
  });
  vitrine.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      trocar(event.key === 'ArrowRight' ? 1 : -1, true);
    }
  });
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse') touchX = event.clientX;
  });
  viewport.addEventListener('pointerup', event => {
    if (touchX !== null && Math.abs(event.clientX - touchX) > 45) trocar(event.clientX < touchX ? 1 : -1, true);
    touchX = null;
  });
  viewport.addEventListener('pointercancel', () => { touchX = null; });
  document.addEventListener('visibilitychange', programar);
  document.addEventListener('site:ready', programar);
  reduced.addEventListener('change', () => {
    if (progressAnimation) progressAnimation.cancel();
    progressAnimation = null;
    if (reduced.matches) {
      viewport.getAnimations({ subtree: true }).forEach(animation => animation.finish());
    }
    atualizarControles();
    programar();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      programar();
    }).observe(vitrine);
  }
  programar();
}
