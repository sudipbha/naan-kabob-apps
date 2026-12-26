import { UNITS, EARS } from './content.js';
import { Course, Learner, Ride, freshState, dayKey, STOPS, SKILLS, TAGS, LEVELS, GOAL_DATE, tiles, sameSentence, scoreSpeech, shuffle } from './engine.js';
import * as A from './audio.js';
import { View, drawScene } from './scene.js';
import { POSTCARDS, SEASONS, UNIT_THEME, UNIT_MARK } from './extras.js';

const KEY = 'voie10.v1', $ = document.getElementById('app'), Q = new URLSearchParams(location.search);
// ---------- small helpers ----------
const h = (tag, at = {}, ...kids) => { const [t, ...c] = tag.split('.'), e = document.createElement(t || 'div'); if (c.length) e.className = c.join(' '); for (const [k, v] of Object.entries(at || {})) { if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); } e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
const svg = (d, s = 26, fill) => h('span', { style: 'display:grid', 'aria-hidden': 'true', html: `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${fill ? 0 : 2.2}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>` });
const I = { x: '<path d="M6 6l12 12M18 6L6 18"/>', spk: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3"/>', play: '<path d="M7 4.5v15l12-7.5z"/>', pause: '<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/>', train: '<rect x="5" y="3.5" width="14" height="13" rx="3.5"/><path d="M5 11h14M9 14h.01M15 14h.01M8.5 16.5L6 20.5M15.5 16.5l2.5 4"/>', line: '<circle cx="7" cy="5.5" r="2.5"/><circle cx="7" cy="18.5" r="2.5"/><path d="M7 8v8M13 5.5h7M13 18.5h7M13 12h4"/>', radio: '<path d="M4 13a8 8 0 0116 0"/><rect x="3" y="13" width="4.5" height="7" rx="2" fill="currentColor"/><rect x="16.5" y="13" width="4.5" height="7" rx="2" fill="currentColor"/>', you: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0115 0"/>' };
const LOCO = '<svg viewBox="0 0 38 24" width="38" height="24"><path d="M2 3h22c7 0 12 6 12 12v4H2z" fill="currentColor"/><path d="M24 6c5 0 8 4 9 7h-9z" fill="#BFE3FF"/><rect x="5" y="6" width="6" height="6" rx="1.5" fill="#FFC928"/><rect x="14" y="6" width="6" height="6" rx="1.5" fill="#FFC928"/><circle cx="9" cy="20" r="3" fill="#fff"/><circle cx="9" cy="20" r="1.7" fill="currentColor"/><circle cx="28" cy="20" r="3" fill="#fff"/><circle cx="28" cy="20" r="1.7" fill="currentColor"/></svg>';
const wait = ms => new Promise(r => setTimeout(r, ms));
const gc = it => it.g || '';
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// ---------- saving: local storage, mirrored to IndexedDB in case one is cleared ----------
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('voie10', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function mirror(json) { try { const d = await idb(); await new Promise((ok, no) => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').put(json, 'state'); t.oncomplete = ok; t.onerror = no; }); d.close(); } catch { } }
async function fromMirror() { try { const d = await idb(); const v = await new Promise((ok, no) => { const q = d.transaction('kv').objectStore('kv').get('state'); q.onsuccess = () => ok(q.result); q.onerror = no; }); d.close(); return v; } catch { return null; } }
const valid = s => s && s.v === 1 && s.items && s.streak && s.days && s.set;
const weight = s => valid(s) ? (s.log?.length || 0) + s.rides * 1000 + Object.keys(s.items).length : -1;
let S, saveT = 0, saveErr = false;
function save(nowish) { const json = JSON.stringify(S); try { localStorage.setItem(KEY, json); saveErr = false; } catch { saveErr = true; } clearTimeout(saveT); if (nowish) mirror(json); else saveT = setTimeout(() => mirror(json), 1500); }
async function load() { const read = t => { try { return JSON.parse(t); } catch { return null; } }; let a = null; try { a = read(localStorage.getItem(KEY)); } catch { } const b = read(await fromMirror()); S = weight(b) > weight(a) ? b : valid(a) ? a : freshState(); const f = freshState(S.created); for (const k in f) if (!(k in S)) S[k] = f[k]; }

const course = new Course(UNITS, EARS); let L, view = null;
const setView = v => { view?.stop(); view = v; };
const mount = (...n) => { view?.stop(); view = null; $.replaceChildren(...n); };
const speakable = () => S.set.mic && !quiet; let quiet = false;

// ---------- first run ----------
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function hello() {
  const cv = h('canvas'), box = h('.box'); mount(h('.hello', {}, cv, h('.plate', {}, 'Voie 10'), box)); setView(new View(cv, { theme: 'city', seed: 7, time: 0.05, mark: { k: 'dome', x: 0.62, s: 0.3 } })); view.goal = 1.6; view.timeGoal = 0.74;
  const go = () => { A.unlock(); A.sfx.chime(); S.started = Date.now(); save(true); navigator.storage?.persist?.(); startRide(600); };
  if (iphone && !standalone) box.append(h('h1', {}, 'Put it on your iPhone first'), h('p', {}, 'Your progress is saved inside the installed app, so install before your first ride.'), h('ol', {}, h('li', {}, 'Tap Share in Safari'), h('li', {}, 'Tap Add to Home Screen, then Add'), h('li', {}, 'Open Voie 10 from your Home Screen')), h('button.link', { onclick: () => { box.replaceChildren(...intro()); }, style: 'width:100%' }, 'Just try it in the browser'));
  else box.append(...intro());
  function intro() { return [h('h1', {}, 'French, one ten-minute ride a day'), h('p', {}, '"Voie 10" means Platform 10. It sounds just like "voix", the French word for voice. Turn your sound on and find a spot where you can talk out loud.'), h('button.btn', { onclick: go }, 'Start my first ride')]; }
}

// ---------- tabs ----------
let tab = 'home', radio = null;
function shell(name, ...page) {
  tab = name; const T = [['home', 'Ride', I.train, home], ['line', 'The line', I.line, line], ['radio', 'Radio', I.radio, radioTab], ['you', 'You', I.you, you]];
  mount(h('.status'), h('main.page.' + name, {}, ...page), h('nav.tabs', { 'aria-label': 'Main' }, T.map(([k, t, i, f]) => h('button' + (k === name ? '.on' : ''), { 'aria-current': k === name ? 'page' : null, onclick: () => { A.unlock(); A.sfx.tap(); f(); } }, svg(i), t))));
}
function home() {
  const st = L.streakView(), ui = L.current(), u = course.units[ui], ld = L.load(), pr = L.unitProgress(u), hr = new Date().getHours(), t = hr < 6 ? 1 : hr < 9 ? 0.1 : hr < 16 ? 0.42 : hr < 18 ? 0.76 : hr < 20 ? 0.88 : 1;
  const cv = h('canvas'), today = S.days[dayKey()], sc = Object.keys(S.scenes).length;
  const facts = ['10 minutes', ld.w + ld.p ? `${ld.w + ld.p} new` : null, ld.due ? `${ld.due} to refresh` : null, '1 scene'].filter(Boolean);
  const week = []; const d0 = new Date(); d0.setHours(12); const mon = (d0.getDay() + 6) % 7;
  for (let i = 0; i < 7; i++) { const k = dayKey(+d0 + (i - mon) * 864e5), d = S.days[k], hit = d?.rides > 0, safe = !hit && i < mon && st.n > 0 && S.streak.last && k > (Object.keys(S.days).sort()[0] || k) && (new Date(S.streak.last) - new Date(k)) / 864e5 < st.n; week.push(h('div' + (hit ? '.hit' : safe ? '.safe' : '') + (i === mon ? '.now' : ''), {}, h('i'), ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i])); }
  shell('home', h('.view', {}, cv, h('.over', {}, h('.plate', {}, 'Voie 10'), h('.holes' + (st.today ? '.on' : ''), { 'aria-label': `${st.n} day streak` }, h('i'), plural(st.n, 'day')))),
    h('.wrap', {}, h('.shade', {}, h('.ticket', { style: '--cut:58%' }, h('p.sub', {}, today?.rides ? 'Ticket punched. Next stop' : 'Next stop'), h('h1', {}, u.name), h('p.sub', {}, u.can + '.'), h('.facts', {}, facts.map(f => h('span', {}, f))), h('button.btn', { onclick: () => startRide(600) }, svg(I.train), today?.rides ? 'Ride again' : 'Board now'), h('.short', {}, h('button.link', { onclick: () => startRide(180) }, 'Tired? Ride for 3 minutes')))),
      h('.week', {}, week), h('p.note', {}, st.spare ? `${plural(st.spare, 'spare ticket')} in your pocket. Miss a day and one saves your streak.` : 'Ride seven days in a row to earn a spare ticket.'),
      h('.panel', {}, h('h2', {}, 'Your conductor says'), h('p', {}, coach())), saveErr && h('.panel', {}, h('h2', {}, 'Progress is not saving'), h('p', {}, "This browser is blocking storage. Open Voie 10 from your Home Screen, and make sure you're not in a private tab."))));
  setView(new View(cv, { theme: UNIT_THEME[ui], seed: ui + 7, time: t, mark: UNIT_MARK[ui] })); view.goal = 0.55;
  void pr; void sc;
}
function coach() {
  if (!S.rides) return 'Your first ride is short on English and big on sound. Repeat everything out loud, even badly.';
  const w = L.weakSkill(), t = L.tagRank(), m = L.mixups(1)[0], bits = [], ld = L.load();
  if (m) bits.push(`You sometimes swap "${course.item[m[0]].fr}" and "${course.item[m[1]].fr}", so they'll meet again soon.`);
  if (w && S.skills[w].p < 0.85) bits.push(`${SKILLS[w]} is your weakest side at ${Math.round(S.skills[w].p * 100)}%, so the next ride leans on it.`);
  if (t.length && t[0][1].p < 0.8) bits.push(`"${TAGS[t[0][0]] || t[0][0]}" needs more practice.`);
  if (t.length > 2 && t[t.length - 1][1].p > 0.85) bits.push(`"${TAGS[t[t.length - 1][0]]}" is solid.`);
  if (bits.length < 2) bits.push(`Next ride: ${ld.why}.`);
  return bits.slice(0, 3).join(' ');
}

function line() {
  const cur = L.current(), rows = course.units.map((u, i) => { const p = L.unitProgress(u), done = p.met >= 1, here = i === cur && !done; return h('button.stn' + (done ? '.done' : here ? '.here' : ''), { onclick: () => station(u, i) }, h('span.dot'), h('b', {}, u.name), h('small', {}, u.can), p.met > 0 && h('.bar', {}, h('i', { style: `width:${Math.round(p.met * 100)}%` }))); });
  shell('line', h('.head', {}, h('h1', {}, 'Thirty months, one line'), h('p', {}, 'Ten cities. Each one gets you closer to working in French.')), h('.wrap', {}, h('.season', {}, h('h2', {}, SEASONS[0][0]), h('p', {}, `${SEASONS[0][1]}. ${SEASONS[0][2]}.`)), h('.line', {}, rows), h('.season', {}, h('h2', {}, 'Track being laid')), h('.plan', {}, SEASONS.slice(1).map(s => h('div', {}, h('b', {}, s[0]), h('small', {}, `${s[1]}. ${s[2]}.`))))));
}
function station(u, i) {
  const p = L.unitProgress(u), mk = it => h('button.word', { onclick: () => { A.unlock(); A.play(it.id + '.a'); } }, it.e && h('span', { style: 'flex:none;font-size:30px' }, it.e), h('span', {}, h('b.' + (gc(it) || 'z'), {}, it.fr), h('small', {}, it.en)), svg(I.spk, 22));
  A.unlock(); A.loadPack(u.id);
  modal(h('h2', {}, u.name), h('p.sub', {}, `${u.title}. ${p.k} of ${p.n} words and phrases met.`), p.k ? h('button.btn', { onclick: () => { closeModal(); playScene(u); } }, svg(I.play, 22, 1), 'Replay the scene') : null, h('h3', { style: 'margin:20px 0 4px' }, 'Phrases'), u.P.map(mk), h('h3', { style: 'margin:20px 0 4px' }, 'Words'), u.W.map(mk), h('button.btn.plain', { onclick: closeModal }, 'Close')); void i;
}
let modalEl; const modal = (...k) => { closeModal(); modalEl = h('.modal', { role: 'dialog', 'aria-modal': 'true', onclick: e => { if (e.target === modalEl) closeModal(); } }, h('div', {}, ...k)); $.append(modalEl); }; const closeModal = () => { A.stop(); modalEl?.remove(); modalEl = null; };

// ---------- radio ----------
const au = new Audio(); au.preload = 'none'; let auT = 0, auU = null, epMeta = {};
const countListen = () => { const d = au.currentTime - auT; auT = au.currentTime; if (d > 0 && d < 30) { L.day().lis += d; if (Math.random() < 0.1) save(); } };
au.addEventListener('timeupdate', () => { countListen(); radio?.(); }); ['play', 'pause', 'ended'].forEach(e => au.addEventListener(e, () => { countListen(); save(); radio?.(true); })); au.addEventListener('seeking', () => { auT = au.currentTime; });
au.addEventListener('ended', () => { const i = course.units.indexOf(auU), n = course.units[i + 1]; if (n && L.unitProgress(n).met > 0) tune(n); }); au.addEventListener('error', () => { if (auU) radio?.(true, true); });
function tune(u) { if (auU !== u) { auU = u; au.src = `audio/radio/${u.id}.mp3`; auT = 0; } A.stop(); au.play().catch(() => { }); if ('mediaSession' in navigator) { navigator.mediaSession.metadata = new MediaMetadata({ title: `${u.name}: ${u.title}`, artist: 'Voie 10 Radio', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] }); const m = navigator.mediaSession; m.setActionHandler('play', () => au.play()); m.setActionHandler('pause', () => au.pause()); m.setActionHandler('seekbackward', () => { au.currentTime = Math.max(0, au.currentTime - 15); }); m.setActionHandler('seekforward', () => { au.currentTime += 15; }); } }
function radioTab() {
  const cur = L.current(), pl = h('div'), list = h('.panel');
  const draw = (full, err) => { if (tab !== 'radio' || !pl.isConnected && !full) return; if (full || !pl.firstChild) { pl.replaceChildren(...(auU ? [h('.player', {}, h('h2', {}, auU.name), h('p', {}, err ? "Couldn't load this episode. Check your connection and try again." : auU.title), h('.bar', {}, h('i')), h('.times', {}, h('span'), h('span')), h('.ctl', {}, h('button', { 'aria-label': 'Back 15 seconds', onclick: () => { au.currentTime = Math.max(0, au.currentTime - 15); } }, '−15'), h('button.pp', { 'aria-label': au.paused ? 'Play' : 'Pause', onclick: () => au.paused ? au.play() : au.pause() }, svg(au.paused ? I.play : I.pause, 32, 1)), h('button', { 'aria-label': 'Forward 15 seconds', onclick: () => { au.currentTime += 15; } }, '+15')))] : [])); list.replaceChildren(...course.units.map((u, i) => h('button.ep' + (u === auU ? '.on' : ''), { onclick: () => { u === auU && !au.paused ? au.pause() : tune(u); } }, h('span.n', {}, svg(u === auU && !au.paused ? I.pause : I.play, 22, 1)), h('span', {}, h('b', {}, `${u.name}: ${u.title}`), h('small', {}, `${Math.round((epMeta[u.id] || 240) / 60)} min${i === cur ? ', matches your ride' : i > cur ? ', a peek ahead' : ', review'}`))))); } const D = au.duration || epMeta[auU?.id] || 1, b = pl.querySelector('.bar i'); if (b) { b.style.width = au.currentTime / D * 100 + '%'; const [x, y] = pl.querySelectorAll('.times span'); x.textContent = fmt(au.currentTime); y.textContent = fmt(D); } };
  radio = draw; shell('radio', h('.head', {}, h('h1', {}, 'Voie 10 Radio'), h('p', {}, 'Hear the English, say the French, then check yourself. Made for walks, chores and the ride home. It keeps playing with your screen locked. Not for when you\'re driving or running machinery.')), h('.wrap', {}, pl, list)); draw(true);
}

// ---------- you ----------
function you() {
  const H = L.hours(), f = L.forecast(), lv = LEVELS.findIndex(l => H.total < l[0]), nx = LEVELS[lv < 0 ? 3 : lv], endLv = [...LEVELS].reverse().find(l => f.end >= l[0]), sl = L.slippery(6), tr = L.tagRank();
  const goal = new Date(GOAL_DATE + 'T12:00').toLocaleDateString('en-CA', { month: 'long', year: 'numeric' }), known = Object.keys(S.items).length;
  const sw = (k, t) => { const b = h('button.row' + (S.set[k] ? '.on' : ''), { role: 'switch', 'aria-checked': String(!!S.set[k]), onclick: () => { S.set[k] = !S.set[k]; b.classList.toggle('on', S.set[k]); b.setAttribute('aria-checked', String(S.set[k])); sync(); save(); A.unlock(); if (S.set[k]) A.sfx.tap(); } }, h('span', {}, t), h('span.sw')); return b; };
  const bars = Object.entries(SKILLS).map(([k, t]) => { const v = S.skills[k]; return h('.sk', {}, h('span', {}, t), h('span', {}, v?.n >= 4 ? Math.round(v.p * 100) + '%' : 'not yet'), h('.bar', {}, h('i', { style: `width:${v?.n >= 4 ? v.p * 100 : 0}%` }))); });
  shell('you', h('.head', {}, h('h1', {}, 'Your French so far'), h('p', {}, `${known} words and phrases met, ${plural(S.rides, 'ride')}, ${Math.round(S.km)} km of track.`)), h('.wrap', {},
    h('.panel', {}, h('h2', {}, 'Hours in French'), h('.odo', {}, h('span.disp', {}, H.total < 10 ? H.total.toFixed(1) : Math.round(H.total)), h('span', {}, 'of about 600 to work in French')), h('.scale', {}, h('i', { style: `width:${Math.min(100, H.total / 6)}%` }), LEVELS.map(l => h('u', { style: `left:calc(${l[0] / 6}% - ${l[0] === 600 ? 3 : 1}px)` }, h('span', {}, l[1])))), h('p', {}, S.rides < 3 ? `Next marker: ${nx[1]}, around ${nx[0]} hours. ${nx[2]}.` : `At your pace of ${Math.round(f.min)} minutes a day, you'll have about ${Math.round(f.end)} hours by ${goal}${endLv ? `, which is around ${endLv[1]}` : ''}. For the bilingual goal you need about ${Math.ceil(f.need)} minutes a day. Radio and real conversations count.`), h('button.btn.plain', { onclick: () => { S.other += 15; const d = L.day(); d.oth = (d.oth || 0) + 900; save(); A.unlock(); A.sfx.good(3); you(); } }, 'Add 15 min of French elsewhere')),
    h('.panel', {}, h('h2', {}, 'Four sides of your French'), ...bars, tr.length ? h('p', { style: 'margin-top:14px' }, `Strongest: ${tr.slice(-2).reverse().map(t => TAGS[t[0]]).join(', ')}. Needs work: ${tr.slice(0, 2).map(t => TAGS[t[0]]).join(', ')}.`) : h('p.sub', {}, 'After a few rides, your strengths and weak spots appear here.')),
    sl.length ? h('.panel', {}, h('h2', {}, 'Slippery ones'), h('p.sub', {}, 'You miss these most, so they come back sooner.'), sl.map(id => { const it = course.item[id]; return h('button.word', { onclick: () => { A.unlock(); A.play(id + '.a'); } }, h('span', {}, h('b.' + (gc(it) || 'z'), {}, it.fr), h('small', {}, it.en)), svg(I.spk, 22)); })) : null,
    h('.panel', {}, h('h2', {}, `Postcards, ${S.post.length} of ${POSTCARDS.length}`), h('.cards', {}, [...S.post].reverse().map(i => pc(POSTCARDS[i])), S.post.length < POSTCARDS.length ? h('.pc.off', {}, 'Next one: soon') : null)),
    h('.panel', {}, h('h2', {}, 'Settings'), sw('mic', 'Speaking exercises'), sw('fx', 'Sound effects'), sw('amb', 'Train sounds'), sw('hap', 'Vibration')),
    h('.panel', {}, h('h2', {}, 'Your data'), h('p.sub', {}, 'Everything stays on this phone. Save a backup now and then.'), h('button.btn.plain', { style: 'margin-top:12px', onclick: report }, 'Copy my report for Claude'), h('button.btn.plain', { style: 'margin-top:14px', onclick: backup }, 'Save a backup'), h('button.btn.plain', { style: 'margin-top:14px', onclick: restore }, 'Restore a backup')), h('p.note', { style: 'margin-top:18px' }, h('a', { href: 'CREDITS.md', style: 'color:inherit' }, 'Voices and credits'))));
}
function pc(p) { const c = h('canvas'); const el = h('button.pc', { onclick: () => modal(postcard(p), h('button.btn', { onclick: closeModal }, 'Close')) }, c, h('div', {}, h('b', {}, p.place), p.fr)); requestAnimationFrame(() => paint(c, p)); return el; }
function paint(c, p) { const w = c.clientWidth, k = c.clientHeight, d = Math.min(2, devicePixelRatio); if (!w) return; c.width = w * d; c.height = k * d; const g = c.getContext('2d'); g.scale(d, d); drawScene(g, w, k, { ...p, x: p.seed * 37 }); }
function postcard(p) { const c = h('canvas'); requestAnimationFrame(() => paint(c, p)); return h('.post', {}, h('.cv', {}, c), h('h2', {}, p.fr), h('p', {}, p.en), h('p', { style: 'margin-top:8px;font-weight:700' }, p.place)); }
const sync = () => { A.opt.fx = S.set.fx; A.opt.amb = S.set.amb; A.opt.hap = S.set.hap; A.refresh(); };
async function report() {
  const top = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [Math.round(v.p * 100), v.n]])), days = Object.entries(S.days).slice(-21).map(([k, d]) => [k, Math.round(d.sec / 60), Math.round(d.lis / 60), d.rides, d.n ? Math.round(d.ok / d.n * 100) : 0]);
  const t = 'Voie 10 report\n' + JSON.stringify({ rides: S.rides, streak: S.streak.n, best: S.streak.best, met: Object.keys(S.items).length, station: course.units[L.current()].name, hours: +L.hours().total.toFixed(1), skills: top(S.skills), topics: top(S.tags), slippery: L.slippery(12).map(i => course.item[i].fr), mixups: L.mixups(8).map(m => [course.item[m[0]].fr, course.item[m[1]].fr, m[2]]), ears: top(S.ears), secondsPerAnswer: Object.fromEntries(Object.entries(S.rt).map(([k, v]) => [k, +(v / 1000).toFixed(1)])), 'days [date, ride min, radio min, rides, % right]': days, speech: S.sp || 'untested', ua: navigator.userAgent.slice(0, 90) });
  try { await navigator.clipboard.writeText(t); modal(h('h2', {}, 'Report copied'), h('p', {}, 'Paste it into your chat with Claude and say what felt good or annoying.'), h('button.btn', { onclick: closeModal }, 'OK')); } catch { modal(h('h2', {}, 'Your report'), h('textarea', { style: 'width:100%;height:200px;font-size:16px', readonly: true }, t), h('button.btn', { onclick: closeModal }, 'Close')); }
}
async function backup() { save(true); const name = `voie10-${dayKey()}.json`, f = new File([JSON.stringify(S)], name, { type: 'application/json' }); if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } } const a = h('a', { href: URL.createObjectURL(f), download: name }); a.click(); }
function restore() { const i = h('input', { type: 'file', accept: 'application/json,.json' }); i.onchange = async () => { let s; try { s = JSON.parse(await i.files[0].text()); } catch { } if (!valid(s)) return modal(h('h2', {}, "That file isn't a Voie 10 backup"), h('p', {}, 'Nothing was changed. Pick the file named voie10 with a date.'), h('button.btn', { onclick: closeModal }, 'OK')); modal(h('h2', {}, 'Replace what is on this phone?'), h('p', {}, `The backup has ${plural(s.rides, 'ride')} and ${Object.keys(s.items).length} words and phrases. This phone has ${plural(S.rides, 'ride')}.`), h('button.btn', { onclick: () => { S = { ...freshState(), ...s }; L = new Learner(course, S); sync(); save(true); closeModal(); home(); } }, 'Use the backup'), h('button.btn.plain', { onclick: closeModal }, 'Keep this phone\'s')); }; i.click(); }

// ================================ THE RIDE ================================
let R = null;
const alive = r => R === r && !r.over;
async function startRide(len) {
  au.pause(); A.unlock(); closeModal(); if (+Q.get('len')) len = +Q.get('len'); quiet = false;
  const ui = L.current(), ride = new Ride(L, { len, mic: S.set.mic }), cv = h('canvas');
  const fill = h('.fill'), loco = h('.loco', { html: LOCO }), nodes = ride.ends.slice(0, 4).map((e, i) => ride.scale[i] ? h('s', { style: `left:${e / len * 100}%` }) : null).filter(Boolean), combo = h('.combo', {}, ''), body = h('section.stage'), foot = h('.foot');
  const r = R = { ride, len, body, foot, combo, el: 0, run: 0, best: 0, n: 0, ok: 0, km: 0, over: false, lastIn: performance.now(), t0: performance.now(), ends: ride.ends, neu0: Object.keys(S.items).length };
  mount(h('.ride', {}, h('.view', {}, cv, h('.over', {}, h('button.ic', { 'aria-label': 'Leave the ride', onclick: () => leave(r) }, svg(I.x, 24)), combo), h('.track', {}, h('.rail'), fill, nodes, loco)), body, foot));
  setView(new View(cv, { theme: UNIT_THEME[ui], seed: ui + 7, time: 0, mark: UNIT_MARK[ui] })); view.goal = 1; A.train(true); [course.units[ui].id, 'ear', 'tok'].forEach(A.loadPack);
  $.addEventListener('pointerdown', r.touch = () => { r.lastIn = performance.now(); }, true);
  let last = performance.now(); r.iv = setInterval(() => { if (!alive(r)) { clearInterval(r.iv); return; } const n = performance.now(), d = Math.min(2, (n - last) / 1000); last = n; if (document.hidden || n - r.lastIn > 60000 || modalEl) return; r.el += d; L.day().sec += d; const p = Math.min(1, r.el / len); fill.style.width = p * 100 + '%'; loco.style.left = `calc(${p * 100}% - ${p * 38}px)`; nodes.forEach(x => x.classList.toggle('on', parseFloat(x.style.left) <= p * 100)); if (view) view.timeGoal = p * 0.94; }, 250);
  if (S.rides === 0) { A.sfx.chime(); }
  advance(r);
}
function leave(r) { modal(h('h2', {}, 'Get off here?'), h('p', {}, "What you learned is saved, but your ticket only gets punched when you reach the end."), h('button.btn', { onclick: closeModal }, 'Stay on board'), h('button.btn.plain', { onclick: () => { closeModal(); shut(r); L.commit(); save(true); home(); } }, 'Leave the ride')); }
function shut(r) { r.over = true; clearInterval(r.iv); $.removeEventListener('pointerdown', r.touch, true); A.stop(); A.train(false); R = null; }
let lastStop = -1;
async function advance(r) {
  if (!alive(r)) return; let ex = r.ride.next(r.el); if (!ex) return arrive(r); ex = r.ride.ready(ex);
  if ((ex.t === 'speak') && !speakable()) ex = { ...r.ride.make(ex.id, ex.it.k === 'w' ? 'picPick' : 'build'), stop: ex.stop };
  if (ex.stop !== lastStop) { lastStop = ex.stop; if (r.n) { A.sfx.chime(); await wait(350); if (!alive(r)) return; } }
  r.body.replaceChildren(); r.body.scrollTop = 0; r.foot.className = 'foot'; r.foot.replaceChildren(); r.body.classList.remove('in'); void r.body.offsetWidth; r.body.classList.add('in');
  r.ex = ex; r.t = performance.now(); r.help = false; r.locked = false; X[ex.t](r, ex);
}
const put = (r, ...k) => r.body.append(...k.flat().filter(Boolean)); const footer = (r, ...k) => r.foot.replaceChildren(...k.filter(Boolean));
const VK = () => Math.random() < 0.55 ? '.a' : '.b';
function speaker(r, key, { slow = true, mini = false } = {}) { const box = h('.spk' + (mini ? '.mini' : ''), {}), go = async k => { box.classList.add('talk'); const v = await A.play(k); box.classList.remove('talk'); return v; }; box.append(h('button.s1', { 'aria-label': 'Play again', onclick: () => go(key) }, svg(I.spk, mini ? 28 : 40))); if (slow && r.ex.it?.k === 'p') box.append(h('button.s2', { onclick: () => { r.help = true; go(r.ex.id + '.s'); } }, 'Slower')); box.go = () => go(key); return box; }

// Score an answer, show the result, move on. Right answers flow; wrong ones wait for you.
async function grade(r, ok, { given, say, title, note, quietFx } = {}) {
  if (r.locked || !alive(r)) return; r.locked = true; const ex = r.ex, ms = performance.now() - r.t; r.n++; if (ok) { r.ok++; r.run++; r.best = Math.max(r.best, r.run); r.km += 0.4 + Math.min(r.run, 10) * 0.06; } else r.run = 0;
  r.ride.result(ex, { ok, ms, given, help: r.help }); save(); if (view) view.goal = 1 + Math.min(r.run, 12) * 0.22; A.trainSpeed(1 + Math.min(r.run, 12) * 0.05);
  r.combo.textContent = `${r.run} in a row`; r.combo.classList.toggle('on', r.run >= 3); r.combo.classList.remove('pop'); void r.combo.offsetWidth; r.combo.classList.add('pop'); if (!quietFx) ok ? A.sfx.good(r.run) : A.sfx.bad();
  const it = ex.it, key = say || (it ? it.id + VK() : null); 
  if (ok) { if (title || note) sheet(r, true, title, note); if (key) { await wait(260); if (!alive(r)) return; await A.play(key); } await wait(key ? 180 : 420); if (alive(r) && r.ex === ex) advance(r); return; }
  sheet(r, false, title || (it ? it.fr : 'Not quite'), note ?? (it ? it.en : ''), () => { A.stop(); advance(r); }); if (key) { await wait(450); if (alive(r) && r.ex === ex) A.play(key); }
}
function sheet(r, ok, t, n, next) { r.foot.className = 'foot sheet ' + (ok ? 'ok' : 'ko'); footer(r, h('h3', {}, t), n ? h('p', {}, n) : null, next && h('button.btn.no', { onclick: next }, 'Got it')); r.foot.setAttribute('role', 'status'); }
const cap = s => s[0].toUpperCase() + s.slice(1);

const X = {
  // --- first meeting: picture and sound for words, no English unless asked ---
  meet(r, ex) {
    const it = ex.it, next = easy => { if (r.locked) return; r.locked = true; A.stop(); A.sfx.tap(); r.ride.result(ex, { easy }); save(); advance(r); }, sp = speaker(r, it.id + '.a', { mini: true });
    if (it.k === 'w') { const en = h('p.en', { style: 'visibility:hidden' }, it.en); put(r, h('.grow'), h('.big', { 'aria-label': it.en, role: 'img' }, it.e), h('.fr.' + (gc(it) || 'z'), { style: 'margin:20px 0 4px', lang: 'fr' }, it.fr), en, h('div', { style: 'height:12px' }), sp, h('button.link', { style: 'align-self:center', onclick: e => { en.style.visibility = 'visible'; e.target.style.visibility = 'hidden'; } }, 'Show English'), h('.grow')); }
    else { const words = it.fr.split(' '); put(r, h('.grow'), sp, h('.fr', { style: 'margin:22px 0 10px', lang: 'fr' }, words.map(w => { const k = 't:' + w.replace(/[!?.,;:«»]/g, '').toLowerCase(); return A.has(k) ? h('button', { onclick: () => A.play(k) }, w) : w + ' '; })), h('p.en', {}, it.en), h('p.hint', { style: 'text-align:center;margin-top:18px' }, 'Tap a word to hear it alone. Then say the whole thing.'), h('.grow')); }
    footer(r, h('.two', {}, h('button.btn.plain', { onclick: () => next(true) }, 'I know it'), h('button.btn', { onclick: () => next(false) }, it.k === 'w' ? 'Next' : 'I said it')));
    sp.go().then(async v => { if (v && it.k === 'p') { await wait(500); if (alive(r) && r.ex === ex && !r.locked) A.play(it.id + '.b'); } });
  },
  listenPick(r, ex) {
    const sp = speaker(r, ex.id + VK(), { slow: false }), g = h('.grid', {}, ex.opts.map(o => h('button.pic', { 'aria-label': o.en, onclick: e => choose(r, ex, g, e.currentTarget, o) }, o.e)));
    put(r, h('h2.ask', {}, 'What did you hear?'), h('.grow'), sp, h('.grow'), g, h('.grow')); sp.go();
  },
  picPick(r, ex) { const g = h('.grid', {}, ex.opts.map(o => h('button.opt', { lang: 'fr', onclick: e => choose(r, ex, g, e.currentTarget, o) }, o.fr))); put(r, h('.grow'), h('.big', { role: 'img', 'aria-label': ex.it.en }, ex.it.e), h('.grow'), g, h('.grow')); },
  meaning(r, ex) { const sp = speaker(r, ex.id + VK()), g = h('.opts', {}, ex.opts.map(o => h('button.opt', { onclick: e => choose(r, ex, g, e.currentTarget, o) }, o.en))); put(r, h('h2.ask', {}, 'What does it mean?'), h('.grow'), sp, h('.grow'), g, h('.grow')); sp.go(); },
  cloze(r, ex) {
    const it = ex.it, rx = new RegExp(`(^|[\\s'-])(${it.cl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=$|[\\s,.!?-])`, 'i'), m = it.fr.match(rx), at = m.index + m[1].length, gap = h('span.gap', {}, '\u00a0'), upper = at === 0;
    const g = h('.opts', {}, ex.opts.map(o => { const t = upper ? cap(o) : o[0] === it.cl[0].toUpperCase() && !/[A-ZÉÀ]/.test(it.fr[at]) ? o : o; return h('button.opt', { lang: 'fr', style: 'text-align:center', onclick: e => { if (r.locked) return; gap.textContent = t; const ok = o === it.cl; mark(g, e.currentTarget, ok, ex.opts.indexOf(it.cl)); if (!ok) gap.style.color = 'var(--stop)'; grade(r, ok, {}); } }, t); }));
    put(r, h('h2.ask', {}, it.en), h('.grow'), h('.fr', { lang: 'fr' }, it.fr.slice(0, at), gap, it.fr.slice(at + it.cl.length)), h('.grow'), g, h('.grow'));
  },
  build(r, ex) { builder(r, ex, [h('p.hint', { style: 'margin:0 0 2px' }, 'Say it in French'), h('h2.ask', {}, ex.it.en)]); },
  dictate(r, ex) { const sp = speaker(r, ex.id + VK(), { mini: true }); builder(r, ex, [h('h2.ask', { style: 'margin-bottom:12px' }, 'Build what you hear'), sp]); sp.go(); },
  match(r, ex) {
    let a = null, b = null, left = ex.set.length, slips = {}; const bad = async (...e) => { e.forEach(x => x.classList.add('wrong')); A.sfx.bad(); await wait(380); e.forEach(x => x.classList.remove('wrong', 'sel')); };
    const tap = (side, it, e) => { const el = e.currentTarget; if (el.classList.contains('gone')) return; if (side === 'b') A.play(it.id + '.a'); else A.sfx.tap(); const o = side === 'a' ? a : b; o?.el.classList.remove('sel'); el.classList.add('sel'); if (side === 'a') a = { it, el }; else b = { it, el }; if (a && b) { const x = a, y = b; a = b = null; if (x.it.id === y.it.id) { const n = ex.set.length - --left; A.sfx.good(n); [x.el, y.el].forEach(z => { z.classList.remove('sel'); z.classList.add('gone'); }); L.answer({ t: 'picPick', id: x.it.id }, { ok: !slips[x.it.id], ms: 3000, given: slips[x.it.id] }); r.n++; if (!slips[x.it.id]) r.ok++; r.km += 0.3; if (!left) { save(); wait(500).then(() => alive(r) && advance(r)); } } else { slips[x.it.id] = y.it.id; bad(x.el, y.el); } } };
    const c1 = shuffle(ex.set).map(i => h('button.pic', { style: 'height:min(9.6dvh,76px);font-size:min(6.4dvh,46px)', 'aria-label': i.en, onclick: e => tap('a', i, e) }, i.e)), c2 = shuffle(ex.set).map(i => h('button.opt', { style: 'height:min(9.6dvh,76px);min-height:0;padding:4px 10px', lang: 'fr', onclick: e => tap('b', i, e) }, i.fr));
    put(r, h('h2.ask', {}, 'Match the pairs'), h('.grow'), h('.grid', {}, c1.flatMap((x, i) => [x, c2[i]])), h('.grow'));
  },
  pair(r, ex) {
    const p = ex.pair, sp = speaker(r, `${p.id}${ex.side}.${ex.v}`, { slow: false }); const g = h('.grid', {}, ['a', 'b'].map(s => h('button.opt', { style: 'min-height:96px', lang: 'fr', onclick: async e => { if (r.locked) return; const ok = s === ex.side; mark(g, e.currentTarget, ok, ex.side === 'a' ? 0 : 1); grade(r, ok, { say: `${p.id}${ex.side}.a`, title: ok ? null : `It was "${p[ex.side]}"`, note: ok ? null : `Listen again: "${p[ex.side]}", not "${p[s]}".` }); if (!ok) { await wait(1900); if (alive(r) && r.ex === ex) A.play(`${p.id}${s}.a`); } } }, h('span.disp', { style: 'font-size:25px;display:block' }, p[s]), h('small', { style: 'font-weight:400;color:var(--soft)' }, p['e' + s]))));
    put(r, h('h2.ask', {}, 'Sound duel'), h('p.hint', {}, 'Which one do you hear?'), h('.grow'), sp, h('.grow'), g, h('.grow')); sp.go();
  },
  card(r, ex) { const c = ex.card; put(r, h('.grow'), h('.note-card', {}, h('h2', {}, c.t), h('p', {}, c.b), c.x.map(x => { const all = course.units.flatMap(u => u.P).find(p => p.fr === x), k = all ? all.id + '.a' : A.has('t:' + x.toLowerCase()) ? 't:' + x.toLowerCase() : null; return k ? h('button', { lang: 'fr', onclick: () => A.play(k) }, svg(I.spk, 22), x) : null; })), h('.grow')); footer(r, h('button.btn', { onclick: () => { if (r.locked) return; r.locked = true; S.cards[c.id] = Date.now(); save(); A.stop(); A.sfx.tap(); advance(r); } }, 'Makes sense')); },
  speak(r, ex) { const it = ex.it; put(r, h('p.hint', { style: 'margin:0' }, 'Say it out loud'), h('h2.ask', {}, cap(it.en)), h('.grow')); mouth(r, { fr: it.fr, key: it.id, host: r.body, done: ok => grade(r, ok, { quietFx: false, title: ok ? 'Bien dit !' : it.fr, note: ok ? null : it.en }), skip: () => { quiet = true; advanceInstead(r, ex); } }); },
  scene(r, ex) { scene(r, ex.scene, ex.mode, res => { const s = S.scenes[ex.scene.id] || (S.scenes[ex.scene.id] = { n: 0, t: 0 }); s.n++; s.t = Date.now(); s.ok = res; save(); if (alive(r)) advance(r); }); },
  sprint(r, ex) { sprint(r, ex); }
};
function advanceInstead(r, ex) { const e = { ...r.ride.make(ex.id, ex.it.k === 'w' ? 'picPick' : 'build'), stop: ex.stop }; r.body.replaceChildren(); footer(r); r.ex = e; r.t = performance.now(); r.locked = false; X[e.t](r, e); }
function mark(g, el, ok, right) { [...g.children].forEach((c, i) => { if (c === el) c.classList.add(ok ? 'right' : 'wrong'); else if (!ok && i === right) c.classList.add('right'); else c.classList.add('dim'); }); }
function choose(r, ex, g, el, o) { if (r.locked) return; const ok = o.id === ex.id; mark(g, el, ok, ex.opts.findIndex(x => x.id === ex.id)); grade(r, ok, { given: o.id, note: ok ? null : ex.it.k === 'w' ? `${ex.it.en}. You picked "${o.fr}", ${o.en}.` : ex.it.en }); }
function builder(r, ex, top) {
  const it = ex.it, slot = h('.slot', { 'aria-label': 'Your sentence' }), bank = h('.bank'), used = [], btn = h('button.btn', { disabled: true, onclick: () => { if (r.locked) return; const ans = used.map(u => u.w).join(' '), ok = sameSentence(ans, it.fr); [...slot.children].forEach(c => c.classList.add(ok ? 'right' : 'wrong')); grade(r, ok, { title: ok ? null : it.fr }); } }, 'Check'), need = tiles(it.fr).length;
  const redraw = () => { slot.replaceChildren(...used.map(u => h('button.tile', { lang: 'fr', onclick: () => { if (r.locked) return; used.splice(used.indexOf(u), 1); u.el.classList.remove('used'); A.sfx.tap(); redraw(); } }, u.w))); btn.disabled = used.length < Math.max(1, need - 1); };
  ex.tiles.forEach(w => { const el = h('button.tile', { lang: 'fr', onclick: () => { if (r.locked || el.classList.contains('used')) return; el.classList.add('used'); used.push({ w, el }); const k = 't:' + w.toLowerCase(); if (A.has(k)) A.play(k); else A.sfx.tap(); redraw(); } }, w); bank.append(el); });
  put(r, ...top, h('div', { style: 'height:12px' }), slot, h('.grow'), bank, h('.grow')); footer(r, btn);
}

// Speaking: live recognition where the phone allows it, otherwise record and compare.
function mouth(r, { fr, key, host, done, skip, mini, hide }) {
  const line = h('.fr' + (mini ? '.sm' : ''), { lang: 'fr' }, hide ? '\u00a0' : fr), said = h('.said', { 'aria-live': 'polite' }), mic = h('button.mic', { 'aria-label': 'Speak' }, svg(I.mic, 46)), help = h('p.hint', { style: 'text-align:center' }, 'Tap, then talk'), links = h('div', { style: 'display:flex;justify-content:center;flex-wrap:wrap' }); let tries = 0, live = null, over = false;
  const ex = r.ex, ok = () => alive(r) && r.ex === ex && !over && host.isConnected, end = v => { if (over) return; over = true; done(v); };
  const hear = h('button.link', { onclick: () => { r.help = r.help || !!hide; line.textContent = fr; A.play(key + (A.has(key + '.a') ? '.a' : '')); } }, hide ? 'Remind me' : 'Hear it'), no = h('button.link', { onclick: () => { live?.stop(); A.stop(); over = true; skip(); } }, "Can't talk now"); links.append(hear, no);
  host.append(line, h('.grow'), said, mic, help, links, h('.grow')); if (!hide) A.play(key + '.a');
  const nudge = t => { mic.classList.remove('on'); help.textContent = t; live = null; };
  mic.onclick = async () => {
    A.unlock(); if (live) { live.stop(); return; } mic.classList.add('on'); help.textContent = 'Listening… tap when you\'re done'; said.textContent = '';
    if (A.canHear()) {
      live = A.listen(3500 + A.dur(key + '.a') * 1800, (e, t) => { if (e === 'text' && ok()) said.textContent = t; }); const v = await live.done; if (!ok()) return;
      if (v.ok) { S.sp = 'recognition works'; const best = v.alts.map(a => scoreSpeech(fr, a)).sort((a, b) => b.score - a.score)[0]; tries++; line.textContent = fr; said.replaceChildren(...best.words.map(([w, y]) => h('span.' + (y ? 'y' : 'n'), {}, w + (w.endsWith("'") ? '' : ' ')))); const need = fr.split(' ').length <= 2 ? 0.5 : 0.65; if (best.score >= need) { mic.classList.remove('on'); help.textContent = ''; return end(true); } if (tries >= 3) { nudge(''); return end(false); } nudge(tries === 1 ? 'Close. Listen, then try once more' : 'One last try'); await wait(500); if (ok()) A.play(key + (A.has(key + '.s') ? '.s' : '.a')); return; }
      if (v.why === 'quiet' || v.why === 'stop') return nudge("I didn't catch that. Tap and try again"); if (v.why === 'denied') return blocked(); S.sp = 'recognition ' + v.why; if (v.why !== 'service' && A.canHear()) return nudge('The microphone hiccuped. Tap again');
    }
    let rec; try { rec = await A.record(2500 + A.dur(key + '.a') * 1700); } catch (e) { S.sp = 'mic ' + e.name; if (ok()) blocked(); return; } S.sp = (S.sp || '') || 'record and compare'; live = rec; help.textContent = "Recording… tap when you're done"; const b = await rec.done; if (!ok()) return; live = null; mic.classList.remove('on'); if (!b) return nudge("That didn't record. Tap and try again"); compare(b);
  };
  const blocked = () => { mic.style.display = 'none'; help.textContent = 'The microphone is off for this app. Say it out loud anyway, then be honest.'; judge(); };
  const judge = () => { line.textContent = fr; no.style.display = 'none'; footer(r, h('.two', {}, h('button.btn.plain', { onclick: () => { A.stop(); end(false); } }, 'Not yet'), h('button.btn', { onclick: () => { A.stop(); end(true); } }, 'Sounds close'))); };
  async function compare(b) { const m = await A.clipBuffer(key + '.a').catch(() => null); if (!ok()) return; const bars = (x, c) => h('.wave' + c, {}, A.shape(x).map(v => h('i', { style: `height:${Math.max(6, v * 100)}%` }))), again = async () => { if (m) await A.play(key + '.a'); await wait(200); if (ok()) await A.playBuffer(b); }; said.replaceChildren(h('button', { style: 'width:100%;text-align:left', 'aria-label': 'Hear both again', onclick: again }, m ? [h('span.wl', {}, 'The voice'), bars(m, '')] : null, h('span.wl', {}, 'You'), bars(b, '.me'))); mic.style.display = 'none'; help.textContent = 'Does your rhythm match? Tap the bars to hear both again.'; judge(); again(); }
}

// ---------- the scene: watch it, then play your part ----------
async function scene(r, sc, mode, done) {
  const ex = r.ex, on = () => alive(r) && r.ex === ex, chat = h('.chat'), head = h('div', { style: 'margin-bottom:12px' }, h('h2.ask', {}, sc.t), h('p.hint', {}, `${sc.place}. ${mode === 'watch' ? 'Just listen first.' : mode === 'role' ? 'Now you play your part.' : 'Your lines are hidden. You know them.'}`)); let speed = '.a';
  put(r, head, chat); let good = 0, all = 0; const bottom = () => { r.body.scrollTo({ top: r.body.scrollHeight, behavior: 'smooth' }); };
  const bubble = (l, en) => { const b = h('button.ln.' + l.w, { lang: 'fr', onclick: () => A.play(l.key + speed) }, l.fr, en && h('small', { lang: 'en' }, l.en)); return b; };
  const say = async (l, b) => { r.lastIn = performance.now(); b.classList.add('play'); await A.play(l.key + speed); b.classList.remove('play'); };
  if (mode === 'watch') { let skip = false; footer(r, h('button.btn.plain', { onclick: e => { speed = speed === '.a' ? '.s' : '.a'; e.target.textContent = speed === '.a' ? 'Slow it down' : 'Normal speed'; } }, 'Slow it down')); for (const l of sc.lines) { const b = bubble(l, true); chat.append(b); bottom(); await say(l, b); if (!on()) return; await wait(A.now() ? 350 : 700); if (!on() || skip) return; } }
  else for (const l of sc.lines) {
    if (l.w === 'A') { const b = bubble(l, mode === 'role'); chat.append(b); footer(r); bottom(); await say(l, b); if (!on()) return; await wait(200); continue; }
    all++; const cue = h('.ln.B.cue', {}, h('small', { style: 'color:inherit' }, 'Your line'), l.en); chat.append(cue); bottom();
    const ok = await new Promise(res => {
      if (speakable()) { const host = h('div', { style: 'display:flex;flex-direction:column;gap:6px;padding-top:4px' }); r.body.append(host); mouth(r, { fr: l.fr, key: l.key, host, mini: true, hide: mode === 'cold', done: v => { footer(r); v ? A.sfx.good(++r.run) : 0; setTimeout(() => { host.remove(); res(v); }, 550); }, skip: () => { quiet = true; host.remove(); pickLine(); } }); setTimeout(bottom, 60); } else pickLine();
      function pickLine() { const near = shuffle(sc.lines.filter(x => x !== l && x.w === 'B')).slice(0, 2), g = h('.opts', { style: 'padding-top:6px' }, shuffle([l, ...near]).map(o => h('button.opt', { lang: 'fr', onclick: async e => { if (g.dataset.d) return; if (o === l) { g.dataset.d = 1; e.currentTarget.classList.add('right'); A.sfx.good(++r.run); await A.play(l.key + '.a'); g.remove(); res(!g.dataset.m); } else { g.dataset.m = 1; r.run = 0; A.sfx.bad(); e.currentTarget.classList.add('wrong'); e.currentTarget.disabled = true; } } }, o.fr))); r.body.append(g); setTimeout(bottom, 60); }
    }); if (!on()) return; r.t = performance.now(); r.n++; if (ok) { good++; r.ok++; r.km += 0.6; } L.answer({ t: speakable() ? 'line' : 'meaning', id: l.key }, { ok, ms: 3000 }); save(); const b = bubble(l, false); cue.replaceWith(b); bottom();
  }
  if (!on()) return; await wait(300); if (!on()) return;
  if (mode === 'watch') { footer(r, h('button.btn', { onclick: () => ask(0) }, 'I followed that')); } else { A.sfx.win(); footer(r, h('button.btn', { onclick: () => done(good / Math.max(1, all)) }, good === all ? 'Perfect. Keep going' : 'Keep going')); }
  function ask(i) { if (!on()) return; const q = sc.q[i]; if (!q) return done(1); const o = shuffle(q.a), g = h('.opts', {}, o.map(t => h('button.opt', { onclick: async e => { if (g.dataset.d) return; g.dataset.d = 1; const ok = t === q.a[0]; mark(g, e.currentTarget, ok, o.indexOf(q.a[0])); ok ? A.sfx.good(++r.run) : (r.run = 0, A.sfx.bad()); r.n++; if (ok) r.ok++; L.answer({ t: 'meaning', id: sc.id }, { ok, ms: 4000 }); save(); await wait(ok ? 700 : 1900); ask(i + 1); } }, t))); r.body.replaceChildren(h('h2.ask', {}, q.q), h('.grow'), g, h('.grow')); footer(r, h('button.btn.plain', { onclick: async () => { for (const l of sc.lines) { if (!on() || !g.isConnected) return; await A.play(l.key + '.a'); } } }, 'Hear it again')); }
}
function playScene(u) { au.pause(); const body = h('section.stage'), foot = h('.foot'), cv = h('canvas'), r = R = { body, foot, ex: { t: 'scene' }, run: 0, n: 0, ok: 0, km: 0, over: false, lastIn: 0, ride: { result() { } } }; quiet = false; const i = course.units.indexOf(u); mount(h('.ride', {}, h('.view', {}, cv, h('.over', {}, h('button.ic', { 'aria-label': 'Close', onclick: () => { r.over = true; R = null; A.stop(); A.train(false); line(); } }, svg(I.x, 24)))), body, foot)); setView(new View(cv, { theme: UNIT_THEME[i], seed: i + 7, time: 0.6, mark: UNIT_MARK[i] })); view.goal = 1; A.train(true); const n = S.scenes[u.scene.id]?.n || 0; scene(r, u.scene, n ? 'cold' : 'watch', () => { r.over = true; R = null; A.train(false); line(); }); }

// ---------- final sprint: 60 seconds, match or no match ----------
function sprint(r, ex) {
  let i = 0, sc = 0, t0 = 0, live = false, over = false; const best = Math.max(0, ...Object.values(S.days).map(d => d.spr || 0)), clock = h('i'), pts = h('span', {}, '0'), spot = h('div', { style: 'display:flex;justify-content:center;flex:none' }), on = () => alive(r) && r.ex === ex && !over;
  put(r, h('.clock', {}, clock), h('.score', {}, pts, h('span', { style: 'color:var(--soft)' }, best ? `Your best: ${best}` : 'Set a record')), h('.grow'), spot, h('.grow'));
  const start = () => { live = true; t0 = performance.now(); footer(r, h('.two', { style: 'grid-template-columns:1fr 1fr' }, h('button.btn.no', { onclick: () => ans(false) }, 'Non'), h('button.btn.go', { onclick: () => ans(true) }, 'Oui'))); next(); const tick = setInterval(() => { if (!on()) return clearInterval(tick); const k = 1 - (performance.now() - t0) / 1000 / ex.secs; clock.style.width = Math.max(0, k * 100) + '%'; if (k <= 0) { clearInterval(tick); finish(); } }, 100); };
  spot.append(h('.fl', { style: 'padding:22px;text-align:center' }, h('.fr', {}, 'Final sprint'), h('p', {}, `Does the word match the picture? Swipe right for oui, left for non. ${ex.secs} seconds.`))); footer(r, h('button.btn', { onclick: start }, 'Go')); let c, el, ct;
  function next() { c = ex.cards[i++ % ex.cards.length]; ct = performance.now(); el = h('.fl.in', {}, h('.e', { role: 'img', 'aria-label': c.show.en }, c.show.e), h('.fr.sm', { lang: 'fr' }, c.it.fr)); spot.replaceChildren(el); A.play(c.id + '.a'); let x0 = null, dx = 0; el.onpointerdown = e => { x0 = e.clientX; el.setPointerCapture(e.pointerId); }; el.onpointermove = e => { if (x0 == null) return; dx = e.clientX - x0; el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; el.style.background = dx > 40 ? 'var(--go-bg)' : dx < -40 ? 'var(--stop-bg)' : '#fff'; }; el.onpointerup = el.onpointercancel = () => { if (x0 == null) return; x0 = null; if (Math.abs(dx) > 70) ans(dx > 0); else { el.style.transform = ''; el.style.background = '#fff'; } dx = 0; }; }
  async function ans(yes) { if (!live || !on()) return; live = false; const ok = yes === (c.show.id === c.it.id); r.n++; if (ok) { r.ok++; r.run++; sc += r.run >= 5 ? 2 : 1; A.sfx.good(r.run); } else { r.run = 0; A.sfx.bad(); } r.best = Math.max(r.best, r.run); r.km += ok ? 0.25 : 0; pts.textContent = sc; r.combo.textContent = r.run >= 5 ? 'Double points' : `${r.run} in a row`; r.combo.classList.toggle('on', r.run >= 3); if (view) view.goal = 1.6 + Math.min(r.run, 15) * 0.25; r.ride.result({ t: 'flash', id: c.id, it: c.it }, { ok, ms: performance.now() - ct, given: ok ? null : c.show.id }); el.classList.add(ok ? 'right' : 'wrong'); el.style.transition = 'transform .16s'; if (ok) el.style.transform = `translateX(${yes ? 90 : -90}vw) rotate(${yes ? 18 : -18}deg)`; else el.replaceChildren(h('.e', {}, c.it.e), h('.fr.sm', { lang: 'fr' }, c.it.fr), h('p.en', {}, c.it.en)); await wait(ok ? 150 : 1100); if (on()) { live = true; next(); } }
  function finish() { over = true; live = false; const d = L.day(), rec = sc > best && best > 0; d.spr = Math.max(d.spr || 0, sc); r.sprint = sc; save(); A.sfx.win(); spot.replaceChildren(h('.fl', {}, h('.disp', { style: 'font-size:72px' }, String(sc)), h('p', {}, rec ? 'New record!' : 'points'))); footer(r, h('button.btn', { onclick: () => { over = false; advance(r); } }, 'Pull into the station')); }
}

// ---------- arrival ----------
async function arrive(r) {
  const before = L.current(), res = L.commit(), extra = (S.days[dayKey()]?.rides || 0) > 0; shut(r); const d = L.day(); d.rides++; d.km += r.km; S.km += r.km; S.rides++; const had = S.streak.last === dayKey(), n = L.punch(), neu = Object.keys(S.items).length - r.neu0;
  let card = null; const left = POSTCARDS.filter(p => !S.post.includes(p.id)); S.dry++; if (left.length && (S.rides === 1 || S.dry >= 3 || !extra && Math.random() < 0.4)) { card = left[S.rides === 1 ? 0 : Math.floor(Math.random() * left.length)]; S.post.push(card.id); S.dry = 0; } save(true);
  const cv = h('canvas'), pct = r.n ? Math.round(r.ok / r.n * 100) : 0, u = course.units[before], row = h('.punchrow', { 'aria-label': `${n} day streak` }), inWeek = (n - 1) % 7; for (let i = 0; i < 7; i++) row.append(h('i' + (i < inWeek || i === inWeek && had ? '.hit' : i === inWeek ? '.hit.new' : '')));
  const hard = res.weak.slice(0, 3).map(id => course.item[id]?.fr).filter(Boolean);
  mount(h('.end', {}, h('.view', {}, cv), h('.wrap', {}, h('.shade', {}, h('.ticket', { style: '--cut:66%' }, h('h1', {}, n === 1 && !had ? 'First punch!' : had ? 'Bonus ride done' : `${n} days in a row`), h('p.sub', {}, `${u.name}, ${u.title.toLowerCase()}`), h('.stats', {}, h('div', {}, h('b', {}, pct + '%'), 'right'), h('div', {}, h('b', {}, String(neu)), 'new in French'), h('div', {}, h('b', {}, String(r.best)), 'best run')), row)), h('.panel', {}, h('h2', {}, 'Your conductor says'), h('p', {}, hard.length ? `${hard.map(x => `"${x.replace(/ ?[!?.]$/, '')}"`).join(', ')} gave you trouble, so you'll see ${hard.length > 1 ? 'them' : 'it'} again tomorrow. ${tip()}` : `Clean ride. ${tip()}`)), h('button.btn', { onclick: () => card ? reveal(card) : home() }, card ? 'Something fell out of your ticket…' : 'Done for today'), h('button.link', { onclick: () => startRide(600) }, 'Ride again'))));
  setView(new View(cv, { theme: UNIT_THEME[before], seed: before + 7, time: 0.94, mark: UNIT_MARK[before] })); view.goal = 0;
  if (!had) { await wait(120); const t = row.children[inWeek], b = t?.getBoundingClientRect(), p = $.getBoundingClientRect(); if (b) { const j = h('.jaw', { style: `left:${b.left - p.left - 15}px;top:${b.top - p.top + 40}px` }); $.querySelector('.end')?.append(j); setTimeout(() => { A.sfx.punch(); burst(b.left + 16, b.top + 16); }, 690); setTimeout(() => A.sfx.win(), 1050); setTimeout(() => j.remove(), 1100); } } else A.sfx.win();
}
const tip = () => { const w = L.weakSkill(); return w === 'ear' ? 'Your ear is the part to feed. Ten minutes of Radio today would help a lot.' : w === 'speak' ? 'Speaking lags a little. Say every phrase out loud, even in a whisper.' : w === 'build' ? 'Sentence order is the thing to watch.' : 'An episode of Radio on the way home will lock today in.'; };
function burst(x, y) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const c = ['#FFC928', '#fff', '#D93A68', '#1F64D6', '#8CC8F2']; for (let i = 0; i < 34; i++) { const d = h('.dotc', { style: `background:${c[i % 5]}` }), a = Math.random() * 6.3, v = 70 + Math.random() * 190; document.body.append(d); d.animate([{ transform: `translate(${x}px,${y}px)`, opacity: 1 }, { transform: `translate(${x + Math.cos(a) * v}px,${y + Math.sin(a) * v - 60}px)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${x + Math.cos(a) * v * 1.2}px,${y + 520}px)`, opacity: 0 }], { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => d.remove(); } }
function reveal(p) { A.sfx.card(); mount(h('.end', {}, h('.wrap', { style: 'padding-top:calc(var(--st) + 60px)' }, h('h1', { style: 'color:#fff;margin-bottom:18px' }, 'A postcard from down the line'), postcard(p), h('button.btn', { onclick: home }, 'Keep it')))); }

// ---------- boot ----------
async function boot() {
  await load(); L = new Learner(course, S); if (Object.keys(S.pending).length) { L.commit(); save(); } sync();
  document.addEventListener('pointerdown', () => A.unlock(), { capture: true, passive: true }); document.addEventListener('visibilitychange', () => { if (document.hidden) save(true); else { if (R) R.lastIn = performance.now(); A.unlock(); if (tab === 'home' && !R && $.querySelector('.home')) home(); } }); addEventListener('pagehide', () => save(true));
  try { await A.init(); } catch { $.replaceChildren(h('.hello', {}, h('.box', {}, h('h1', {}, "Couldn't load the voices"), h('p', {}, 'Check your connection, then try again.'), h('button.btn', { onclick: () => location.reload() }, 'Try again')))); return; }
  fetch('audio/radio/index.json').then(r => r.json()).then(j => { epMeta = j; }).catch(() => { });
  if ('serviceWorker' in navigator && !Q.has('nosw')) { try { await navigator.serviceWorker.register('sw.js'); navigator.serviceWorker.ready.then(w => setTimeout(() => w.active?.postMessage({ cache: A.packNames().map(p => p) }), 4000)); } catch { } }
  S.rides || Object.keys(S.items).length ? home() : hello(); if (Q.has('debug')) window.V = { get S() { return S; }, get L() { return L; }, get R() { return R; }, home, startRide, arrive, course, X, A, reveal, POSTCARDS, hello, advance };
}
boot();
