'use strict';

const effectsReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let watchedProducts = [];

function revealElement(node) {
  node.classList.remove('motion-wait');
  node.classList.add('motion-revealed');
}

// Cada produto aparece uma vez ao entrar na tela.
const menuMotionObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    revealElement(entry.target);
    menuMotionObserver.unobserve(entry.target);
  }
}, { threshold: .08, rootMargin: '0px 0px 40px 0px' }) : null;

function prepareMenuMotion(nodes) {
  for (const old of watchedProducts) menuMotionObserver?.unobserve(old);
  watchedProducts = [];
  if (effectsReduced.matches || !menuMotionObserver) return;
  for (const node of nodes) {
    node.classList.add('motion-wait');
    menuMotionObserver.observe(node);
    watchedProducts.push(node);
  }
}

function animateBag() {
  if (effectsReduced.matches) return;
  for (const badge of document.querySelectorAll('#item-count, .bag-icon')) {
    badge.getAnimations().forEach(animation => animation.cancel());
    badge.animate([
      { transform: 'scale(1) rotate(0deg)' },
      { transform: 'scale(1.18) rotate(-7deg)', offset: .35 },
      { transform: 'scale(.96) rotate(4deg)', offset: .7 },
      { transform: 'scale(1) rotate(0deg)' }
    ], { duration: 420, easing: 'ease-out' });
  }
}

// A linha acompanha a categoria selecionada, inclusive depois de redimensionar.
const filterGroup = document.querySelector('.filters');
const filterIndicator = document.createElement('span');
filterIndicator.className = 'filter-indicator';
filterIndicator.setAttribute('aria-hidden', 'true');
filterGroup.append(filterIndicator);
filterGroup.classList.add('has-indicator');

function updateFilterIndicator() {
  const active = filterGroup.querySelector('.filter.active');
  filterIndicator.style.width = `${active.offsetWidth}px`;
  filterIndicator.style.transform = `translateX(${active.offsetLeft}px)`;
}
updateFilterIndicator();
window.addEventListener('resize', updateFilterIndicator);
document.fonts.ready.then(updateFilterIndicator);

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  if (!effectsReduced.matches && button.matches('.add-button, .checkout, .filter, .stepper button')) {
    button.getAnimations().forEach(animation => animation.cancel());
    button.animate([
      { transform: 'scale(.95)' }, { transform: 'scale(1.025)', offset: .55 }, { transform: 'scale(1)' }
    ], { duration: 240, easing: 'ease-out' });
  }
  if (button.matches('.filter')) {
    requestAnimationFrame(() => {
      updateFilterIndicator();
      if (!effectsReduced.matches) {
        document.querySelector('#menu-count').animate([
          { opacity: .3, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 240, easing: 'ease-out' });
      }
    });
  }
}, true);

// O teclado também revela o produto antes de chegar ao botão.
document.addEventListener('focusin', event => {
  const product = event.target.closest('.motion-wait');
  if (product) {
    revealElement(product);
    menuMotionObserver?.unobserve(product);
  }
});

effectsReduced.addEventListener('change', event => {
  if (!event.matches) return;
  document.querySelectorAll('.motion-wait').forEach(revealElement);
  menuMotionObserver?.disconnect();
  // Interrompe também efeitos de clique já iniciados.
  document.querySelectorAll('.bag-icon, #item-count, .add-button, .checkout, .filter, .stepper button')
    .forEach(node => node.getAnimations().forEach(animation => animation.cancel()));
});

const footer = document.querySelector('footer');
if (!effectsReduced.matches && menuMotionObserver) {
  footer.classList.add('motion-wait');
  menuMotionObserver.observe(footer);
}
