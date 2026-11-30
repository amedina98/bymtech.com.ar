const helper = document.querySelector('.portal-helper');
if (helper) {
  helper.addEventListener('click', () => {
    const open = helper.getAttribute('aria-expanded') === 'true';
    helper.setAttribute('aria-expanded', String(!open));
    helper.querySelector('.helper-text').textContent = open
      ? '¡Hola! Te muestro cómo se ordena el trabajo.'
      : 'Cotizaciones, pedidos, comprobantes y pagos quedan visibles para cada proveedor.';
  });
}
