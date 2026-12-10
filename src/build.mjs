import fs from 'node:fs';
const OUT = new URL('../', import.meta.url).pathname;

const LOGO = `<svg viewBox="0 0 134 23" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-label="Whitelab" role="img"><path d="M121.757 20.32V22.4H117.597V0H121.757V8.48C122.461 7.296 124.253 6.08 126.365 6.08C130.877 6.08 133.469 9.984 133.469 14.4C133.469 18.816 130.877 22.72 126.365 22.72C124.253 22.72 122.461 21.504 121.757 20.32ZM125.405 19.36H125.661C127.709 19.36 129.309 17.344 129.309 14.368C129.309 11.392 127.741 9.44 125.661 9.44H125.405C123.485 9.44 121.757 11.424 121.757 14.4C121.757 17.376 123.485 19.36 125.405 19.36Z"/><path d="M115.551 22.4H111.647C111.551 21.952 111.487 21.312 111.455 20.448C110.463 21.856 108.767 22.72 106.719 22.72C103.839 22.72 101.471 20.864 101.471 18.016C101.471 14.784 103.903 13.024 107.327 12.736L111.359 12.384V12C111.359 10.528 110.335 9.43999 108.799 9.43999H108.543C107.007 9.43999 106.079 10.368 105.951 11.36H101.791C102.111 8.31999 104.735 6.07999 108.671 6.07999C112.703 6.07999 115.391 8.15999 115.391 11.84V18.88C115.391 20.48 115.455 21.664 115.551 22.4ZM111.359 15.872V15.424L107.903 15.776C106.655 15.872 105.567 16.544 105.567 17.728C105.567 18.72 106.399 19.36 107.551 19.36H107.807C109.663 19.36 111.359 17.888 111.359 15.872Z"/><path d="M83.7466 22.4V0H88.0666V18.56H100.707V22.4H83.7466Z"/><path d="M66.0181 14.4C66.0181 9.59999 68.9301 6.07999 73.6341 6.07999C78.3381 6.07999 80.9301 9.50399 80.9301 14.208C80.9301 14.528 80.8981 15.04 80.8661 15.712H70.0501C70.1781 17.856 71.9701 19.36 73.6661 19.36H73.9221C75.4261 19.36 76.4501 18.496 76.7381 17.344H80.8661C80.0981 20.512 77.5381 22.72 73.6341 22.72C69.5061 22.72 66.0181 19.584 66.0181 14.4ZM70.0501 12.512H76.8981C76.7701 10.624 75.3621 9.43999 73.6021 9.43999H73.3461C71.5861 9.43999 70.1781 10.624 70.0501 12.512Z"/><path d="M56.8512 18.24V9.75998H53.5552V6.39997H56.8512V1.21597H61.0112V6.39997H64.5952V9.75998H61.0112V17.12C61.0112 18.56 61.3312 18.88 62.7712 18.88H65.0752V22.4H61.0112C58.3232 22.4 56.8512 20.96 56.8512 18.24Z"/><path d="M47.6776 22.4V6.4H51.8376V22.4H47.6776ZM47.5176 4.32V0H51.9976V4.32H47.5176Z"/><path d="M30.9502 22.4V0H35.1102V8.736C36.1022 7.104 37.8942 6.08 39.9422 6.08C43.6542 6.08 45.5102 8.48 45.5102 12.16V22.4H41.3502V12.64C41.3502 10.56 40.4542 9.44 38.8222 9.44H38.5662C36.6462 9.44 35.1102 11.296 35.1102 13.504V22.4H30.9502Z"/><path d="M24.64 0H29.12L23.584 22.4H17.984L14.592 6.112L11.104 22.4H5.504L0 0H4.448L8.448 17.728L11.968 0H17.248L20.768 17.76L24.64 0Z"/></svg>`;

const EMAIL = 'hello@whitelab.work';
const img = (id, alt = '') => `<img src="assets/img/${id}.webp" alt="${alt}" loading="lazy">`;
const two = (a, b) => `${a} <span class="soft">${b}</span>`;

const clients = [
  { n: 1, discipline: 'Brand Identity, Website', industry: 'AI', sprint: 'Brand + Website Sprint', services: 'Brand Identity, Website', ind: 'AI, Logistics',
    desc: 'An identity system for an AI logistics platform heading into its Series A.',
    title: 'An identity system and website for an AI logistics platform heading into Series A.', short: 'An identity system and website for an AI logistics platform heading into Series A.' },
  { n: 2, discipline: 'Brand, Product', industry: 'Health', sprint: 'Brand + Website Sprint', services: 'Brand, Product', ind: 'Health',
    desc: 'From stealth to launch: brand, website and product UI in six weeks.',
    title: 'From stealth to launch: brand, website and product UI in six weeks.', short: 'From stealth to launch in six weeks.' },
  { n: 3, discipline: 'Pitch Deck, Storytelling', industry: 'Fintech', sprint: 'Pitch Sprint', services: 'Pitch Deck, Storytelling', ind: 'Fintech',
    desc: 'A seed-round narrative and pitch deck built in a one-week sprint.',
    title: 'A seed-round narrative and pitch deck built in a one-week sprint.', short: 'A seed-round deck built in one week.' },
  { n: 4, discipline: 'Website, Design System', industry: 'DevTools', sprint: 'Website Sprint', services: 'Website, Design System', ind: 'DevTools',
    desc: 'A website and design system for a fast-growing developer tools startup.',
    title: 'A website and design system for a fast-growing developer tools startup.', short: 'A website and design system for developer tools.' },
];
const pad = n => String(n).padStart(2, '0');
const url = c => `client-${pad(c.n)}.html`;

const tiles = [
  [1, 'a', 'Brand Identity'], [2, 'b', 'Product'], [3, 'c', 'Fintech'], [4, 'a', 'Website'],
  [2, 'a', 'Brand'], [3, 'b', 'Storytelling'], [4, 'c', 'DevTools'], [1, 'b', 'Website'],
  [3, 'a', 'Pitch Deck'], [4, 'b', 'Design System'], [1, 'c', 'AI'], [2, 'c', 'Health'],
];

const sprints = [
  { name: 'Brand Sprint', info: 'Strategy, identity and a complete visual language. Everything you need to launch with a brand that feels established.',
    dl: ['Positioning', 'Logo & wordmark', 'Visual language', 'Guidelines', 'Launch assets'] },
  { name: 'Website Sprint', info: 'A fast, considered website your team can run. Structure, design and a Webflow build, live in three weeks.',
    dl: ['Sitemap & copy', 'Design system', 'Webflow build', 'CMS setup', 'Launch'] },
  { name: 'Pitch Sprint', info: 'A story investors remember. Narrative, structure and a designed deck, ready for the room in one week.',
    dl: ['Narrative', 'Deck structure', 'Deck design', 'Editable template', 'Speaker notes'] },
];

const clockMarkup = `<div class="tick" aria-label="Local times"><div class="tr" data-clock></div></div>`;

const head = (title) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600&display=swap" rel="stylesheet">
<link rel="icon" href="favicon.svg?v=1" type="image/svg+xml"><meta name="description" content="Whitelab partners with startups and companies. Brand identity, websites, pitch decks and digital products, built in fast sprints."><link rel="stylesheet" href="assets/site.css?v=8"><link rel="stylesheet" href="assets/pages.css?v=8"></head><body>`;

const topbar = () => `<header class="top"><div class="in">
<a class="logo" href="index.html" aria-label="Whitelab home">${LOGO}</a>
<p class="tag">Brand sprints for startups<br>and companies that move fast.</p>
${clockMarkup}
<nav class="nav"><a class="lnk" href="index.html#work">Work</a><a class="lnk" href="index.html#sprints">Sprints</a><a class="lnk" href="studio.html">Studio</a>
<button class="btn" data-open-form>Start a Project</button>
<button class="menu-b" data-open-menu aria-label="Open menu"><i></i><i></i></button></nav>
</div></header>
<div class="ov" id="menu" aria-hidden="true">
  <div class="top" style="position:static;border-bottom:1px solid var(--line)"><div class="in">
    <a class="logo" href="index.html">${LOGO}</a>${clockMarkup}
    <div class="nav"><button class="btn" data-open-form>Start a Project</button><button class="menu-b" data-close-menu aria-label="Close menu" style="display:block"><i style="top:15px;transform:rotate(45deg)"></i><i style="top:15px;transform:rotate(-45deg)"></i></button></div>
  </div></div>
  <nav class="links"><a href="index.html#work">Work</a><a href="index.html#sprints">Sprints</a><a href="studio.html">Studio</a></nav>
  <div class="bt"><div class="h48" style="font-size:30px">Let’s talk.</div>
    <div class="mail"><a class="h48" style="font-size:30px" href="mailto:${EMAIL}">${EMAIL}</a><button class="copy" data-copy>Copy</button></div></div>
</div>`;

const talk = () => `<section class="wrap"><div class="talk">
<button class="h64 hov" data-open-form style="text-align:left">Start a Project <span class="ar" style="display:inline-block">→</span></button>
<div><div class="h64">Or, let’s talk.</div>
<div class="mail"><a class="h64" href="mailto:${EMAIL}">${EMAIL} ↗</a><button class="copy" data-copy>Copy</button></div></div>
</div></section>`;

const footer = () => `<footer class="foot"><div class="cols">
<div><h4>Social</h4><ul><li>↪ Instagram</li><li>↪ Behance</li><li>↪ LinkedIn</li></ul></div>
<div><h4>Studio</h4><ul><li><a class="ul" href="index.html#work">Work</a></li><li><a class="ul" href="index.html#sprints">Sprints</a></li><li><a class="ul" href="studio.html">Studio</a></li></ul></div>
<div><h4>Working globally from</h4><ul><li>Tel Aviv (IL) &nbsp;&nbsp; <span data-tz="Asia/Jerusalem"></span></li><li>Los Angeles (US) &nbsp;&nbsp; <span data-tz="America/Los_Angeles"></span></li></ul></div>
<div><h4>Contact</h4><ul><li><a class="ul" href="mailto:${EMAIL}">${EMAIL}</a></li></ul></div>
</div><div class="bot"><span>© Whitelab 2026</span><span>Local Time <span data-tz="local"></span></span></div></footer>`;

const form = () => `<div class="md" id="form" role="dialog" aria-modal="true" aria-labelledby="ft"><form class="box" novalidate>
<div class="hd"><div><h3 id="ft">Start a Project</h3><p class="s13" style="margin-top:10px"><span class="dot"></span>2 slots left in Jan</p></div><button type="button" class="x" data-close-form aria-label="Close">×</button></div>
<div class="grp"><span>Which sprint?</span><div class="chips" data-group="sprint"><button type="button" aria-pressed="true">Brand</button><button type="button" aria-pressed="false">Website</button><button type="button" aria-pressed="false">Pitch</button><button type="button" aria-pressed="false">Not Sure</button></div></div>
<div class="grp"><span>When do you want to start?</span><div class="chips" data-group="when"><button type="button" aria-pressed="true">January</button><button type="button" aria-pressed="false">February</button><button type="button" aria-pressed="false">Later</button></div></div>
<div class="flds"><label class="fld"><span>Name</span><input id="f-name" name="name" placeholder="Your name" autocomplete="name"></label><label class="fld"><span>Email</span><input id="f-email" name="email" type="email" placeholder="you@company.com" autocomplete="email"></label></div>
<label class="fld"><span>What are you building?</span><textarea id="f-msg" name="msg" rows="2" placeholder="A few lines about the product, the team and the goal."></textarea></label>
<div class="send"><button class="btn" type="submit">Send →</button><span class="s13 mute" data-note>We’ll reply within one business day with a sprint plan.</span></div>
</form>
<div class="box" data-sent hidden><div class="hd"><h3>Thanks, we got it.</h3><button type="button" class="x" data-close-form aria-label="Close">×</button></div>
<p class="mute" data-sent-text>We’ll reply within one business day with a sprint plan.</p>
<div class="send"><button class="btn" type="button" data-close-form>Back to Site</button></div></div></div>`;

const page = (title, body) => head(title) + topbar() + `<main>${body}</main>` + footer() + form() + `<script src="assets/site.js?v=8"></script></body></html>`;

// ---------- HOME
const home = page('Whitelab — Brand sprints for startups', `
<section class="intro"><h1 class="h64">${two('Whitelab partners with startups and companies.', 'Brand identity, websites, pitch decks and digital products, built in fast sprints.')}</h1>
<div class="ilinks"><a class="hov" href="#work">See Our Work <span class="ar">→</span></a><button class="hov" data-open-form>Book a Sprint <span class="ar">→</span></button></div></section>

<section class="idx" id="work"><div class="lbl"><span class="mute">Selected Work</span><a class="hov" href="#grid">All Projects <span class="ar">→</span></a></div>
${clients.map(c => `<a class="row hov" href="${url(c)}"><span class="no mute">${pad(c.n)}</span><span class="th">${img(`c${c.n}-a`)}</span><span class="cl">Client ${pad(c.n)}</span><span class="de">${c.desc}</span><span class="ds mute">${c.discipline}</span><span class="in2 mute">${c.industry}</span><span class="ar">→</span></a>`).join('')}
</section>

<div class="wm" aria-hidden="true">${LOGO}</div>

<section class="grid" id="grid">${tiles.map(([n, k, d]) => `<a class="tile" href="client-${pad(n)}.html"><div class="im">${img(`c${n}-${k}`, `Client ${pad(n)}`)}</div><div class="cap"><span>Client ${pad(n)}</span><span class="mute">${d}</span></div></a>`).join('')}</section>

<section class="logos"><p class="t">Trusted by teams at</p><div class="mq"><div class="tr">${(()=>{const l=['Meta','Nike','ChatGPT','Spotify','Airbnb','Stripe','Notion','Figma','Google','Shopify'];return [...l,...l].map(x=>`<span>${x}</span>`).join('')})()}</div></div></section>

<section class="spr" id="sprints"><div class="lbl"><span class="mute">How We Work</span><button class="hov" data-open-form>Book a Sprint <span class="ar">→</span></button></div>
${sprints.map((s, i) => `<div class="acc${i === 0 ? ' on' : ''}"><button aria-expanded="${i === 0}"><span class="h64">${s.name}</span><span class="pm">${i === 0 ? '−' : '+'}</span></button>
<div class="bd"><div><div class="in"><div class="dl"><span>Deliverables</span><ul>${s.dl.map(d => `<li>${d}</li>`).join('')}</ul></div>
<div class="info"><p class="h32">${s.info}</p><button class="hov" data-open-form data-sprint="${s.name.split(' ')[0]}" style="text-align:left">Start a ${s.name} <span class="ar">→</span></button></div></div></div></div></div>`).join('')}
</section>

<section class="mood"><div class="fr" data-rotate>${['c2-a', 'c3-b', 'c2-b', 'c4-b'].map((k, i) => `<img src="assets/img/${k}.webp" alt=""${i ? ' loading="lazy"' : ''} class="${i ? '' : 'on'}">`).join('')}</div></section>

<section class="sprint"><h2 class="h64">${two('Zero to full brand in two weeks.', 'From kickoff to a brand you can launch with. Focused sprints, not endless retainers.')}</h2>
<div class="proc">${[['Day 1', 'Kickoff', 'A focused workshop to align on audience, ambition and what success looks like.'], ['Days 2–5', 'Direction', 'We explore bold directions and land on one together. No endless rounds.'], ['Week 2', 'Craft', 'We build out the full system: identity, assets, pages and guidelines.'], ['Handoff', 'Launch', 'Every file, a brand book, and a team that stays one message away.']].map((p, i) => `<div><div class="top2"><span>${p[0]}</span><span>${pad(i + 1)}</span></div><h3 class="h32">${p[1]}</h3><p>${p[2]}</p></div>`).join('')}</div>
</section>
${talk()}`);

// ---------- PROJECT
const project = (c) => {
  const nx = clients[c.n % 4];
  return page(`Client ${pad(c.n)} — Whitelab`, `
<section class="ph"><h1 class="h64">${two(`Client ${pad(c.n)}.`, c.title)}</h1></section>
<div class="meta"><div><span>Sprint</span>${c.sprint}</div><div><span>Year</span>2026</div><div><span>Services</span>${c.services}</div><div><span>Industry</span>${c.ind}</div></div>
<div class="hero"><div class="fr">${img(`c${c.n}-a`)}</div></div>
<section class="sec"><div class="lbl"><span class="mute">The brief</span></div>
<p class="h48 brief">Client ${pad(c.n)} had the technology and the investors lined up, but looked like a side project. In two weeks we needed a brand that felt like the category leader before the Series A deck went out.</p></section>
<div class="g2"><div class="fr">${img(`c${c.n}-b`)}</div><div class="fr">${img(`c${c.n}-c`)}</div></div>
<section class="sec"><div class="lbl" style="margin-bottom:24px"><span class="mute">What we did</span></div>
<div class="half"><ol class="dlv" data-fill>${['Positioning', 'Logo & wordmark', 'Visual language', 'Website (Webflow)', 'Pitch deck template', 'Launch assets'].map((d, i) => `<li><b>${pad(i + 1)}</b><span>${d}</span></li>`).join('')}</ol>
<p class="h32">A wordmark built for small sizes, a calm colour system that reads as infrastructure, not hype, and a website the team can update themselves.</p></div></section>
<div class="gf"><div class="fr">${img(`c${c.n}-c`)}</div></div>
<section class="sec"><div class="lbl"><span class="mute">Results</span></div>
<div class="nums"><div><div class="h64">14 days</div><p>From kickoff to launch</p></div><div><div class="h64">$18M</div><p>Series A closed three months later</p></div><div><div class="h64">3×</div><p>More inbound demo requests</p></div></div></section>
<a class="next" href="${url(nx)}"><div class="lbl" style="margin-bottom:24px"><span class="mute">Next project</span></div>
<h2 class="h64">${two(`Client ${pad(nx.n)} →`, nx.short)}</h2><div class="fr"><img src="assets/img/c${nx.n}-a.webp" alt=""></div></a>
${talk()}`);
};

// ---------- STUDIO
const studio = page('Studio — Whitelab', `
<section class="intro" style="padding-bottom:80px"><h1 class="h64">${two('Senior only. Two weeks. One team.', 'Whitelab is a small studio of designers and engineers in Tel Aviv and Los Angeles, working with startups and companies that move fast.')}</h1></section>
<section class="logos"><p class="t">Trusted by teams at</p><div class="mq"><div class="tr">${(()=>{const l=['Meta','Nike','ChatGPT','Spotify','Airbnb','Stripe','Notion','Figma','Google','Shopify'];return [...l,...l].map(x=>`<span>${x}</span>`).join('')})()}</div></div></section>
<div class="simg"><div class="fr">${img('c2-b')}</div></div>
<section class="sec"><div class="lbl" style="border:0;margin:0"><span class="mute">Approach</span></div>
<div class="prn">${[['Senior only', 'The people you meet on the first call are the people who do the work. No juniors, no hand-offs.'], ['Fixed sprints', 'A clear scope, a fixed price and a date. Two weeks for a brand, three for a website.'], ['Design + code', 'We design and build in the same room, so what you approve is what ships.'], ['Stay close', 'After launch we stay one message away, for the next deck, page or round.']].map((p, i) => `<div><span class="mute">${pad(i + 1)}</span><h3 class="h32">${p[0]}</h3><p>${p[1]}</p></div>`).join('')}</div></section>
<section class="cap4"><h2 class="h64">${two('We take on four projects a quarter.', 'It keeps the work senior and the timelines real.')}</h2></section>
<section class="sec"><div class="lbl" style="border:0;margin:0"><span class="mute">Studios</span></div>
<div class="cities"><div><span class="h64">Tel Aviv</span><span class="h64 t" data-tz="Asia/Jerusalem" data-short></span></div><div><span class="h64">Los Angeles</span><span class="h64 t" data-tz="America/Los_Angeles" data-short></span></div></div></section>
${talk()}`);


// ---------- COMING SOON (pre-launch: clean page, inert nav, a swan gliding across the white like a lake)
const soon = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Whitelab — Coming soon</title><meta name="description" content="Whitelab — brand sprints for startups and companies that move fast. Coming soon.">
<link rel="icon" href="favicon.svg?v=1" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css?v=8">
<style>
html,body{height:100%}
body{display:flex;flex-direction:column;min-height:100svh;overflow:hidden}
.top{position:relative;z-index:2;background:#fff}
.inert{color:var(--ink);cursor:default;user-select:none}
.nav .inert{opacity:1}
.nav .btn.inert{pointer-events:none;color:#fff}
.lake{position:relative;flex:1;min-height:0;overflow:hidden}
.big{padding:16px var(--pad) 0;position:relative;z-index:2}.big h1{display:inline-block;font-size:15vw;line-height:1;letter-spacing:-.04em;color:#cfcfcf;white-space:nowrap;font-weight:500}
.swan{position:absolute;left:0;top:0;font-size:120px;line-height:1;will-change:transform;z-index:1;pointer-events:none}
.swan i{display:block;font-style:normal;transform-origin:50% 80%}
.rip{position:absolute;left:0;top:0;width:150px;height:34px;margin:-17px 0 0 -75px;border:1px solid rgba(17,17,17,.14);border-radius:50%;pointer-events:none;animation:rip 3.2s ease-out forwards}
.rip.tap{border-color:rgba(17,17,17,.25);animation-duration:1.4s}
body{cursor:pointer;-webkit-tap-highlight-color:transparent}
@keyframes rip{from{transform:scale(.4);opacity:.9}to{transform:scale(2.6);opacity:0}}
.wm{padding:0 var(--pad) var(--pad)}.wm svg{width:100%;height:auto;display:block}
@media (max-width:820px){.swan{font-size:96px}.big{padding-top:12px}}
</style></head><body>
<header class="top"><div class="in">
<span class="logo inert" aria-label="Whitelab">${LOGO}</span>
<p class="tag">Brand sprints for startups<br>and companies that move fast.</p>
${clockMarkup}
<nav class="nav" aria-hidden="true"><span class="lnk inert">Work</span><span class="lnk inert">Sprints</span><span class="lnk inert">Studio</span><span class="menu-b inert"><i></i><i></i></span></nav>
</div></header>
<section class="big"><h1 id="cs">Coming Soon</h1></section>
<main class="lake" id="lake"><div class="swan" id="swan" role="img" aria-label="A swan gliding"><i>🦢</i></div></main>
<div class="wm" aria-hidden="true">${LOGO}</div>
<script>
{
  // live clock ticker (same as the site)
  const fmt=(tz,o)=>new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:tz,...o}).format(new Date());
  const cities=[['Tel Aviv','Asia/Jerusalem'],['Reykjavík','Atlantic/Reykjavik'],['Tokyo','Asia/Tokyo'],['New York','America/New_York'],['Lisbon','Europe/Lisbon'],['Sydney','Australia/Sydney'],['Los Angeles','America/Los_Angeles']];
  const tick=()=>{const day=new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Jerusalem'}).format(new Date());
    const t=cities.map(([c,tz],i)=>c+', '+fmt(tz,{second:'2-digit'})+(i===0?'  ·  '+day:'')).join('  ·  ')+'  ·  ';
    for(const el of document.querySelectorAll('[data-clock]')){if(!el.children.length)el.innerHTML='<span></span><span></span>';for(const s of el.children)s.textContent=' '+t;}};
  tick();const clockTimer=setInterval(tick,1000);

  // fit the headline edge to edge
  const cs=document.getElementById('cs');const fit=()=>{cs.style.fontSize='100px';const w=cs.parentElement.clientWidth-parseFloat(getComputedStyle(cs.parentElement).paddingLeft)*2;cs.style.fontSize=(100*w/cs.scrollWidth)+'px'};fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);

  // the swan: wanders on its own; tap / click anywhere and it swims there, faster
  const lake=document.getElementById('lake'),swan=document.getElementById('swan'),glyph=swan.firstElementChild;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0;const size=()=>{W=lake.clientWidth;H=lake.clientHeight};size();addEventListener('resize',size);
  const wander=t=>{const g=swan.offsetWidth,m=g*.6+10;
    const x=.5+.32*Math.sin(t*.071+1.3)+.12*Math.sin(t*.173+.4), y=.5+.28*Math.sin(t*.053+.2)+.1*Math.sin(t*.131+2.1);
    return [m+(W-2*m)*Math.min(1,Math.max(0,x)), m+(H-2*m)*Math.min(1,Math.max(0,y))];};
  let p=[W/2,H/2],v=[0,0],face=1,goal=null,lastRip=0,prev=performance.now();
  const ripple=(x,y,cls)=>{const r=document.createElement('span');r.className='rip'+(cls?' '+cls:'');r.style.left=x+'px';r.style.top=y+'px';lake.appendChild(r);setTimeout(()=>r.remove(),3300);};
  const clampXY=(x,y)=>{const g=swan.offsetWidth*.5;return [Math.min(W-g,Math.max(g,x)),Math.min(H-8,Math.max(swan.offsetHeight*.8,y))];};
  addEventListener('pointerdown',e=>{if(e.target.closest('header'))return;const r=lake.getBoundingClientRect();
    goal=clampXY(e.clientX-r.left,e.clientY-r.top);ripple(goal[0],goal[1],'tap');});
  const frame=ms=>{const dt=Math.min(.05,(ms-prev)/1000);prev=ms;const t=ms/1000;
    const target=goal||wander(t), max=goal?260:70, pull=goal?6:1.4;
    const dx=target[0]-p[0],dy=target[1]-p[1],d=Math.hypot(dx,dy);
    if(goal&&d<6)goal=null;
    const want=Math.min(max,d*pull);const vx=d?dx/d*want:0,vy=d?dy/d*want:0;
    v[0]+=(vx-v[0])*Math.min(1,dt*3);v[1]+=(vy-v[1])*Math.min(1,dt*3);
    p[0]+=v[0]*dt;p[1]+=v[1]*dt;p=clampXY(p[0],p[1]);
    if(Math.abs(v[0])>4)face=v[0]<0?1:-1; // emoji faces left by default
    const sp=Math.hypot(v[0],v[1]),bob=Math.sin(t*1.6)*2.2,tilt=Math.sin(t*1.1)*3+Math.max(-6,Math.min(6,v[1]*.03));
    swan.style.transform='translate('+(p[0]-swan.offsetWidth/2)+'px,'+(p[1]-swan.offsetHeight*.8+bob)+'px)';
    glyph.style.transform='scaleX('+face+') rotate('+tilt+'deg)';
    if(ms-lastRip>(sp>120?350:900)&&sp>3){lastRip=ms;ripple(p[0],p[1]+4);}
    requestAnimationFrame(frame);};
  if(still){const q=wander(40);swan.style.transform='translate('+(q[0]-60)+'px,'+(q[1]-96)+'px)';}
  else requestAnimationFrame(frame);
}
</script></body></html>`;
fs.writeFileSync(OUT + 'coming-soon.html', soon);

fs.writeFileSync(OUT + 'index.html', home);
fs.writeFileSync(OUT + 'studio.html', studio);
for (const c of clients) fs.writeFileSync(OUT + url(c), project(c));
console.log('built', fs.readdirSync(OUT));
