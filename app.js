const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('redthread.' + k)) ?? d; } catch { return d; } };
const keep = (k, v) => { try { localStorage.setItem('redthread.' + k, JSON.stringify(v)); } catch {} };
const pid = (h, i) => h.id + '-' + i;
const ALL = HOMES.flatMap(h => h.people.map((p, i) => ({ id: pid(h, i), h, p })));
const fresh = () => ({ homes: Object.fromEntries(HOMES.map(h => [h.id, { done: !!h.go, coach: !!h.coach, msg: h.msg || null, people: h.people.map((_, i) => h.go ? { go: h.go[i] !== null, meal: h.go[i], need: h.need?.[i] || '' } : { go: null, meal: null, need: '' }) }])), seats: { 'whitlock-0': '1-0', 'whitlock-1': '1-1', 'parents-0': '1-4', 'parents-1': '1-5', 'gran-0': '1-2', 'uncle-0': '1-6', 'priya-0': '2-0', 'priya-1': '2-4' } });
let lang = load('lang', /^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en'), S = { ...fresh(), ...load('state', {}) };
let home = 'lan', draft = null, picked = null, way = 'train', errs = {}, tied = false;
const L = () => lang === 'zh' ? 0 : 1, colon = () => lang === 'zh' ? '：' : ': ', comma = () => lang === 'zh' ? '，' : ', ';
const t = (k, v = {}) => T[k][L()].replace(/\{(\w)\}/g, (_, x) => v[x]);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const H = id => HOMES.find(h => h.id === id), who = id => ALL.find(a => a.id === id);
const R = a => S.homes[a.h.id].people[+a.id.split('-')[1]];
const coming = () => ALL.filter(a => R(a).go);
const text = m => m ? (typeof m === 'string' ? m : m[lang]) : '';
const save = () => { keep('state', S); render(); };
const say = m => { const e = $('#toast'); e.textContent = m; e.className = 'on'; clearTimeout(say.t); say.t = setTimeout(() => e.className = '', 3400); };
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const startDraft = () => { draft = structuredClone(S.homes[home]); draft.msg = text(draft.msg); draft.people.forEach(d => d.need = text(d.need)); errs = {}; };

const daysLeft = () => { const now = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date()), d = Math.round((Date.parse(DAY) - Date.parse(now)) / 864e5); return d > 0 ? t('left', { n: d }) : d === 0 ? t('today') : t('past'); };
const chip = (act, v, label, on, extra = '') => `<button type="button" data-act="${act}" data-v="${v}" data-k="${act}-${v}" aria-pressed="${!!on}" ${extra}>${label}</button>`;
const bow = `<svg class="bow" viewBox="0 0 300 150" aria-hidden="true"><path pathLength="1" d="M0 74C50 74 100 78 146 78C110 30 50 0 40 34C32 66 100 84 150 78C200 84 268 66 260 34C250 0 190 30 154 78C200 78 250 74 300 74"/><path pathLength="1" d="M150 78C140 100 116 124 92 144M150 78C160 100 184 124 208 144"/><circle cx="150" cy="78" r="9"/></svg>`;

function invite() {
  const h = H(home), names = h.people.map(p => p[lang]), was = S.homes[home].done;
  return `<section class="hero"><p class="dear">${t('dear', { x: h.name[lang] })}<br>${t('ask')}</p><i data-knot="8"></i><h1><span>${lang === 'zh' ? '苏禾' : 'Su He'}</span><em>${t('and')}</em><span lang="en">James</span></h1><i data-knot="82" data-loop="26"></i>
  <div class="facts"><p><b>${t('when')}</b><br>${t('where')}</p><p class="left">${daysLeft()}</p><div class="acts"><a class="btn" href="#reply" data-act="to" data-v="reply">${t('reply')}</a><button type="button" class="btn line" data-act="ics">${t('cal')}</button></div></div><i data-knot="94"></i></section>
  <section class="saying"><i data-knot="50" data-loop="34"></i><i data-knot="3" class="gap"></i><p>${t('thread')}</p><i data-knot="3"></i></section>
  <section class="day" id="day"><h2>${t('dayT')}</h2><ol>${PLAN.map((p, i) => `<li><i data-knot="L" class="bead"></i><time>${p.t}</time><div><h3>${p[lang]}</h3><p>${p.d[L()]}</p></div></li>`).join('')}</ol></section>
  <section class="way" id="way"><i data-knot="98"></i><i data-knot="98" class="low"></i><div><h2>${t('wayT')}</h2><div class="chips" role="group" aria-label="${t('wayT')}">${Object.entries(WAYS).map(([k, w]) => chip('way', k, w[lang], way === k)).join('')}</div><p aria-live="polite">${WAYS[way].d[L()]}</p></div>
  <svg class="map ${way}" viewBox="0 0 640 420" role="img" aria-label="${t('map')}"><path class="water" d="M-10 330C120 300 170 390 300 350S470 230 650 262"/><path class="rd" d="M-10 214C130 190 210 250 330 232S500 60 650 40"/><path class="rail" d="M60 -10C80 60 90 110 60 200S30 340 40 430"/>
  <path class="go train" pathLength="1" d="M78 118C130 190 210 250 330 232C370 226 398 200 424 176"/><path class="go car" pathLength="1" d="M640 42C560 56 500 90 460 124C440 142 430 158 424 172"/><path class="go walk" pathLength="1" d="M520 330C500 290 470 262 440 240C420 224 420 200 424 180"/>
  <g class="spot"><circle cx="78" cy="112" r="11"/><text x="98" y="104">${t('station')}</text><circle cx="522" cy="336" r="11"/><text x="522" y="374" text-anchor="middle">${t('inn')}</text><path class="glass" d="M396 172v-34l28-24 28 24v34zM396 138h56M410 172v-34M424 172v-58M438 172v-34"/><text x="424" y="96" text-anchor="middle">${t('glass')}</text><text class="s" x="170" y="376">${t('river')}</text><text class="s" x="626" y="112" text-anchor="end">${t('road')}</text></g></svg></section>
  <section class="reply" id="reply"><i data-knot="4"></i><i data-knot="4" class="low"></i><form novalidate><h2>${t('repT')}</h2><p>${t('repP')}</p><label for="home">${t('who')}</label><select id="home">${HOMES.map(x => `<option value="${x.id}" ${x.id === home ? 'selected' : ''}>${x.name[lang]}</option>`).join('')}</select>
  ${h.people.map((p, i) => { const d = draft.people[i]; return `<fieldset><legend>${names[i]}</legend><div class="chips">${chip('go', i + ',1', t('yes'), d.go === true)}${chip('go', i + ',0', t('no'), d.go === false)}</div>${d.go ? `<div class="chips meal" role="group" aria-label="${t('meal', { x: names[i] })}">${Object.entries(MEALS).map(([k, m]) => chip('meal', i + ',' + k, m[lang], d.meal === k)).join('')}</div><label for="need${i}">${t('need')}</label><input id="need${i}" data-need="${i}" maxlength="80" value="${esc(d.need)}">` : ''}<p class="err" role="alert">${errs[i] || ''}</p></fieldset>`; }).join('')}
  ${draft.people.some(d => d.go) ? `<button type="button" class="check" data-act="coach" data-k="coach" aria-pressed="${draft.coach}"><i></i>${t('coach')}</button>` : ''}<label for="msg">${t('msg')}</label><textarea id="msg" rows="2" maxlength="120">${esc(draft.msg)}</textarea><button class="btn big">${t(was ? 'again' : 'tie')}</button></form><div class="tied${was ? ' on' : ''}${tied ? ' new' : ''}"><i data-knot="50" class="end"></i>${bow}<p role="status">${was ? t(S.homes[home].people.some(d => d.go) ? 'knotY' : 'knotN') : ''}</p></div></section>
  <section class="line" id="line"><h2>${t('lineT')}</h2><p>${t('lineP', { n: coming().length })}</p><ul>${HOMES.filter(x => S.homes[x.id].done && S.homes[x.id].people.some(d => d.go)).map(x => { const m = text(S.homes[x.id].msg); return `<li class="${x.id === home ? 'me' : ''}"><b>${x.name[lang]}</b>${m ? `<p>${esc(m)}</p>` : ''}</li>`; }).join('')}</ul></section>
  <section class="qa"><h2>${t('qaT')}</h2><div>${QA.map(q => `<details><summary>${q[L()][0]}</summary><p>${q[L()][1]}</p></details>`).join('')}</div></section>`;
}

function planPage() {
  const yes = coming(), seatOf = Object.fromEntries(Object.entries(S.seats).map(([p, s]) => [s, p])), free = yes.filter(a => !S.seats[a.id]);
  const no = ALL.filter(a => R(a).go === false).length, wait = ALL.filter(a => R(a).go === null).length, bus = yes.filter(a => S.homes[a.h.id].coach).length, needs = yes.filter(a => R(a).need);
  return `<section class="plan"><h1>${t('pT')}</h1><p>${t('pP')}</p><dl class="stats">${[['sY', yes.length], ['sN', no], ['sW', wait], ['sC', bus]].map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <div class="two"><div><h2>${t('meals')}</h2><ul class="rows">${Object.entries(MEALS).map(([k, m]) => `<li><span>${m[lang]}</span><b>${yes.filter(a => R(a).meal === k).length}</b></li>`).join('')}</ul></div><div><h2>${t('needs')}</h2><ul class="rows">${needs.length ? needs.map(a => `<li><span>${a.p[lang]}</span><b>${esc(text(R(a).need))}</b></li>`).join('') : `<li>${t('none')}</li>`}</ul></div></div>
  <h2>${t('seatT')}</h2><p>${t('seatP')}</p><div class="pool" role="group" aria-label="${t('unseated')}"><h3>${t('unseated')} (${free.length})</h3><div class="chips">${free.length ? free.map(a => chip('pick', a.id, a.p[lang], picked === a.id)).join('') : `<p>${t('allIn')}</p>`}</div><div class="acts"><button type="button" class="btn" data-act="auto" data-k="auto" ${free.length ? '' : 'disabled'}>${t('auto')}</button>${picked && S.seats[picked] ? `<button type="button" class="btn line" data-act="unseat">${t('unseat')}</button>` : ''}</div><p role="status">${picked ? t('picked', { x: who(picked).p[lang] }) : ''}</p></div>
  <div class="tables">${TABLES.map((tb, ti) => `<div class="tb"><h3>${tb[lang]}</h3><div class="seats">${Array.from({ length: SEATS }, (_, i) => { const id = seatOf[ti + '-' + i], a = id && who(id); return `<button type="button" data-act="seat" data-v="${ti}-${i}" data-k="seat-${ti}-${i}" class="${a ? 'side' + a.h.side : ''}" aria-pressed="${!!a && picked === id}" aria-label="${t('seat', { t: tb[lang], n: i + 1 })}${colon()}${a ? a.p[lang] : t('empty')}">${a ? a.p[lang].replace(/ \(.*/, '') : ''}</button>`; }).join('')}<i></i></div></div>`).join('')}</div>
  <div class="head"><h2>${t('listT')}</h2><button type="button" class="btn line" data-act="csv">${t('csv')}</button></div><ul class="homes">${HOMES.map(h => `<li><div><b>${h.name[lang]}</b><p>${h.people.map((p, i) => { const r = S.homes[h.id].people[i]; return `${p[lang]}${colon()}${r.go === null ? t('sW') : r.go ? MEALS[r.meal]?.[lang] ?? t('sY') : t('sN')}`; }).join('<br>')}</p></div><div class="acts"><button type="button" class="plain" data-act="copy" data-v="${h.id}" aria-label="${t('copy')}${colon()}${h.name[lang]}">${t('copy')}</button><a class="plain" href="#for-${h.id}" aria-label="${t('open')}${colon()}${h.name[lang]}">${t('open')}</a></div></li>`).join('')}</ul></section>`;
}

// ---- the thread: one curve through every knot on the page, drawn as you scroll
function weave() {
  const svg = $('#thread'), main = $('#main'); if (isPlan()) { svg.innerHTML = ''; return; }
  const box = main.getBoundingClientRect(), W = main.clientWidth, HH = main.scrollHeight;
  const pts = $$('[data-knot]', main).map(e => { const r = e.getBoundingClientRect(), k = e.dataset.knot; return { x: k === 'L' ? r.left - box.left + r.width / 2 : W * k / 100, y: r.top - box.top + r.height / 2, loop: +e.dataset.loop || 0 }; });
  let d = `M${-20} ${Math.max(20, pts[0].y - 90)}`, p = { x: -20, y: Math.max(20, pts[0].y - 90) };
  for (const q of pts) {
    const m = (q.y - p.y) * .5; d += `C${p.x} ${p.y + m} ${q.x} ${q.y - m} ${q.x} ${q.y}`;
    if (q.loop) { const r = q.loop, s = q.x > W / 2 ? -1 : 1; d += `C${q.x} ${q.y + r * 2.2} ${q.x + s * r * 3} ${q.y + r * 1.6} ${q.x + s * r * 2.4} ${q.y}S${q.x} ${q.y - r * .6} ${q.x} ${q.y + r * 1.5}`; q.y += r * 1.5; }
    p = q;
  }
  svg.setAttribute('viewBox', `0 0 ${W} ${HH}`); svg.style.height = HH + 'px'; svg.innerHTML = `<path d="${d}"/>`;
  const path = svg.firstChild, len = path.getTotalLength(), ys = []; let top = 0;
  for (let i = 0; i <= 300; i++) ys.push(top = Math.max(top, path.getPointAtLength(len * i / 300).y));
  weave.at = { path, len, ys }; path.style.strokeDasharray = len; pull();
}
function pull() {
  const w = weave.at; if (!w || isPlan()) return; if (calm()) { w.path.style.strokeDashoffset = 0; return; }
  const y = innerHeight * .72 - $('#main').getBoundingClientRect().top; let i = w.ys.findIndex(v => v > y); if (i < 0) i = 300; w.path.style.strokeDashoffset = w.len * (1 - i / 300);
}
addEventListener('scroll', () => { pull.f ||= requestAnimationFrame(() => { pull.f = 0; pull(); }); }, { passive: true });

const isPlan = () => location.hash === '#plan';
function render() {
  const k = document.activeElement?.dataset?.k, plan = isPlan(); if (!draft) startDraft();
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en-GB'; document.title = t('title'); document.body.classList.toggle('is-plan', plan);
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $('#lang').lang = lang === 'zh' ? 'en' : 'zh-Hans'; const go = $('#to-plan'); go.textContent = t(plan ? 'back' : 'plan'); go.href = plan ? '#for-' + home : '#plan';
  const open = $$('details').map(d => d.open); $('#main').innerHTML = plan ? planPage() : invite(); $$('details').forEach((d, i) => { d.open = !!open[i]; d.addEventListener('toggle', weave); });
  if (k) $(`[data-k="${k}"]`)?.focus({ preventScroll: true }); weave();
}
const pad = x => String(x).padStart(2, '0');
function file(name, type, body) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
const ACT = {
  to(v) { $('#' + v).scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); $('#home').focus({ preventScroll: true }); },
  way(v) { way = v; render(); },
  go(v) { const [i, y] = v.split(','); const d = draft.people[i]; d.go = y === '1'; if (!d.go) d.meal = null; delete errs[i]; render(); },
  meal(v) { const [i, m] = v.split(','); draft.people[i].meal = m; delete errs[i]; render(); },
  coach() { draft.coach = !draft.coach; render(); },
  // 14:00 to 23:00 British Summer Time
  ics() { file('su-he-and-james.ics', 'text/calendar', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tidewright//Red Thread//EN', 'BEGIN:VEVENT', 'UID:20270619-red-thread@example.com', 'DTSTAMP:20270101T000000Z', 'DTSTART:20270619T130000Z', 'DTEND:20270619T220000Z', `SUMMARY:${t('title')}`, `LOCATION:${t('where').replace(/,/g, '\\,')}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')); },
  pick(v) { picked = picked === v ? null : v; render(); },
  seat(v) {
    const inIt = Object.keys(S.seats).find(p => S.seats[p] === v);
    if (!picked) { if (inIt) { picked = inIt; render(); } return; }
    if (inIt === picked) { picked = null; return render(); }
    const from = S.seats[picked]; if (inIt) { if (from) S.seats[inIt] = from; else delete S.seats[inIt]; } S.seats[picked] = v; picked = null; save();
  },
  unseat() { delete S.seats[picked]; picked = null; save(); },
  auto() {
    // Keep each household side by side where a run of seats is free.
    const free = () => TABLES.map((_, ti) => Array.from({ length: SEATS }, (_, i) => ti + '-' + i).filter(s => !Object.values(S.seats).includes(s)));
    HOMES.map(h => ALL.filter(a => a.h === h && R(a).go && !S.seats[a.id])).filter(g => g.length).sort((a, b) => b.length - a.length).forEach(g => { const f = free(), t0 = f.filter(x => x.length >= g.length).sort((a, b) => a.length - b.length)[0]; (t0 || f.flat()).slice(0, g.length).forEach((s, i) => S.seats[g[i].id] = s); });
    picked = null; save(); const n = coming().filter(a => !S.seats[a.id]).length; if (n) say(t('full', { n }));
  },
  async copy(v) { try { await navigator.clipboard.writeText(location.href.split('#')[0] + '#for-' + v); say(t('copied')); } catch { say(t('copyNo')); } },
  csv() { const q = s => { s = String(s ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }; file('guests.csv', 'text/csv', '\ufeff' + [['guest', 'home', 'status', 'mealH', 'needs', 'sC', 'table'].map(k => q(t(k))), ...ALL.map(a => { const r = R(a), s = S.seats[a.id]?.split('-'); return [a.p[lang], a.h.name[lang], t(r.go === null ? 'sW' : r.go ? 'sY' : 'sN'), r.meal ? MEALS[r.meal][lang] : '', text(r.need), r.go && S.homes[a.h.id].coach ? '1' : '', s ? t('seat', { t: TABLES[s[0]][lang], n: +s[1] + 1 }) : ''].map(q); })].map(r => r.join(',')).join('\r\n')); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; if (b.tagName === 'A') e.preventDefault(); ACT[b.dataset.act](b.dataset.v); });
document.addEventListener('input', e => { if (e.target.dataset.need) draft.people[e.target.dataset.need].need = e.target.value; if (e.target.id === 'msg') draft.msg = e.target.value; });
document.addEventListener('change', e => { if (e.target.id === 'home') { home = e.target.value; tied = false; startDraft(); history.replaceState(null, '', '#for-' + home); render(); $('#home').focus({ preventScroll: true }); } });
document.addEventListener('submit', e => {
  e.preventDefault(); errs = {}; const h = H(home);
  draft.people.forEach((d, i) => { if (d.go === null) errs[i] = t('miss', { x: h.people[i][lang] }); else if (d.go && !d.meal) errs[i] = t('missMeal', { x: h.people[i][lang] }); });
  const bad = Object.keys(errs)[0]; if (bad !== undefined) { render(); $$('fieldset')[bad].querySelector('button').focus(); return; }
  const was = structuredClone(S.homes[home]), old = was.msg, msg = draft.msg.trim(); S.homes[home] = { ...structuredClone(draft), done: true, coach: draft.coach && draft.people.some(d => d.go), msg: msg === text(old) ? old : msg };
  S.homes[home].people.forEach((d, i) => { const o = was.people[i].need; d.need = !d.go ? '' : d.need.trim() === text(o) ? o : d.need.trim(); if (!d.go) delete S.seats[home + '-' + i]; });
  tied = true; startDraft(); save(); $('.tied').scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
});
$('#lang').onclick = () => { const old = S.homes[home], swap = (now, was) => typeof was === 'object' && was && now === text(was) ? was : now; const m = swap(draft.msg, old.msg), ns = draft.people.map((d, i) => swap(d.need, old.people[i].need)); lang = lang === 'zh' ? 'en' : 'zh'; keep('lang', lang); errs = {}; draft.msg = text(m); draft.people.forEach((d, i) => d.need = text(ns[i])); render(); };
$('#reset').onclick = () => { S = fresh(); draft = picked = null; tied = false; save(); scrollTo(0, 0); };
// Each invitation has its own link: #for-lan
const route = () => { const m = location.hash.match(/^#for-(\w+)$/); if (m && H(m[1]) && m[1] !== home) { home = m[1]; draft = null; tied = false; } };
let was = isPlan();
addEventListener('hashchange', () => { route(); render(); if (isPlan() || was) scrollTo(0, 0); was = isPlan(); $('#main').focus({ preventScroll: true }); });
addEventListener('storage', e => { if (e.key === 'redthread.state') { S = { ...fresh(), ...load('state', {}) }; render(); } });
let wide = 0; new ResizeObserver(() => { const m = $('#main'), k = m.clientWidth + ':' + m.scrollHeight; if (k !== wide) { wide = k; weave(); } }).observe($('#main'));
const start = d => { if (d?.S) ({ S, lang, home } = d); route(); render(); document.fonts?.ready.then(weave); };
window.claude?.hot?.snapshot?.(() => ({ S, lang, home }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
