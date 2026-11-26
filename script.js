
const menu = document.getElementById('menu');
const menuButton = document.querySelector('.mobile-menu');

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
    if (event.key === 'Escape') {
      fecharMenu();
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