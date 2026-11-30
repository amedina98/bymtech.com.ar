document.querySelectorAll('.agent-more').forEach(button => {
  button.addEventListener('click', () => {
    const detail = button.nextElementSibling;
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    button.textContent = open ? 'Qué puede aportar' : 'Ocultar detalles';
    detail.hidden = open;
  });
});

document.querySelectorAll('.mascot-bubble').forEach(button => {
  button.addEventListener('click', () => {
    const open = button.classList.toggle('is-open');
    button.querySelector('.bubble-text').textContent = open ? button.dataset.tip : '¡Hola! Soy Flui.';
    button.setAttribute('aria-expanded', String(open));
  });
});
