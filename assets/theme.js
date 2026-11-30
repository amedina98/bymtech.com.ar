(() => {
  const root = document.documentElement;
  const key = 'bymtech-theme';
  let saved = 'light';
  try { saved = localStorage.getItem(key) || 'light'; } catch (_) {}
  root.dataset.theme = saved === 'dark' ? 'dark' : 'light';

  const nav = document.querySelector('.nav-inner, .nav-in');
  if (!nav) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  const render = () => {
    const dark = root.dataset.theme === 'dark';
    button.textContent = dark ? '☀' : '☾';
    button.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
    button.title = dark ? 'Modo claro' : 'Modo oscuro';
    button.setAttribute('aria-pressed', String(dark));
  };
  render();
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, root.dataset.theme); } catch (_) {}
    render();
  });
  nav.insertBefore(button, nav.querySelector('.menu-toggle, .nav-links, .nav-actions'));
})();
