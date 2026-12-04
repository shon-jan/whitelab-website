{
  // Set to a form endpoint (e.g. Formspree / Webflow / Cloudflare worker) to deliver briefs for real.
  const FORM_ENDPOINT = '';
  const EMAIL = 'hello@whitelab.work';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // ---- clocks
  const fmt = (tz, opts) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, ...(tz === 'local' ? {} : { timeZone: tz }), ...opts }).format(new Date());
  const cities = [['Tel Aviv', 'Asia/Jerusalem'], ['Reykjavík', 'Atlantic/Reykjavik'], ['Tokyo', 'Asia/Tokyo'], ['New York', 'America/New_York'], ['Lisbon', 'Europe/Lisbon'], ['Sydney', 'Australia/Sydney'], ['Los Angeles', 'America/Los_Angeles']];
  function tickText() {
    const day = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Jerusalem' }).format(new Date());
    const parts = cities.map(([c, tz], i) => `${c}, ${fmt(tz, { second: '2-digit' })}` + (i === 0 ? `  ·  ${day}` : ''));
    return parts.join('  ·  ') + '  ·  ';
  }
  function renderClocks() {
    const t = tickText();
    for (const el of $$('[data-clock]')) {
      if (!el.children.length) { el.innerHTML = '<span></span><span></span>'; }
      for (const s of el.children) s.textContent = ' ' + t;
    }
    for (const el of $$('[data-tz]')) el.textContent = fmt(el.dataset.tz);
  }
  renderClocks(); const clockTimer = setInterval(renderClocks, 1000);

  // ---- menu
  const menu = $('#menu');
  const setMenu = on => { menu.classList.toggle('on', on); menu.setAttribute('aria-hidden', !on); document.body.style.overflow = on ? 'hidden' : ''; };
  $$('[data-open-menu]').forEach(b => b.addEventListener('click', () => setMenu(true)));
  $$('[data-close-menu]').forEach(b => b.addEventListener('click', () => setMenu(false)));
  $$('#menu .links a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  // ---- copy email
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); b.textContent = 'Copied ✓'; }
    catch { b.textContent = EMAIL; }
    setTimeout(() => (b.textContent = 'Copy'), 1800);
  }));

  // ---- accordion
  $$('.acc').forEach(a => $('button', a).addEventListener('click', () => {
    const open = !a.classList.contains('on');
    $$('.acc').forEach(x => { x.classList.remove('on'); $('button', x).setAttribute('aria-expanded', 'false'); $('.pm', x).textContent = '+'; });
    if (open) { a.classList.add('on'); $('button', a).setAttribute('aria-expanded', 'true'); $('.pm', a).textContent = '−'; }
  }));

  // ---- mood image rotate
  const rot = $('[data-rotate]');
  if (rot) { let i = 0; const ims = $$('img', rot); setInterval(() => { ims[i].classList.remove('on'); i = (i + 1) % ims.length; ims[i].classList.add('on'); }, 3500); }

  // ---- deliverables fill on scroll
  const fillObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); }), { rootMargin: '0px 0px -40% 0px' });
  $$('[data-fill] li').forEach(li => fillObs.observe(li));

  // ---- form
  const md = $('#form'), fm = $('form', md), sent = $('[data-sent]', md);
  const openForm = (sprint) => {
    setMenu(false); fm.hidden = false; sent.hidden = true; md.classList.add('on'); document.body.style.overflow = 'hidden';
    if (sprint) $$('[data-group=sprint] button', md).forEach(b => b.setAttribute('aria-pressed', b.textContent === sprint));
    setTimeout(() => $('#f-name').focus(), 50);
  };
  const closeForm = () => { md.classList.remove('on'); document.body.style.overflow = ''; };
  $$('[data-open-form]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openForm(b.dataset.sprint); }));
  $$('[data-close-form]').forEach(b => b.addEventListener('click', closeForm));
  md.addEventListener('click', e => { if (e.target === md) closeForm(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeForm(); setMenu(false); } });
  $$('.chips', md).forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b)); }));
  fm.addEventListener('submit', async e => {
    e.preventDefault();
    const pick = g => $(`[data-group=${g}] [aria-pressed=true]`, md)?.textContent || '';
    const data = { sprint: pick('sprint'), when: pick('when'), name: $('#f-name').value.trim(), email: $('#f-email').value.trim(), message: $('#f-msg').value.trim() };
    const note = $('[data-note]', fm);
    if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email)) { note.textContent = 'Add your name and a valid email.'; note.className = 'err'; return; }
    if (FORM_ENDPOINT) {
      try { const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); if (!r.ok) throw 0;
        $('[data-sent-text]', md).textContent = 'We’ll reply within one business day with a sprint plan.'; }
      catch { note.textContent = `Something went wrong. Write to ${EMAIL}.`; note.className = 'err'; return; }
    } else {
      const body = `Sprint: ${data.sprint}\nStart: ${data.when}\nName: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('New project — ' + data.sprint)}&body=${encodeURIComponent(body)}`;
      $('h3', sent).textContent = 'Almost there.';
      $('[data-sent-text]', md).textContent = `Your email app should open with the brief ready to send. If it didn’t, write to ${EMAIL}.`;
    }
    fm.hidden = true; sent.hidden = false;
  });
}
