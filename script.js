const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
}
document.querySelectorAll('.year').forEach(node => node.textContent = new Date().getFullYear());
const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a[data-page]').forEach(link => {
  const match = (current === '' || current === 'index.html') ? 'home' : current.replace('.html','');
  if (link.dataset.page === match) link.classList.add('active');
});