{
const R = window.RESUME, $ = s => document.querySelector(s);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

/* ---------- Project cards: swipe, or use the arrows ---------- */
const ART = {
  // CRM: a deal moves across the board until it is won
  pipeline: [[3, '#ff6f92'], [3, '#ffd0dc'], [2, '#ffc233'], [1, '#f5421d']].map(([n, c], i) => `<path d="M${10 + i * 76} 8h64" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` + Array.from({ length: n }, (_, j) => `<rect x="${8 + i * 76}" y="${20 + j * 27}" width="68" height="21" rx="4" fill="${c}"/><path d="M${15 + i * 76} ${31 + j * 27}h${26 + (i * 13 + j * 9) % 24}" stroke="#2b0718" stroke-opacity=".5" stroke-width="3.5" stroke-linecap="round"/>`).join('')).join('') +
    '<g class="a-deal"><rect class="a-dealbox" x="236" y="47" width="68" height="21" rx="4" fill="#f5421d"/><path d="M243 58h22" stroke="#2b0718" stroke-opacity=".5" stroke-width="3.5" stroke-linecap="round"/><path class="a-won draw" pathLength="1" d="M279 57l6 6 11-12" fill="none" stroke="#fff7f5" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>',
  // golf: the ball rolls into the hole and the flag flutters
  golf: '<circle cx="62" cy="42" r="25" fill="#fff7f5"/><path d="M-60 130V96C20 60 110 74 176 90S320 88 400 62V130Z" fill="#f5421d"/><path d="M-60 130V118C60 92 170 84 250 98S350 112 400 104V130Z" fill="#2b0718"/><ellipse cx="222" cy="104" rx="17" ry="4.5" fill="#fff7f5" opacity=".35"/><ellipse class="a-ring" cx="222" cy="104" rx="17" ry="4.5" fill="none" stroke="#ffc233" stroke-width="2.5"/><circle class="a-ball" cx="150" cy="101" r="7" fill="#fff7f5"/><path d="M222 103V12" stroke="#2b0718" stroke-width="4" stroke-linecap="round"/><path class="a-flag" d="M224 12C240 6 252 22 272 15L262 32 272 47C252 53 240 38 224 44Z" fill="#fff7f5"/>',
  // asset tracking: the map appears, the pin drops, the laptop reports in
  laptop: '<rect x="62" y="18" width="150" height="88" rx="9" fill="#ffd0dc"/><rect x="71" y="27" width="132" height="70" rx="3" fill="#fff7f5"/><path class="a-map draw" pathLength="1" d="M71 76L108 60 140 72 203 44M108 27L122 97M168 27L160 97" fill="none" stroke="#ff9fb8" stroke-width="5"/><path d="M40 106H234c0 8-7 13-15 13H55c-8 0-15-5-15-13Z" fill="#ff6f92"/><ellipse class="a-dot" cx="196" cy="88" rx="13" ry="4" fill="#2b0718" opacity=".25"/><g class="a-pin"><path d="M196 88C176 62 170 52 170 38a26 26 0 0 1 52 0C222 52 216 62 196 88Z" fill="#f5421d"/><circle cx="196" cy="38" r="10" fill="#fff7f5"/></g><g fill="none" stroke="#ffc233" stroke-width="6" stroke-linecap="round"><path class="a-wave" d="M240 26a30 30 0 0 1 0 26"/><path class="a-wave two" d="M253 16a48 48 0 0 1 0 46"/></g>',
  // vision: a scan crosses the chip, finds the faulty part and locks on
  chip: '<path d="M118 26V12M142 26V12M166 26V12M190 26V12M118 118V104M142 118V104M166 118V104M190 118V104M103 44H89M103 65H89M103 86H89M219 44H205M219 65H205M219 86H205" stroke="#2b0718" stroke-width="7" stroke-linecap="round"/><rect x="103" y="24" width="102" height="82" rx="8" fill="#2b0718"/><rect x="119" y="39" width="30" height="22" rx="3" fill="#ffd0dc"/><rect x="159" y="39" width="30" height="22" rx="3" fill="#ffd0dc"/><rect x="119" y="70" width="30" height="22" rx="3" fill="#ffd0dc"/><rect class="a-fault" x="159" y="70" width="30" height="22" rx="3" fill="#f5421d"/><path class="a-cross draw" pathLength="1" d="M168 75l12 12m0-12l-12 12" fill="none" stroke="#fff7f5" stroke-width="4" stroke-linecap="round"/><svg x="103" y="24" width="102" height="82" viewBox="0 0 102 82"><g class="a-scan"><path d="M-34 0H0V82H-34Z" fill="#ffc233" opacity=".3"/><path d="M0 0V82" stroke="#ffc233" stroke-width="4"/></g></svg><path class="a-lock" d="M66 28V8H86M222 8H242V28M242 102V122H222M86 122H66V102" fill="none" stroke="#f5421d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
  // RPA: the robot carries the paperwork from one pile to the other
  robot: '<path d="M155 30V14" stroke="#2b0718" stroke-width="5"/><circle cx="155" cy="12" r="7" fill="#ffc233"/><rect x="116" y="28" width="78" height="54" rx="13" fill="#fff7f5"/><g class="a-eyes"><circle cx="139" cy="52" r="7" fill="#2b0718"/><circle cx="171" cy="52" r="7" fill="#2b0718"/></g><path d="M143 69H167" stroke="#2b0718" stroke-width="5" stroke-linecap="round"/><path d="M106 130V104a14 14 0 0 1 14-14H190a14 14 0 0 1 14 14V130Z" fill="#ffd0dc"/><path d="M108 108C84 108 74 98 66 84M202 108C226 108 236 98 244 84" fill="none" stroke="#ffd0dc" stroke-width="11" stroke-linecap="round"/><g fill="#fff7f5"><rect x="36" y="30" width="42" height="52" rx="4"/><rect x="232" y="30" width="42" height="52" rx="4"/></g><path d="M45 44H69M45 56H69M45 68H59" stroke="#2b0718" stroke-width="4" stroke-linecap="round"/>' +
    [1, 2, 3].map(n => `<g class="a-sheet s${n}"><rect x="36" y="30" width="42" height="52" rx="4" fill="#fff7f5" stroke="#2b0718" stroke-opacity=".18" stroke-width="1.5"/><path d="M45 44H69M45 56H69M45 68H59" stroke="#2b0718" stroke-width="4" stroke-linecap="round"/></g>`).join('') + '<g class="a-done"><rect x="232" y="30" width="42" height="52" rx="4" fill="#fff7f5"/><path class="draw" pathLength="1" d="M242 56l8 9 15-19" fill="none" stroke="#f5421d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>',
  // service desk: the ticket fills in and is resolved while the clock still has time left
  ticket: '<g transform="rotate(-5 140 66)"><path d="M22 18H232a8 8 0 0 1 8 8V50a16 16 0 0 0 0 32v24a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V82a16 16 0 0 0 0-32V26a8 8 0 0 1 8-8Z" fill="#fff7f5"/><path d="M178 26V108" stroke="#2b0718" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/><g fill="none" stroke="#2b0718" stroke-width="7" stroke-linecap="round"><path class="a-line draw" pathLength="1" d="M46 44H118"/><path class="a-line l2 draw" pathLength="1" d="M46 66H150"/><path class="a-line l3 draw" pathLength="1" d="M46 88H100"/></g><path class="a-solve draw" pathLength="1" d="M194 66l10 11 18-23" fill="none" stroke="#f5421d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g><g class="a-clock"><circle cx="262" cy="92" r="27" fill="#ffc233"/><circle class="a-sla" pathLength="1" cx="262" cy="92" r="22" fill="none" stroke="#fff7f5" stroke-width="5" transform="rotate(-90 262 92)"/><path class="a-hand" d="M262 93V77" stroke="#2b0718" stroke-width="5" stroke-linecap="round"/><path d="M262 93l10 6" stroke="#2b0718" stroke-width="5" stroke-linecap="round"/></g>' };
// each drawing waits on its first frame and plays once, when it comes into view
const play = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('play'); play.unobserve(e.target); } }, { threshold: .8 });
function deck(list) {
  const box = el('div', '', 'deck'), bar = el('div', '', 'bar'), row = el('div', '', 'cards'), n = el('span', `1 of ${list.length}`), btn = (label, d) => { const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', label); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`; return b; };
  const back = btn('Previous project', 'M15 5l-7 7 7 7'), next = btn('Next project', 'M9 5l7 7-7 7'); let at = 0;
  n.setAttribute('aria-live', 'polite'); row.tabIndex = 0; row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Projects');
  for (const p of list) { const c = el('article', '', 'proj'), ul = el('ul'), st = el('ul', '', 'stack'); for (const t of p.points) ul.append(el('li', t)); for (const t of p.stack) st.append(el('li', t));
    if (ART[p.art]) c.innerHTML = `<svg class="art" viewBox="0 0 310 130" aria-hidden="true">${ART[p.art]}</svg>`;
    c.append(el('h4', p.name), el('p', p.kind, 'kind')); if (p.team) c.append(el('p', p.team, 'team')); c.append(el('p', p.about), ul, st); row.append(c); if (ART[p.art]) play.observe(c.firstChild); }
  const spots = () => [...row.children].map(c => Math.min(c.offsetLeft - row.firstChild.offsetLeft, row.scrollWidth - row.clientWidth));
  const show = () => { n.textContent = `${at + 1} of ${list.length}`; back.disabled = !at; next.disabled = at === list.length - 1; };
  const go = d => { at = Math.max(0, Math.min(list.length - 1, at + d)); show(); row.scrollTo({ left: spots()[at], behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  back.onclick = () => go(-1); next.onclick = () => go(1);
  row.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(d); } };
  let still; row.addEventListener('scroll', () => { clearTimeout(still); still = setTimeout(() => { const s = spots(); at = s.reduce((b, v, i) => Math.abs(v - row.scrollLeft) < Math.abs(s[b] - row.scrollLeft) ? i : b, 0); show(); }, 90); }, { passive: true });
  show(); bar.append(el('b', 'Projects'), n, back, next); box.append(bar, row); return box;
}

/* ---------- Page content, from content.js ---------- */
document.title = R.name;
(R.nameLines || [R.name]).forEach((l, i) => { if (i) $('#name').append(' '); $('#name').append(el('span', l)); });
$('#role').textContent = R.role; $('#about').textContent = R.intro; $('#sample').hidden = !R.sample;
for (const x of R.experience) {
  const a = el('article'), ul = el('ul'); for (const p of x.points) ul.append(el('li', p));
  a.append(el('p', x.period), el('h3', x.title), el('p', x.company, 'co'), ul); if (x.projects?.length) a.append(deck(x.projects)); $('#roles').append(a);
}
for (const x of R.education) { const p = el('p'); p.append(el('b', x.name), el('span', x.school), el('span', x.year)); $('#edu').append(p); }
for (const g of R.skills) { const d = el('div'), ul = el('ul'); for (const s of g.items) ul.append(el('li', s)); d.append(el('h3', g.group), ul); $('#groups').append(d); }
/* certificates: an engraved rosette that draws itself, and a seal that is pressed on */
const SEAL = {
  python: '<path d="M37 49l10 11-10 11M56 49l10 11-10 11M72 72h13"/>', test: '<path d="M41 61l13 13 26-29"/>', web: '<path d="M47 46L33 60l14 14M73 46l14 14-14 14M65 42L55 78"/>',
  script: '<path d="M51 41c-13 0-3 19-14 19 11 0 1 19 14 19M69 41c13 0 3 19 14 19-11 0-1 19-14 19"/>', network: '<path d="M60 44L40 73H80Z"/><g fill="currentColor"><circle cx="60" cy="43" r="6"/><circle cx="40" cy="74" r="6"/><circle cx="80" cy="74" r="6"/></g>' };
const stamp = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('on'); stamp.unobserve(e.target); } }, { threshold: .35 });
R.certificates.forEach((c, n) => {
  const a = el('article', '', 'cert'), k = 5 + n * 2 % 9, w = .28 + n % 3 * .09, cut = c.name.indexOf(': '); let path = '', edge = '';
  for (let r = 0; r < 7; r++) for (let j = 0; j <= 240; j++) { const t = j / 240 * Math.PI * 2, q = (30 + r * 9) * (1 + w * Math.cos(k * t + r * .35));
    path += (j ? 'L' : 'M') + (110 + q * Math.cos(t)).toFixed(1) + ' ' + (110 + q * Math.sin(t)).toFixed(1); }
  for (let j = 0; j <= 220; j++) { const t = j / 220 * Math.PI * 2, q = 52 + 3.4 * Math.cos(22 * t); edge += (j ? 'L' : 'M') + (60 + q * Math.cos(t)).toFixed(1) + ' ' + (60 + q * Math.sin(t)).toFixed(1); }
  a.style.setProperty('--n', n % 3);
  a.innerHTML = `<svg class="rose" viewBox="0 0 220 220" aria-hidden="true"><path pathLength="1" d="${path}"/></svg><svg class="seal" viewBox="0 0 120 158" aria-hidden="true"><g class="tails"><path d="M34 88L22 154 40 143 54 156 60 96Z"/><path d="M86 88L98 154 80 143 66 156 60 96Z"/></g><path class="wax" d="${edge}Z"/><circle class="ring" cx="60" cy="60" r="41"/><g class="glyph">${SEAL[c.art] || '<path d="M60 39l6 14 15 1-12 10 4 15-13-8-13 8 4-15-12-10 15-1Z"/>'}</g></svg>`;
  const h = el('h3'), title = el('span'); if (cut > 0) h.append(el('b', c.name.slice(0, cut)));
  (cut > 0 ? c.name.slice(cut + 2) : c.name).split(' ').forEach((word, i) => { if (i) title.append(' '); title.append(word.includes('-') ? el('i', word) : word); }); h.append(title); // hyphenated words stay on one line
  const foot = el('div', '', 'foot'); foot.append(el('p', c.issuer, 'by')); if (c.note) foot.append(el('p', c.note));
  if (c.link) { const l = el('a', 'Verify'); l.href = c.link; l.target = '_blank'; l.rel = 'noopener'; foot.append(l); }
  a.append(h, foot); $('#certs').append(a); stamp.observe(a);
});

/* ways to get in touch */
const ICON = { phone: '<path d="M7 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C12 21 4 13 4 5c0-1 1-2 3-2Z"/>', mail: '<rect x="3" y="5" width="20" height="16" rx="2"/><path d="M4 7l9 7 9-7"/>', link: '<rect x="3" y="3" width="20" height="20" rx="3"/><path d="M8 11v7M8 7.6v.1M12.5 18v-7M12.5 14c0-4 5.5-4 5.5 0v4"/>' };
const reach = (label, text, url, icon) => { const a = el('a'), t = el('span'); a.href = url; if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; } a.innerHTML = `<svg viewBox="0 0 26 26" aria-hidden="true">${ICON[icon]}</svg>`; t.append(el('span', label), el('b', text)); a.append(t); $('#ways').append(a); };
if (R.phone) reach('Phone', R.phone, 'tel:' + R.phone.replace(/[^+\d]/g, ''), 'phone');
reach('Email', R.email, 'mailto:' + R.email, 'mail');
for (const l of R.links) reach(l.label, l.text || R.name, l.url, 'link');

const sections = [...document.querySelectorAll('section')], navs = [...document.querySelectorAll('nav a')];
const markNav = () => { let id = ''; for (const s of sections) if (s.getBoundingClientRect().top < innerHeight * .45) id = s.id;
  for (const a of navs) a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); };
addEventListener('scroll', markNav, { passive: true }); markNav();

/* ---------- Drawing wood and leaves ---------- */
let seed = 7, ids = 0; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, f = v => v.toFixed(1);
// point and direction on a cubic curve
const on = (c, t) => { const u = 1 - t, m = i => u * u * u * c[i] + 3 * u * u * t * c[i + 2] + 3 * u * t * t * c[i + 4] + t * t * t * c[i + 6],
  d = i => 3 * u * u * (c[i + 2] - c[i]) + 6 * u * t * (c[i + 4] - c[i + 2]) + 3 * t * t * (c[i + 6] - c[i + 4]); return [m(0), m(1), Math.atan2(d(1), d(0))]; };
// a tapering limb: thick at the start, thin at the tip
const wood = (c, a, b) => { const L = [], Q = []; for (let i = 0; i <= 28; i++) { const t = i / 28, [x, y, r] = on(c, t), w = (a + (b - a) * Math.pow(t, .7)) / 2; L.push(f(x - Math.sin(r) * w) + ' ' + f(y + Math.cos(r) * w)); Q.unshift(f(x + Math.sin(r) * w) + ' ' + f(y - Math.cos(r) * w)); } return 'M' + L.join('L') + 'L' + Q.join('L') + 'Z'; };
const leaf = (x, y, r, s, col, d = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r * 57.3)}) scale(${s.toFixed(2)})"><g class="leaf" style="--d:${d.toFixed(2)}s"><path d="M0 0C5-10 18-12 30 0C18 12 5 10 0 0Z" fill="${col}"/><path d="M2 0H24" stroke="#2b0718" stroke-opacity=".28" stroke-width="1.3"/></g></g>`;
function limb(c, a, b, { n = 0, s = 1, cols = ['#f5421d'], ink = '#2b0718', twigs = 0, up = 0 } = {}) {
  let w = `<path d="${wood(c, a, b)}"/>`, l = ''; const id = 'm' + ids++, line = q => `<path class="cover" pathLength="1" d="M${q[0]} ${q[1]}C${q.slice(2).join(' ')}" fill="none" stroke="#fff" stroke-width="${f(a * 1.8 + 6)}"/>`; let cov = line(c);
  const put = (q, k, from, late) => { for (let i = 0; i < k; i++) { const t = from + (1 - from) * (i + .6) / k, [x, y, r] = on(q, Math.min(t, 1)), side = up || (i % 2 ? 1 : -1); l += leaf(x, y, i === k - 1 ? r : r + side * (.55 + rnd() * .6), s * (.75 + rnd() * .5), cols[rnd() * cols.length | 0], late + t * 1.1); } };
  for (let i = 0; i < twigs; i++) { const t = .3 + .55 * i / Math.max(1, twigs - 1), [x, y, r] = on(c, t), side = up || (i % 2 ? 1 : -1), g = r + side * (.6 + rnd() * .25), len = s * (62 + rnd() * 34), e = [x + Math.cos(g) * len, y + Math.sin(g) * len], q = [x, y, x + Math.cos(r) * len * .4, y + Math.sin(r) * len * .4, x + Math.cos(g) * len * .7, y + Math.sin(g) * len * .7, ...e].map(v => +f(v));
    w += `<path d="${wood(q, a * .34, 1.5)}"/>`; cov += line(q); put(q, 5, .3, .35 + t * .5); }
  put(c, n, .22, .1);
  return `<g class="limb"><mask id="${id}" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="9000" height="12000">${cov}</mask><g fill="${ink}" mask="url(#${id})">${w}</g>${l}</g>`;
}

/* a bough across the first and last screens, gently swaying */
document.querySelectorAll('.bough').forEach((s, i) => { const o = { cols: ['#ffd0dc', '#fff7f5', '#ffc233', '#ffd0dc'], s: 1.15 };
  s.innerHTML = limb([930, 60, 720, 40, 480, 210, 170, 170], 34, 3, { ...o, n: 13, twigs: 6 }) + limb([640, 104, 560, 180, 500, 270, 420, 320], 15, 2, { ...o, n: 9, twigs: 2 });
  if (!i) requestAnimationFrame(() => requestAnimationFrame(() => s.querySelectorAll('.limb').forEach(g => g.classList.add('on')))); });

/* ---------- The squirrel: runs in along the first branch, then climbs down as the page scrolls ---------- */
const squirrel = $('#squirrel'), still = matchMedia('(prefers-reduced-motion:reduce)').matches, FUR = '#d4581f', DARK = '#a83c12', PALE = '#ffe3c9';
squirrel.innerHTML = `<svg>
 <g class="run"><path class="tail" d="M-20-13C-38-7-62-16-61-37C-60-53-43-60-33-50C-43-46-43-35-34-30C-28-26-21-24-16-21Z" fill="${DARK}"/>
  <g class="far" stroke="${DARK}" stroke-width="6" stroke-linecap="round"><path data-hip="-9,-10" d="M-9-10L-6-2"/><path data-hip="21,-11" d="M21-11L25-2"/></g>
  <path d="M-27-15C-27-30-8-34 8-31C18-30 28-27 28-18C28-9 14-6 0-6C-14-6-27-5-27-15Z" fill="${FUR}"/><path d="M-6-8C6-5 24-7 27-17C18-14 6-14-6-8Z" fill="${PALE}"/>
  <g class="near" stroke="${FUR}" stroke-width="7" stroke-linecap="round"><path data-hip="-16,-10" d="M-16-10L-13-2"/><path data-hip="16,-10" d="M16-10L20-2"/></g><ellipse cx="-16" cy="-15" rx="11" ry="10" fill="${FUR}"/>
  <path d="M21-36L19-50 30-39Z" fill="${DARK}"/><path d="M18-29C18-39 30-42 37-35C42-31 46-28 45-24C42-19 32-17 25-19C20-21 18-24 18-29Z" fill="${FUR}"/><path d="M45-24C42-19 32-17 27-19C33-24 40-25 45-24Z" fill="${PALE}"/><circle cx="33" cy="-31" r="2.7" fill="#2b0718"/><circle cx="45" cy="-26" r="2" fill="#2b0718"/></g>
 <g class="climb"><path class="tail" d="M-5 18C-22 30-24 56-8 72C6 84 24 72 17 55C12 43 13 30 5 18Z" fill="${DARK}"/><path d="M0 28C-9 42-7 58 4 68" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round" opacity=".75"/>
  <g stroke="${FUR}" stroke-width="7" stroke-linecap="round"><path data-leg="0" d="M-7-10L-19-21"/><path data-leg="1" d="M7-10L19-21"/><path data-leg="1" d="M-9 14L-21 24"/><path data-leg="0" d="M9 14L21 24"/></g>
  <path d="M0-24C11-24 13-10 14 4C16 18 9 26 0 26C-9 26-16 18-14 4C-13-10-11-24 0-24Z" fill="${FUR}"/><path d="M0-18V20" stroke="${DARK}" stroke-width="6" stroke-linecap="round"/>
  <g class="head"><path d="M-10-25L-17-34-5-34ZM10-25L17-34 5-34Z" fill="${DARK}"/><path d="M0-47C6-47 12-38 12-30C12-22 6-18 0-18C-6-18-12-22-12-30C-12-38-6-47 0-47Z" fill="${FUR}"/><circle cx="-8" cy="-35" r="2.5" fill="#2b0718"/><circle cx="8" cy="-35" r="2.5" fill="#2b0718"/><circle cx="0" cy="-46" r="2.2" fill="#2b0718"/></g></g>
 <g class="sitting"><path class="tail" d="M-11-3C-42 0-54-34-39-57C-28-74-6-70-6-53C-18-58-25-44-18-31C-13-21-10-13-11-3Z" fill="${DARK}"/>
  <path d="M-17-1C-23-24-8-44 6-43C19-40 20-16 15-1Z" fill="${FUR}"/><path d="M5-37C16-34 17-14 13-3C5-3 2-24 5-37Z" fill="${PALE}"/><ellipse cx="-5" cy="-10" rx="11" ry="10" fill="${FUR}"/><path d="M-6-2H15" stroke="${DARK}" stroke-width="6" stroke-linecap="round"/>
  <g class="head"><path d="M2-57L-1-71 11-61Z" fill="${DARK}"/><path d="M-3-49C-3-60 10-64 18-57C24-53 28-50 27-46C24-40 14-38 6-40C0-42-3-44-3-49Z" fill="${FUR}"/><path d="M27-46C24-40 14-38 9-40C15-46 22-47 27-46Z" fill="${PALE}"/><circle cx="14" cy="-53" r="2.8" fill="#2b0718"/><circle cx="27" cy="-48" r="2" fill="#2b0718"/></g>
  <path d="M18-31C18-22 24-18 27-17C30-18 35-22 35-31Z" fill="#ffc233"/><path d="M16-31C17-39 36-39 37-31Z" fill="#7d2b49"/><path d="M27-37V-41" stroke="#7d2b49" stroke-width="3" stroke-linecap="round"/><path d="M4-31L20-26" stroke="${FUR}" stroke-width="7" stroke-linecap="round"/></g></svg>`;
const hips = [...squirrel.querySelectorAll('[data-hip]')], legs = [...squirrel.querySelectorAll('[data-leg]')], tails = [...squirrel.querySelectorAll('.run .tail,.climb .tail')];
let firstLimb, route = null, pos = 0, stride = 0, heading = 180, way = 1, lastT = 0, moving = false, restAt = 0;
function trail(W, soil, at, wide) { // the squirrel's path: branch, trunk, ground
  const [c, w] = firstLimb, P = [], add = (x, y, pose) => { const q = P.at(-1); P.push({ x, y, pose, s: q ? q.s + Math.hypot(x - q.x, y - q.y) : 0 }); };
  for (let i = 0; i <= 30; i++) { const t = .74 - .7 * i / 30, [x, y] = on(c, t); add(x, y - (w + (2 - w) * Math.pow(t, .7)) / 2 + 1, 'run'); }
  const y0 = P.at(-1).y + 26, end = soil - (wide ? 62 : 44); for (let y = y0; y < end; y += 12) add(at(y), y, 'climb'); add(at(end), end, 'climb');
  const gx = at(end) + (wide ? 112 : 62); for (let i = 1; i <= 8; i++) { const u = i / 8; add(at(end) + (gx - at(end)) * u, end + (soil - end) * u * u - Math.sin(u * Math.PI) * 14, 'run'); }
  const was = route && pos / route.len; route = { P, len: P.at(-1).s, trunk: P.find(p => p.pose === 'climb'), foot: P.findLast(p => p.pose === 'climb'), size: wide ? 1.08 : .7, branch: P[30].s, y1: P[15].y }; if (was != null) pos = was * route.len;
  if (still) { pos = route.len; draw(0, 0); } else wake();
}
function goal() { // where the squirrel should be for this scroll position
  const top = tree.getBoundingClientRect().top, H = innerHeight, r = route, eye = H * .52 - top, start = r.y1 - H * .3;
  if (eye < r.trunk.y) return r.branch * Math.max(0, Math.min(1, (eye - start) / (r.trunk.y - start)));
  if (eye < r.foot.y) return r.trunk.s + (r.foot.s - r.trunk.s) * (eye - r.trunk.y) / (r.foot.y - r.trunk.y);
  return eye > r.foot.y + 40 ? r.len : r.foot.s;
}
function draw(speed, dt) {
  const { P, size } = route; let i = 1; while (i < P.length - 1 && P[i].s < pos) i++; const a = P[i - 1], b = P[i], u = Math.max(0, Math.min(1, (pos - a.s) / (b.s - a.s || 1))), x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u;
  if (Math.abs(speed) > 4) way = Math.sign(speed); const resting = !moving, end = pos > route.len - 2, pose = b.pose === 'climb' ? 'climb' : resting || end ? 'sit' : 'run'; squirrel.dataset.pose = pose; squirrel.classList.toggle('rest', resting); squirrel.style.visibility = 'visible';
  const ph = stride / (size * 13), dir = Math.sign(b.x - a.x || 1) * way; let tf = `translate(${f(x)}px,${f(y)}px) `;
  if (pose === 'climb') { const want = way > 0 ? 180 : 0; heading += (want - heading) * (1 - Math.exp(-dt * 11)); const lean = Math.atan2(b.x - a.x, b.y - a.y) * -57.3, sway = resting ? 0 : Math.sin(ph) * 4; tf += `rotate(${f(heading + lean + sway)}deg) scale(${size})`;
    for (const l of legs) l.style.transform = resting ? '' : `translateY(${f(Math.sin(ph + (l.dataset.leg === '1' ? Math.PI : 0)) * 6)}px)`; }
  else { const slope = Math.atan((b.y - a.y) / (b.x - a.x || 1)) * 57.3; tf += pose === 'run' ? `translateY(${f(-Math.abs(Math.sin(ph * .5)) * 5 * size)}px) rotate(${f(Math.max(-35, Math.min(35, slope)))}deg) scale(${size * dir},${size})` : `scale(${size * (end ? 1 : dir)},${size})`;
    heading = way > 0 ? 100 : 0; hips.forEach((h, k) => { const [hx, hy] = h.dataset.hip.split(','); h.style.transformOrigin = `${hx}px ${hy}px`; h.style.transform = `rotate(${f(Math.sin(ph * .5 + (k % 2 ? 2.4 : 0) + (k > 1 ? .5 : 0)) * 42)}deg)`; }); }
  if (!resting) for (const q of tails) { q.style.transformOrigin = q.closest('.climb') ? '0px 18px' : '-18px -16px'; q.style.transform = `rotate(${f(Math.sin(ph * .5) * 8)}deg)`; }
  squirrel.style.transform = tf;
}
function tick(now) {
  const dt = Math.min(.05, (now - lastT) / 1000 || .016); lastT = now; const to = goal(), reach = innerHeight * .4; pos = Math.max(to - reach, Math.min(to + reach, pos)); // never left behind off screen
  const d = to - pos, cap = Math.max(620, Math.abs(d) * 4) * dt, step = Math.max(-cap, Math.min(cap, d * (1 - Math.exp(-dt * 6))));
  if (Math.abs(d) > 1.5) restAt = now + 260; moving = now < restAt; pos += Math.abs(d) < .4 ? d : step; if (Math.abs(d) > 1.5) stride += Math.abs(step); draw(step / dt, dt);
  if (moving) requestAnimationFrame(tick); else awake = false;
}
let awake = false; const wake = () => { if (awake || still || !route) return; const r = tree.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; awake = true; moving = true; lastT = performance.now(); restAt = lastT + 260; requestAnimationFrame(tick); };
addEventListener('scroll', wake, { passive: true });

/* the experience tree: trunk, a branch per job, a root per qualification */
const tree = $('#tree'), svg = $('#wood'), grown = new Set(); let seen, lastW = 0, lastH = 0;
const watch = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('on'); if (e.target.dataset.k) grown.add(e.target.dataset.k); watch.unobserve(e.target); } }, { rootMargin: '0px 0px -18% 0px' });
function plant() {
  const W = tree.clientWidth, H = tree.clientHeight; if (W === lastW && H === lastH) return; lastW = W; lastH = H; seed = 41;
  const box = tree.getBoundingClientRect(), wide = innerWidth > 760, cx = wide ? W / 2 : 16, soil = $('#roots').offsetTop, cols = ['#f5421d', '#fff7f5', '#ff6f92', '#f5421d', '#ffc233'], out = [];
  firstLimb = null;
  const T = wide ? 58 : 24, top = wide ? 176 : 104, bend = wide ? 16 : 4, at = y => cx + Math.sin((y - top) / (soil - top) * 5) * bend * (1 - (y - top) / (soil - top)), thick = y => (wide ? 20 : 10) + (T - (wide ? 20 : 10)) * Math.pow((y - top) / (soil - top), .8);
  document.querySelectorAll('#roles>article').forEach((a, i) => { const y = a.getBoundingClientRect().top - box.top + (wide ? 62 : 52), s = wide && i % 2 === 0 ? -1 : 1, x = at(y + 36), len = wide ? W / 2 - 40 : W - 50, w = wide ? Math.max(17, thick(y) * .5) : 10;
    const c = [x, y + (wide ? 44 : 30), x + s * len * .14, y - 2, x + s * len * .5, y + 10, x + s * len, y - 14].map(v => +f(v)); firstLimb ??= [c, w];
    out.push(limb(c, w, 2, { n: wide ? 11 : 9, twigs: wide ? 3 : 1, s: wide ? .95 : .72, cols, up: s < 0 ? 1 : -1 })); });
  let L = '', Q = ''; for (let i = 0; i <= 60; i++) { const y = top + (soil + 1 - top) * i / 60, fl = i > 52 ? Math.pow((i - 52) / 8, 2) * (wide ? 12 : 3) : 0, w = thick(Math.min(y, soil)) / 2 + fl; L += (i ? 'L' : 'M') + f(at(y) - w) + ' ' + f(y); Q = 'L' + f(at(y) + w) + ' ' + f(y) + Q; }
  const crown = [[-1, 185, 34], [1, 250, 30], [-.8, 150, 118], [.85, 210, 112], [-.2, 120, 170], [.45, 150, 176]].map(([d, l, h]) => { const k = wide ? 1 : .42, x = at(top + 20), X = Math.max(wide ? -99 : 4 - cx, d * l * k * (wide ? 1 : d < 0 ? .3 : 1)); return limb([x, top + 40, x + X * .2, top + 4, x + X * .6, top - h * k * .7, x + X, top - h * k].map(v => +f(v)), wide ? 15 : 7, 2, { n: 10, s: wide ? 1.05 : .72, cols, twigs: wide ? 4 : 1 }); });
  const roots = [...document.querySelectorAll('#edu p')].map((p, i) => { const y = p.getBoundingClientRect().top - box.top + (wide ? 22 : i ? 40 : 14), s = wide && i % 2 === 0 ? -1 : 1, len = wide ? W / 2 - 60 : W - 60;
    return limb((wide ? [cx, soil - 14, cx + s * 10, y - 14, cx + s * len * .3, y + 10, cx + s * len, y] : [cx, soil - 10, cx - 4, y + 4, cx + 4, y + 4, cx + len, y]).map(v => +f(v)), wide ? 66 : 22, 2); });
  trail(W, soil, at, wide);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = roots.join('') + `<path fill="#2b0718" d="${L}${Q}Z"/>` + crown.join('') + out.join('');
  watch.disconnect(); svg.querySelectorAll('.limb').forEach((g, i) => { g.dataset.k = i; grown.has(String(i)) ? g.classList.add('on') : watch.observe(g); });
}
new ResizeObserver(plant).observe(tree);
const last = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.querySelectorAll('.limb').forEach(g => g.classList.add('on')); }), { threshold: .3 });
last.observe($('#contact'));

/* ---------- Skills: a branch at night, and a bird that comes to sit on it ---------- */
const perch = $('#perch'), night = $('#night'), bird = $('#bird'), quiet = matchMedia('(prefers-reduced-motion:reduce)').matches, groups = [...document.querySelectorAll('#groups>div')];
bird.innerHTML = `<svg viewBox="0 0 120 105"><g class="up"><path d="M60 48C54 20 66-8 88-20C92 6 90 34 78 54Z" fill="#8f1f08"/></g>
  <path d="M84 52L119 45 113 57 117 66 86 70Z" fill="#b82a0c"/><g class="sit" stroke="#ffc233" stroke-width="4" stroke-linecap="round" fill="none"><path d="M54 80V97M45 98H61M68 80V97M59 98H75"/></g>
  <path d="M27 42C29 20 54 14 68 26C90 34 102 54 90 71C77 88 45 87 34 69C29 60 26 52 27 42Z" fill="#f5421d"/><path d="M30 54C33 76 56 87 76 80C62 74 50 64 47 49Z" fill="#ffd0dc"/>
  <g class="head"><path d="M25 28L6 36 25 42Z" fill="#ffc233"/><circle cx="43" cy="34" r="21" fill="#f5421d"/><path d="M40 14C42 4 52 2 58 5C54 9 53 13 52 17Z" fill="#b82a0c"/><g class="eye"><circle cx="37" cy="31" r="4.6" fill="#2b0718"/><circle cx="35.5" cy="29.5" r="1.5" fill="#fff"/></g></g>
  <g class="sit"><path d="M55 42C78 36 99 52 106 72C86 77 58 70 55 42Z" fill="#b82a0c"/><path d="M67 53C77 53 86 58 92 65M68 61C74 62 79 65 83 69" fill="none" stroke="#f5421d" stroke-width="3" stroke-linecap="round"/></g>
  <g class="up"><path d="M56 48C60 14 86-8 114-14C112 16 102 42 80 57Z" fill="#d93511"/></g></svg>`;
let curve, thickA, spots = [], spot = -1, flying = false, arrived = false, face = 1, nightW = 0;
const place = (x, y, tilt = 0) => { bird.style.transform = `translate(${f(x)}px,${f(y)}px) scaleX(${face}) rotate(${tilt}deg)`; };
function paintNight() {
  const W = perch.clientWidth; if (W === nightW) return; nightW = W; seed = 99;
  const wide = innerWidth > 760, H = night.clientHeight, out = perch.getBoundingClientRect().left + 30, k = wide ? 1 : .72; thickA = wide ? 30 : 20;
  curve = [-out, H * .74, W * .3, H * .38, W * .62, H * .78, W * .985, H * .47].map(v => +f(v));
  const at = x => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; on(curve, m)[0] < x ? a = m : b = m; } const [, y] = on(curve, a); return [y, (thickA + (3 - thickA) * Math.pow(a, .7)) / 2]; };
  spots = groups.map((g, i) => { const x = wide ? g.offsetLeft + g.offsetWidth * .5 : W * (.2 + .22 * i), [y, w] = at(x); return [x, y - w]; });
  let stars = ''; for (let i = 0; i < (wide ? 26 : 12); i++) stars += `<circle cx="${f(rnd() * (W + 120) - 60)}" cy="${f(rnd() * H * .62 - 70)}" r="${f(1 + rnd() * 1.6)}" fill="#ffd0dc" opacity="${(.35 + rnd() * .5).toFixed(2)}"/>`;
  let ropes = ''; for (const g of wide ? groups : groups.slice(0, 1)) for (const x of [g.offsetLeft + 16, g.offsetLeft + g.offsetWidth - 16]) { const y = at(x)[0]; ropes += `<path d="M${f(x)} ${f(y)}V${H + 12}" stroke="#ffd0dc" stroke-width="2" opacity=".7"/>`; }
  const mx = W * (wide ? .845 : .78), my = H * (wide ? .3 : .3), r = 92 * k, was = night.querySelector('.limb.on');
  night.innerHTML = `${stars}<circle cx="${f(mx)}" cy="${f(my)}" r="${f(r)}" fill="#ffe3da"/><g fill="#ffc4c4"><circle cx="${f(mx - r * .36)}" cy="${f(my - r * .3)}" r="${f(r * .17)}"/><circle cx="${f(mx + r * .34)}" cy="${f(my - r * .46)}" r="${f(r * .1)}"/><circle cx="${f(mx + r * .42)}" cy="${f(my + r * .22)}" r="${f(r * .2)}"/></g>${ropes}` +
    limb(curve, thickA, 3, { n: wide ? 17 : 9, twigs: wide ? 6 : 4, s: wide ? 1 : .78, ink: '#7d2b49', cols: ['#ffc233', '#ff6a45', '#ffd0dc', '#ff9fb8'] });
  if (was || quiet) night.querySelector('.limb').classList.add('on');
  if (spot >= 0 && !flying) place(...spots[spot]);
}
function fly(to, first) {
  if (flying || to === spot || !spots[to]) return; flying = true; const [x1, y1] = spots[to], W = perch.clientWidth, [x0, y0] = first ? [W + 160, -190] : spots[spot], dx = x1 - x0;
  const time = first ? 2300 : 620 + Math.min(700, Math.abs(dx) * .8), lift = first ? -60 : -70 - Math.abs(dx) * .08, t0 = performance.now(); face = dx > 0 ? -1 : 1; bird.style.visibility = 'visible'; bird.classList.add('fly');
  const step = now => { const u = Math.min(1, (now - t0) / time), e = first ? 1 - Math.pow(1 - u, 2.2) : u * u * (3 - 2 * u), a = 1 - e;
    place(x0 + dx * e, a * a * y0 + 2 * a * e * (Math.min(y0, y1) + lift) + e * e * y1, u < .8 ? -7 : 14 * Math.sin((u - .8) / .2 * Math.PI));
    if (u < 1) return requestAnimationFrame(step); flying = false; arrived = true; spot = to; bird.classList.remove('fly'); place(...spots[to]); land(x1, y1); };
  requestAnimationFrame(step);
}
function land(x, y) {
  for (let i = 0; i < 3; i++) { const d = el('div', '', 'drop'), s = i % 2 ? 1 : -1, X = x + (i - 1) * 46; d.innerHTML = `<svg viewBox="0 -12 30 24" width="26">${leaf(0, 0, 0, 1, ['#ffc233', '#ffd0dc', '#ff6a45'][i])}</svg>`; perch.append(d);
    d.animate([{ transform: `translate(${X}px,${y}px) rotate(0)`, opacity: 1 }, { transform: `translate(${X + s * 34}px,${y + 60}px) rotate(${s * 70}deg)`, opacity: 1 }, { transform: `translate(${X - s * 12}px,${y + 125}px) rotate(${s * 20}deg)`, opacity: 1 }, { transform: `translate(${X + s * 22}px,${y + 190}px) rotate(${s * 110}deg)`, opacity: 0 }], { duration: 2400 + i * 350, easing: 'ease-in-out' }).onfinish = () => d.remove(); }
}
new ResizeObserver(paintNight).observe(perch); document.fonts?.ready.then(() => { nightW = 0; paintNight(); });
groups.forEach((g, i) => { const come = () => { if (arrived && !quiet) fly(i); }; g.addEventListener('pointerenter', come); g.addEventListener('click', come); });
new IntersectionObserver((es, o) => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); paintNight(); night.querySelector('.limb').classList.add('on');
  if (quiet) { spot = 1; bird.style.visibility = 'visible'; place(...spots[1]); } else setTimeout(() => fly(1, true), 900); }, { threshold: .6 }).observe(night);
}
