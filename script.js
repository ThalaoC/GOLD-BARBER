
const menu = document.getElementById('menu');
const menuButton = document.querySelector('.mobile-menu');

document.addEventListener('DOMContentLoaded', () => {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.hero-word', {
      opacity: 0, y: 10, duration: 0.36, stagger: 0.08, clearProps: 'opacity,transform'
    });

    ScrollTrigger.batch('.visit-highlights li', {
      start: 'top 98%',
      once: true,
      onEnter: cards => gsap.from(cards, {
        opacity: 0.25, y: 16, duration: 0.45, stagger: 0.08, clearProps: 'opacity,transform'
      })
    });
  });
});

if (menu && menuButton) {

  function fecharMenu() {
    menu.classList.remove('active');

    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    menuButton.textContent = '⋮';
  }

  function toggleMenu() {
    const aberto = menu.classList.toggle('active');

    menuButton.setAttribute(
      'aria-expanded',
      aberto ? 'true' : 'false'
    );

    menuButton.setAttribute(
      'aria-label',
      aberto ? 'Fechar menu' : 'Abrir menu'
    );

    menuButton.textContent = aberto ? '✕' : '⋮';
  }

  // Abre e fecha pelo botão de três pontos
  menuButton.addEventListener('click', toggleMenu);

  // Fecha ao clicar em um link
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', fecharMenu);
  });

  // Fecha ao pressionar Escape
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('active')) {
      fecharMenu();
      menuButton.focus();
    }
  });

  // Fecha ao voltar para a versão desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 700) {
      fecharMenu();
    }
  });

  // Fecha ao clicar fora do menu
  document.addEventListener('click', event => {
    const clicouNoMenu = menu.contains(event.target);
    const clicouNoBotao = menuButton.contains(event.target);

    if (!clicouNoMenu && !clicouNoBotao) {
      fecharMenu();
    }
  });

}
