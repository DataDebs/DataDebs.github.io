// Project filters
const buttons = document.querySelectorAll('[data-f]');
buttons.forEach(btn => btn.addEventListener('click', () => {
  buttons.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('.project').forEach(p => {
    p.hidden = btn.dataset.f !== 'all' && p.dataset.kind !== btn.dataset.f;
  });
}));

// Contact form: opens the visitor's email app with the message filled in
document.getElementById('fm').addEventListener('submit', event => {
  event.preventDefault();
  const f = new FormData(event.target);
  const body = `${f.get('m')}\n\n${f.get('n')}, ${f.get('e')}`;
  location.href = `mailto:anyanwudeborah15@gmail.com?subject=${encodeURIComponent(f.get('s'))}&body=${encodeURIComponent(body)}`;
});
