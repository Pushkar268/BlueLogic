document.documentElement.classList.add('js');
const $ = (s) => document.querySelector(s);
const menu = $('#menu'), nav = $('#nav'), form = $('#form'), status = $('#status');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

const ports = document.querySelectorAll('.port');
function select(port) {
  const d = document.getElementById(port.dataset.id);
  ports.forEach((p) => p.removeAttribute('aria-current'));
  port.setAttribute('aria-current', 'true');
  $('#r-title').textContent = d.dataset.title;
  $('#r-what').textContent = d.dataset.what;
  $('#r-quote').dataset.service = d.dataset.title;
  const box = $('.readout > div');
  box.classList.remove('swap');
  void box.offsetWidth;
  box.classList.add('swap');
}
ports.forEach((p) => p.addEventListener('click', (e) => { e.preventDefault(); select(p); }));
select(ports[0]);

document.querySelectorAll('.quote').forEach((a) =>
  a.addEventListener('click', () => { form.elements.service.value = a.dataset.service; }));

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, phone, service, message } = form.elements;
  const digits = phone.value.replace(/\D/g, '').length;
  const nameOk = name.value.trim() !== '';
  const phoneOk = /^[0-9+()\-\s]+$/.test(phone.value) && digits >= 10 && digits <= 15;
  name.setAttribute('aria-invalid', String(!nameOk));
  phone.setAttribute('aria-invalid', String(!phoneOk));
  if (!nameOk || !phoneOk) {
    status.textContent = !nameOk ? 'Enter your name.' : 'Enter a phone number with at least 10 digits.';
    (nameOk ? phone : name).focus();
    return;
  }
  status.textContent = '';
  const text = `Enquiry from ${name.value.trim()}\nPhone: ${phone.value.trim()}\nService: ${service.value}\n${message.value.trim()}`;
  window.open('https://wa.me/919867699331?text=' + encodeURIComponent(text), '_blank', 'noopener');
});

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
if (motion && 'IntersectionObserver' in window) {
  // One tour of the ten ports; stops as soon as the visitor touches the panel.
  const rack = $('.rack'), readout = $('.readout');
  let i = 0, timer;
  const stop = () => { clearInterval(timer); readout.setAttribute('aria-live', 'polite'); };
  ['pointerenter', 'pointerdown', 'focusin'].forEach((t) => rack.addEventListener(t, stop, { once: true }));
  readout.setAttribute('aria-live', 'off');
  timer = setInterval(() => {
    i += 1;
    select(ports[i % ports.length]);
    if (i >= ports.length) stop();
  }, 1400);

  const seen = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add(en.target.matches('.steps') ? 'run' : 'in');
    seen.unobserve(en.target);
  }), { threshold: 0.12 });
  document.querySelectorAll('.group, .steps li, dl, form').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal'); seen.observe(el); }
  });
  seen.observe($('.steps'));
}

const pause = $('#pause');
if (motion) pause.hidden = false;
pause.addEventListener('click', () => {
  const on = $('.hero').classList.toggle('paused');
  pause.setAttribute('aria-pressed', String(on));
  pause.textContent = on ? 'Play animation' : 'Pause animation';
});
