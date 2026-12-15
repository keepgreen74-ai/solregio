const menuInicio = document.querySelector('.inicio .menu');
function abrirMenu(abierto) {
  menuInicio.setAttribute('aria-expanded', String(abierto));
}
menuInicio.addEventListener('click', () => abrirMenu(menuInicio.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menuInicio.contains(event.target)) abrirMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuInicio.getAttribute('aria-expanded') === 'true') {
    abrirMenu(false);
    menuInicio.focus();
  }
});
