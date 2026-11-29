'use strict';

// A abertura dura 3 segundos e não depende do carregamento das imagens.
(() => {
  const intro = document.querySelector('#brand-intro');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!intro || !intro.showModal || reduced.matches) return;
  let timer;
  let moveTimer;
  let landingTimer;
  const animations = [];
  let finished = false;
  function finalizar() {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    clearTimeout(moveTimer);
    clearTimeout(landingTimer);
    intro.close();
    animations.forEach(animation => animation.cancel());
    document.body.classList.remove('site-opening', 'intro-revealing', 'intro-landed');
    document.dispatchEvent(new Event('site:ready'));
  }

  function levarAoCabecalho() {
    if (finished) return;
    intro.classList.add('intro-arriving');
    document.body.classList.add('intro-revealing');
    const parts = [
      [intro.querySelector('.intro-symbol'), document.querySelector('.topbar .brand img')],
      [intro.querySelector('.intro-name'), document.querySelector('.topbar .brand>span')]
    ];
    for (const [part, destination] of parts) {
      const start = part.getBoundingClientRect();
      const end = destination.getBoundingClientRect();
      if (!start.width || !end.width || end.bottom < 0) continue;
      const x = end.left - start.left;
      const y = end.top - start.top;
      const scaleX = end.width / start.width;
      const scaleY = end.height / start.height;
      animations.push(part.animate([
        { transform: 'translate(0, 0) scale(1)' },
        { transform: `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})` }
      ], { duration: 800, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' }));
    }
    landingTimer = setTimeout(() => {
      if (finished) return;
      // Troca pela marca real do cabeçalho quando as duas já estão alinhadas.
      document.body.classList.add('intro-landed');
      for (const [part] of parts) {
        animations.push(part.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 200, easing: 'ease-out', fill: 'forwards'
        }));
      }
    }, 800);
  }
  document.body.classList.add('site-opening');
  intro.showModal();
  // Não há botão de pular; a abertura se encerra automaticamente.
  intro.addEventListener('cancel', event => event.preventDefault());
  moveTimer = setTimeout(levarAoCabecalho, 2000);
  timer = setTimeout(finalizar, 3000);
  reduced.addEventListener('change', event => {
    if (event.matches) finalizar();
  });
})();
