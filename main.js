// Live clocks
function fmt(tz, opts) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...opts }).format(new Date());
}
function tickClocks() {
  document.querySelectorAll('[data-clock]').forEach(el => {
    const tz = el.dataset.clock;
    const short = el.hasAttribute('data-short');
    const t = fmt(tz, short ? { hour: '2-digit', minute: '2-digit', hour12: false }
                            : { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    el.textContent = el.dataset.city ? `${el.dataset.city}, ${t}` : t;
  });
  document.querySelectorAll('[data-date]').forEach(el => {
    el.textContent = fmt(el.dataset.date, { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^(\w+) /, '$1, ');
  });
  // Map order, heading east from Tel Aviv around the globe
  const cities = [['Tel Aviv', 'Asia/Jerusalem'], ['Tokyo', 'Asia/Tokyo'], ['Sydney', 'Australia/Sydney'],
                  ['Hawaii', 'Pacific/Honolulu'], ['Los Angeles', 'America/Los_Angeles'], ['New York', 'America/New_York'],
                  ['London', 'Europe/London']];
  const time = tz => fmt(tz, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const date = fmt('Asia/Jerusalem', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^(\w+) /, '$1, ');
  const parts = cities.map(([c, tz], i) => `${c}, ${time(tz)}` + (i === 0 ? ` · ${date}` : ''));
  const html = parts.map(p => `<span class="tk">${p}</span>`).join('');
  document.querySelectorAll('[data-ticker]').forEach(el => { el.innerHTML = html; });
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
}
tickClocks();
setInterval(tickClocks, 1000);

// Mood image crossfade, every 3s
const mood = document.querySelectorAll('.mood img');
let mi = 0;
if (mood.length > 1) {
  setInterval(() => {
    mood[mi].classList.remove('is-on');
    mi = (mi + 1) % mood.length;
    mood[mi].classList.add('is-on');
  }, 3000);
}

// Accordion: smooth open/close, one sprint open at a time
const sprints = [...document.querySelectorAll('.sprint')];
const EASE_OPEN = 'cubic-bezier(.2,.7,.2,1)', EASE_CLOSE = 'cubic-bezier(.4,0,.2,1)';
function openSprint(d) {
  const body = d.querySelector('.sprint__body');
  d.classList.remove('is-closing');
  d.open = true;
  const h = body.scrollHeight;
  body.animate([{ height: '0px', opacity: 0, transform: 'translateY(-8px)' },
                { height: h + 'px', opacity: 1, transform: 'none' }],
               { duration: 600, easing: EASE_OPEN });
}
function closeSprint(d) {
  if (!d.open || d.classList.contains('is-closing')) return;
  const body = d.querySelector('.sprint__body');
  d.classList.add('is-closing');
  const a = body.animate([{ height: body.scrollHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
                         { duration: 420, easing: EASE_CLOSE });
  a.onfinish = () => { d.open = false; d.classList.remove('is-closing'); };
}
sprints.forEach(d => {
  d.querySelector('summary').addEventListener('click', e => {
    e.preventDefault();
    if (d.open && !d.classList.contains('is-closing')) { closeSprint(d); return; }
    sprints.forEach(o => { if (o !== d) closeSprint(o); });
    openSprint(d);
  });
});

// Soft reveal on scroll (staggered)
const revealSel = ['.intro .big','.intro__links','.index .head','.row','.wordmark img','.grid figure','.trusted',
  '.how .head','.sprint','.mood','.process__title','.steps li','.talk','.footer__cols > div','.footer__bottom'];
const items = document.querySelectorAll(revealSel.join(','));
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  items.forEach(el => {
    el.classList.add('reveal');
    const sibs = [...el.parentElement.children].filter(c => c.matches(revealSel.join(',')));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 70 + 'ms';
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach(el => io.observe(el));
}
