// Learning engine: memory model, learner profile and the ten-minute ride planner.
// No DOM in here, so it can be tested in Node.
import { fsrs, createEmptyCard, Rating } from './vendor/ts-fsrs.mjs';

const F = fsrs({ request_retention: 0.9, maximum_interval: 365, enable_fuzz: true, enable_short_term: false });
const DAY = 864e5;
export const GOAL_DATE = '2029-06-26';
export const LEVELS = [[100, 'A1', 'Greet, order, introduce yourself'], [200, 'A2', 'Handle simple everyday exchanges'], [375, 'B1', 'Hold a casual conversation'], [600, 'B2', 'Work in French, phone calls included']];
export const SKILLS = { ear: 'Listening', eye: 'Reading', build: 'Building sentences', speak: 'Speaking' };
export const TAGS = { politeness: 'Polite phrases', articles: 'Un, une, le, la', gender: 'Masculine and feminine', some: 'Du, de la, des', numbers: 'Numbers', être: 'Être (to be)', avoir: 'Avoir (to have)', aller: 'Aller (to go)', verbs: 'Everyday verbs', negation: 'Negatives (ne, pas)', questions: 'Asking questions', mine: 'Mon, ma, mes', places: 'Places and directions', time: 'Time and dates', weather: 'Weather', future: 'Talking about the future', past: 'Talking about the past', phone: 'Phone calls', words: 'Single words', sounds: 'Tricky sounds' };
export const TYPE_SKILL = { listenPick: ['ear'], picPick: ['eye'], flash: ['ear'], match: ['eye'], build: ['build'], dictate: ['ear'], cloze: ['eye'], meaning: ['ear'], speak: ['speak'], pair: ['ear'], line: ['speak'] };

export const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const dayDiff = (a, b) => Math.round((Date.parse(b + 'T12:00') - Date.parse(a + 'T12:00')) / DAY);
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function freshState(now = Date.now()) {
  return { v: 1, created: now, items: {}, tags: {}, skills: {}, days: {}, streak: { n: 0, best: 0, last: '', spare: 1 }, cards: {}, scenes: {}, ears: {}, rt: {}, post: [], dry: 0, rides: 0, km: 0, log: [], pending: {}, other: 0, set: { mic: true, fx: true, amb: true, hap: true } };
}
const bump = (o, k, ok) => { const s = o[k] || (o[k] = { p: 0.5, n: 0 }); s.n++; s.p += ((ok ? 1 : 0) - s.p) * Math.max(0.12, 1 / (s.n + 1)); };

export class Course {
  constructor(units, ears) {
    this.units = units; this.ears = ears; this.item = {}; this.order = [];
    units.forEach((u, ui) => {
      const W = u.words.map(w => ({ ...w, u: ui })), P = u.phrases.map(p => ({ ...p, u: ui }));
      [...W, ...P].forEach(i => { this.item[i.id] = i; });
      u.W = W; u.P = P;
      u.scene.lines.forEach((l, i) => { l.key = u.scene.id + i; });
    });
  }
}

export class Learner {
  constructor(course, state) { this.c = course; this.s = state; }
  day(now) { const k = dayKey(now); return this.s.days[k] || (this.s.days[k] = { sec: 0, lis: 0, n: 0, ok: 0, km: 0, neu: 0, rides: 0, spr: 0 }); }
  known(id) { return !!this.s.items[id]; }
  card(id) { const c = this.s.items[id]?.c; return c ? { ...c, due: new Date(c.due), last_review: c.last_review ? new Date(c.last_review) : undefined } : null; }
  recall(id, now) { const c = this.card(id); return c && c.last_review ? F.get_retrievability(c, new Date(now), false) : 0; }
  due(now) { return Object.keys(this.s.items).filter(id => this.c.item[id] && this.s.items[id].c.due <= now + DAY / 3).sort((a, b) => this.recall(a, now) - this.recall(b, now)); }

  // Record one answer. The memory schedule is only updated once per item per ride (see commit).
  answer(ex, r, now = Date.now()) {
    const s = this.s, d = this.day(now), sk = TYPE_SKILL[ex.t] || [];
    d.n++; if (r.ok) d.ok++;
    sk.forEach(k => bump(s.skills, k, r.ok));
    const rt = s.rt[ex.t] || (s.rt[ex.t] = r.ms); const slow = r.ms > rt * 1.9; if (r.ok) s.rt[ex.t] = Math.round(rt + (clamp(r.ms, 400, 30000) - rt) * 0.15);
    if (ex.t === 'pair') { bump(s.ears, ex.pair.id, r.ok); bump(s.tags, 'sounds', r.ok); }
    const it = this.c.item[ex.id];
    if (it) {
      (it.k === 'w' ? ['words'] : it.tags).forEach(t => bump(s.tags, t, r.ok));
      const m = s.items[it.id]; 
      if (m) {
        m.n = (m.n || 0) + 1; if (r.ok) m.ok = (m.ok || 0) + 1;
        sk.forEach(k => bump(m.sk || (m.sk = {}), k, r.ok));
        if (!r.ok && r.given && r.given !== it.id) { m.cf = m.cf || {}; m.cf[r.given] = (m.cf[r.given] || 0) + 1; }
      }
      const q = s.pending[it.id] || (s.pending[it.id] = { a: [] });
      q.a.push(!r.ok ? 0 : r.help || slow ? 1 : r.ms < rt * 0.75 ? 3 : 2);
    }
    s.log.push([Math.round(now / 1000), ex.t, ex.id || ex.pair?.id || '', r.ok ? 1 : 0, Math.round(r.ms / 100) / 10]);
    if (s.log.length > 2500) s.log.splice(0, 500);
  }
  meet(id, easy, now = Date.now()) {
    if (!this.s.items[id]) { this.s.items[id] = { c: ser(createEmptyCard(new Date(now))), t: now }; this.day(now).neu++; }
    if (easy) this.s.pending[id] = { a: [3], easy: true };
  }
  // Turn this ride's answers into one review per item.
  commit(now = Date.now()) {
    const strong = [], weak = [];
    for (const [id, q] of Object.entries(this.s.pending)) {
      const m = this.s.items[id]; if (!m || !q.a.length) continue;
      const isNew = !m.c.last_review, miss = q.a.filter(x => x === 0).length;
      let g = isNew ? (miss === 0 ? (q.easy || q.a.every(x => x === 3) ? Rating.Easy : Rating.Good) : miss < q.a.length / 2 ? Rating.Hard : Rating.Again)
        : q.a[0] === 0 ? Rating.Again : q.a[0] === 1 || miss ? Rating.Hard : q.a[0] === 3 && q.a.length > 1 ? Rating.Easy : Rating.Good;
      if (!isNew && dayKey(m.c.last_review) === dayKey(now) && g >= Rating.Good) continue; // same-day repeats don't inflate the interval
      m.c = ser(F.next(this.card(id), new Date(now), g).card);
      (g >= Rating.Good ? strong : weak).push(id);
    }
    this.s.pending = {}; return { strong, weak };
  }

  // --- where am I on the line -------------------------------------------------
  unitProgress(u) { const all = [...u.W, ...u.P]; const met = all.filter(i => this.known(i.id)).length; const st = all.reduce((a, i) => a + Math.min(1, (this.s.items[i.id]?.c.stability || 0) / 21), 0); return { met: met / all.length, solid: st / all.length, n: all.length, k: met }; }
  current() { const i = this.c.units.findIndex(u => this.unitProgress(u).met < 1); return i < 0 ? this.c.units.length - 1 : i; }
  nextNew(kind, n, skip = new Set()) { const out = []; if (n < 1) return out; const ph = this.c.units.findIndex(u => u.P.some(i => !this.known(i.id))), cap = ph < 0 ? 99 : ph; for (const [k, u] of this.c.units.entries()) { if (k > cap) break; for (const i of kind === 'w' ? u.W : u.P) { if (!this.known(i.id) && !skip.has(i.id)) { out.push(i); if (out.length >= n) return out; } } if (out.length && kind === 'p') break; } return out; }

  accuracy(days = 3, now = Date.now()) { let n = 0, ok = 0; for (let i = 0; i < days; i++) { const d = this.s.days[dayKey(now - i * DAY)]; if (d) { n += d.n; ok += d.ok; } } return n < 15 ? null : ok / n; }
  // How much new French today? Aim for roughly 85% right: hard enough to stick, easy enough to be fun.
  load(now = Date.now(), express = false) {
    const acc = this.accuracy(3, now), due = this.due(now).length, today = this.s.days[dayKey(now)]?.rides || 0;
    let w = 4, p = 4, why = 'a steady mix';
    if (acc != null) { if (acc > 0.92) { w = 5; p = 5; why = `you got ${Math.round(acc * 100)}% right lately, so there's more that's new`; } else if (acc < 0.8) { w = 2; p = 2; why = `you got ${Math.round(acc * 100)}% right lately, so today is mostly repair`; } }
    if (due > 45) { w = 1; p = 1; why = `${due} items are fading, so today protects them first`; }
    if (today === 1 || today === 2) { w = 3; p = 2; why = 'an extra ride, with a lighter load'; } if (today >= 3) { w = 0; p = 0; why = 'review only: sleep does the rest'; }
    const got = this.nextNew('w', w).length; if (got < w && p) { p = Math.min(p + w - got, 6); w = got; }
    if (express) { w = Math.min(w, 2); p = Math.min(p, 1); }
    return { w, p, due, why };
  }

  weakSkill() { const e = Object.keys(SKILLS).map(k => [k, this.s.skills[k]]).filter(([, v]) => v && v.n >= 6).sort((a, b) => a[1].p - b[1].p); return e[0]?.[0] || null; }
  tagRank() { return Object.entries(this.s.tags).filter(([, v]) => v.n >= 5).sort((a, b) => a[1].p - b[1].p); }
  slippery(n = 6) { return Object.entries(this.s.items).filter(([id, m]) => this.c.item[id] && m.n >= 2).map(([id, m]) => [id, 1 - (m.ok || 0) / m.n + (m.c.lapses || 0) * 0.15]).filter(x => x[1] > 0.2).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]); }
  mixups(n = 3) { const o = []; for (const [id, m] of Object.entries(this.s.items)) for (const [g, c] of Object.entries(m.cf || {})) if (this.c.item[id] && this.c.item[g] && c >= 2) o.push([id, g, c]); return o.sort((a, b) => b[2] - a[2]).slice(0, n); }

  // --- streak -----------------------------------------------------------------
  streakView(now = Date.now()) { const st = this.s.streak, k = dayKey(now); if (!st.last) return { n: 0, today: false, spare: st.spare }; const gap = dayDiff(st.last, k); return { n: gap <= 1 + st.spare ? st.n : 0, today: gap === 0, spare: Math.max(0, st.spare - Math.max(0, gap - 1)) }; }
  punch(now = Date.now()) {
    const st = this.s.streak, k = dayKey(now); if (st.last === k) return st.n;
    const gap = st.last ? dayDiff(st.last, k) : 1, missed = gap - 1;
    if (missed > 0 && missed <= st.spare) { st.spare -= missed; st.n += 1; st.saved = k; } else st.n = missed > 0 ? 1 : st.n + 1;
    st.last = k; st.best = Math.max(st.best, st.n); if (st.n % 7 === 0) st.spare = Math.min(3, st.spare + 1);
    return st.n;
  }
  hours() { let s = 0, l = 0; for (const d of Object.values(this.s.days)) { s += d.sec; l += d.lis; } return { ride: s / 3600, listen: l / 3600, other: this.s.other / 60, total: (s + l) / 3600 + this.s.other / 60 }; }
  forecast(now = Date.now()) {
    const left = Math.max(0, dayDiff(dayKey(now), GOAL_DATE)), span = clamp(dayDiff(dayKey(this.s.created), dayKey(now)) + 1, 1, 14); let sec = 0;
    for (let i = 0; i < span; i++) { const d = this.s.days[dayKey(now - i * DAY)]; if (d) sec += d.sec + d.lis + (d.oth || 0); }
    const h = this.hours().total, min = sec / 60 / span, end = h + min * left / 60;
    return { left, min, end, need: Math.max(0, (600 - h) * 60 / Math.max(1, left)) };
  }
}
function ser(c) { return { ...c, due: +new Date(c.due), last_review: c.last_review ? +new Date(c.last_review) : undefined }; }

// ---------------------------------------------------------------------------------
export const STOPS = [['warm', 'Warm-up', 0.2], ['window', 'Window seat', 0.25], ['build', 'Dining car', 0.25], ['scene', 'The scene', 0.2], ['sprint', 'Final sprint', 0.1]];

export class Ride {
  constructor(learner, { now = Date.now(), len = 600, mic = true, rng = Math.random } = {}) {
    Object.assign(this, { L: learner, c: learner.c, len, mic, rng, now0: now });
    this.load = learner.load(now, len < 400); this.hist = []; this.q = []; this.met = []; this.metP = []; this.miss = new Map(); this.stop = -1; this.last = []; this.uses = {};
    this.due = learner.due(now).slice(0, len < 400 ? 10 : 26);
    this.scale = STOPS.map(s => s[2]); if (!this.due.length) { this.scale = [0, 0.32, 0.36, 0.22, 0.1]; }
    let a = 0; this.ends = this.scale.map(x => (a += x) * len);
  }
  pick(a) { return a[Math.floor(this.rng() * a.length)]; }
  // Next exercise, given seconds elapsed. null = arrived.
  next(sec) {
    while (this.stop < 0 || sec >= this.ends[this.stop] && !(this.sticky && this.q.length) || !this.q.length && !this.fill(sec)) {
      if (this.stop >= STOPS.length - 1) return null;
      this.stop++; this.q = []; this.sticky = false; this.filled = 0;
      if (this.scale[this.stop] === 0) continue;
      this['p_' + STOPS[this.stop][0]]();
    }
    const ex = this.q.shift(); ex.stop = this.stop; if (ex.id) { this.last = [ex.t, ...this.last].slice(0, 3); this.uses[ex.id] = (this.uses[ex.id] || 0) + 1; } return ex;
  }
  // Ran out before the time was up: practise whatever is weakest.
  fill() {
    const k = STOPS[this.stop][0]; if (k === 'sprint') return false;
    const pool = [...new Set([...this.miss.keys(), ...this.met, ...this.metP, ...this.L.slippery(12), ...Object.keys(this.L.s.items)])].filter(id => this.c.item[id] && (k !== 'window' || this.c.item[id].k === 'w') && (this.uses[id] || 0) < 6);
    // Cruising? Then bring in something new instead of drilling the same few words.
    if (k === 'window' && this.load.w && this.met.length && (this.extra || 0) < 4 && this.miss.size <= 1 && this.met.reduce((a, id) => a + (this.uses[id] || 0), 0) / this.met.length >= 3.4 && this.bonus()) { this.extra = (this.extra || 0) + 1; return true; }
    if (!pool.length) return false;
    const recent = this.hist.slice(-3), p = pool.filter(id => !recent.includes(id)); if (!p.length) return false;
    const scored = p.map(id => [id, this.need(id) - (this.uses[id] || 0) * 0.25 + this.rng() * 0.25]).sort((a, b) => b[1] - a[1]);
    this.q.push(this.make(scored[0][0])); return true;
  }
  bonus() { const w = this.L.nextNew('w', 1, new Set(this.q.filter(x => x.t === 'meet').map(x => x.id)))[0]; if (!w) return false; this.q.unshift({ t: 'meet', id: w.id, it: w }, { lazy: w.id, t: 'listenPick' }); this.q.splice(Math.min(this.q.length, 4), 0, { lazy: w.id, t: 'picPick' }); return true; }
  need(id) { const m = this.L.s.items[id] || {}, it = this.c.item[id]; const acc = m.n ? (m.ok || 0) / m.n : 0.5; const tag = it.k === 'p' ? Math.min(...it.tags.map(t => this.L.s.tags[t]?.p ?? 0.6)) : 0.7; return (1 - acc) + (1 - tag) * 0.6 + (this.miss.get(id) || 0) * 0.5; }

  // Choose the exercise that trains this item's weakest skill, with some variety.
  type(it) {
    const m = this.L.s.items[it.id] || {}, st = m.c?.stability || 0, pool = it.k === 'w' ? { listenPick: 1, picPick: 1 } : { build: 1.1, cloze: 0.9, meaning: 0.7, dictate: st > 2 ? 0.9 : 0.4 };
    if (this.mic) pool.speak = it.k === 'w' ? 0.35 : 0.7 + Math.min(0.5, st / 30);
    let best = null, bs = -1;
    for (const [t, w] of Object.entries(pool)) { const sk = TYPE_SKILL[t][0], own = m.sk?.[sk]?.p ?? 0.5, all = this.L.s.skills[sk]?.p ?? 0.6; let sc = w * (1.6 - own * 0.6 - all * 0.6) * (0.6 + this.rng() * 0.8); if (this.last[0] === t) sc *= 0.35; if (this.last[1] === t) sc *= 0.7; if (sc > bs) { bs = sc; best = t; } }
    return best;
  }
  make(id, t) {
    const it = this.c.item[id]; t = t || this.type(it); const ex = { t, id, it };
    if (t === 'listenPick' || t === 'picPick') ex.opts = shuffle([it, ...this.others(it, 3)], this.rng);
    if (t === 'meaning') ex.opts = shuffle([it, ...this.others(it, 2)], this.rng);
    if (t === 'cloze') ex.opts = shuffle([it.cl, ...it.op], this.rng);
    if (t === 'build' || t === 'dictate') { const tk = tiles(it.fr), have = new Set(tk.map(x => x.toLowerCase())); const extra = shuffle([...new Set(this.c.units[it.u].P.flatMap(p => tiles(p.fr)))].filter(x => !have.has(x.toLowerCase()) && x.length > 1 && !NAMES.has(x)), this.rng).slice(0, tk.length > 5 ? 2 : 3); ex.tiles = shuffle([...tk, ...extra], this.rng); }
    return ex;
  }
  others(it, n) {
    const L = this.L, cf = Object.keys(L.s.items[it.id]?.cf || {}).map(i => this.c.item[i]).filter(x => x && x.k === it.k);
    const same = x => x.k === it.k && x.id !== it.id && x.en !== it.en && x.e !== it.e, u = this.c.units, near = [];
    for (const d of [0, -1, 1]) if (u[it.u + d]) near.push(...shuffle(it.k === 'w' ? u[it.u + d].W : u[it.u + d].P, this.rng));
    const known = near.filter(x => L.known(x.id)), kin = it.k === 'w' ? known.filter(x => !!x.g === !!it.g) : known;
    const o = []; for (const x of [...cf.slice(0, 1), ...kin, ...known, ...near]) { if (it.k === 'p' ? x.id !== it.id && x.k === 'p' && x.en !== it.en : same(x)) if (!o.includes(x)) o.push(x); if (o.length >= n) break; } return o;
  }
  p_warm() { this.q = this.due.map(id => this.make(id)); }
  p_window() {
    const W = this.L.nextNew('w', this.load.w), q = this.q, seen = [];
    W.forEach((w, i) => { q.push({ t: 'meet', id: w.id, it: w }); seen.push(w); if (i > 0) q.push({ lazy: seen[i - 1].id, t: 'listenPick' }); if (i > 1) q.push({ lazy: seen[i - 2].id, t: 'picPick' }); });
    if (W.length) { q.push({ lazy: W[W.length - 1].id, t: 'listenPick' }); if (W.length >= 4) q.push({ t: 'match', set: W.slice(0, 5) }); }
    const E = this.earPairs(this.len < 400 ? 1 : 3); if (E.length) { if (!this.L.s.cards.ear) q.push({ t: 'card', card: { id: 'ear', t: 'Train your ear first', b: "French has sounds English doesn't, like the tight \"u\" in \"tu\". If you can't hear the difference, you can't say it. Three quick duels per ride, and your ear will sharpen on its own.", x: [] } }); E.forEach(p => q.push({ t: 'pair', pair: p, side: this.rng() < 0.5 ? 'a' : 'b', v: this.rng() < 0.5 ? 'a' : 'b' })); }
    this.q = q.map(x => x); 
  }
  earPairs(n) { const s = this.L.s.ears; return this.c.ears.map((p, i) => [p, (s[p.id] ? s[p.id].p * 2 + s[p.id].n * 0.12 : 0.9 + i * 0.02) + this.rng() * 0.25]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]); }
  p_build() {
    const u = this.c.units[this.L.current()], card = u.cards.find(c => !this.L.s.cards[c.id]); const q = this.q;
    if (card) q.push({ t: 'card', card });
    const P = this.L.nextNew('p', this.load.p);
    P.forEach((p, i) => { q.push({ t: 'meet', id: p.id, it: p }); q.push({ lazy: p.id, t: 'build' }); if (i) q.push({ lazy: P[i - 1].id, t: this.pick(['cloze', 'meaning']) }); });
    P.forEach(p => q.push({ lazy: p.id, t: this.mic && this.rng() < 0.7 ? 'speak' : 'dictate' }));
  }
  p_scene() {
    this.sticky = true; const S = this.L.s.scenes, max = this.L.current(); let best = null, bs = -9;
    this.c.units.slice(0, max + 1).forEach((u, i) => { const r = S[u.scene.id]; const age = r ? (this.now0 - r.t) / DAY : 99; const sc = r ? Math.min(age, 14) * 0.3 / (1 + r.n * 0.5) - (max - i) * 0.05 : 3 + i * 0.1; if (sc > bs) { bs = sc; best = u; } });
    const n = S[best.scene.id]?.n || 0;
    this.q.push({ t: 'scene', scene: best.scene, u: best, mode: n === 0 ? 'watch' : n < 3 ? 'role' : 'cold' });
    if (n === 0 && this.len >= 400) this.q.push({ t: 'scene', scene: best.scene, u: best, mode: 'role' });
  }
  p_sprint() {
    this.sticky = true;
    const ids = [...new Set([...this.miss.keys(), ...this.met, ...this.L.slippery(10), ...shuffle(Object.keys(this.L.s.items), this.rng)])].filter(id => this.c.item[id]?.k === 'w').slice(0, 24);
    if (ids.length < 3) return; const cards = [];
    for (let i = 0; i < 60; i++) { const id = ids[Math.floor(Math.pow(this.rng(), 1.5) * ids.length)], it = this.c.item[id]; if (cards.length && cards[cards.length - 1].id === id) continue; const yes = this.rng() < 0.5; const o = this.others(it, 3).filter(x => this.L.known(x.id)); cards.push({ t: 'flash', id, it, show: yes || !o.length ? it : this.pick(o) }); }
    this.q.push({ t: 'sprint', cards, secs: this.len < 400 ? 30 : 60 });
  }
  // Lazy entries are built just before showing, so they use what the learner just did.
  ready(ex) { return ex.lazy ? { ...this.make(ex.lazy, ex.t), stop: ex.stop } : ex; }
  result(ex, r, now = Date.now()) {
    if (ex.id) this.hist.push(ex.id);
    if (ex.t === 'meet') { this.L.meet(ex.id, r.easy, now); (ex.it.k === 'w' ? this.met : this.metP).push(ex.id); if (r.easy) { this.q = this.q.filter(x => x.lazy !== ex.id); if (ex.it.k === 'w' && (this.known = (this.known || 0) + 1) <= 12) this.bonus(); } return; }
    this.L.answer(ex, r, now);
    if (ex.id && !r.ok && ex.t !== 'flash') { const m = (this.miss.get(ex.id) || 0) + 1; this.miss.set(ex.id, m); if (m <= 2) { const e = m === 2 && ex.it.k === 'p' ? { lazy: ex.id, t: 'build' } : { lazy: ex.id, t: ex.it.k === 'w' ? 'listenPick' : 'cloze' }; this.q.splice(Math.min(this.q.length, 3), 0, e); } }
    if (ex.id && !r.ok && ex.t === 'flash') this.miss.set(ex.id, (this.miss.get(ex.id) || 0) + 1);
  }
}

const NAMES = new Set(['Alex', 'Marc', 'Anne', 'Toronto', 'Mississauga', 'Montréal', 'Québec']);
export const strip = w => w.replace(/[!?.,;:«»…]/g, '');
export function tiles(fr) { return fr.split(/\s+/).map(strip).filter(Boolean).map((w, i) => i === 0 && !NAMES.has(w) ? w[0].toLowerCase() + w.slice(1) : w); }
export const norm = t => t.toLowerCase().replace(/[’`]/g, "'").replace(/[^\p{L}\p{N}' -]/gu, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
const FLOAT = ["s'il vous plaît", 'aujourd\'hui', 'ce soir', 'ce matin', 'le soir', 'le matin', 'demain matin', 'demain', 'hier', 'lundi', 'samedi', 'vendredi', 'jeudi', 'à midi', 'à six heures', 'à neuf heures', 'à cinq heures', 'merci', 'madame', 'monsieur'];
// French lets time words and "please" sit at either end. Accept both.
export function sameSentence(a, b) {
  a = norm(a); b = norm(b); if (a === b) return true;
  const forms = s => { const o = new Set([s]); const pre = s.match(/^(oui|non) /)?.[0] || '', core = s.slice(pre.length); for (const f of FLOAT) { if (core.endsWith(' ' + f)) o.add(pre + f + ' ' + core.slice(0, -f.length - 1)); if (core.startsWith(f + ' ')) o.add(pre + core.slice(f.length + 1) + ' ' + f); } return o; };
  return forms(b).has(a);
}
// Score speech against the target, word by word. Homophones count as right: the ear can't tell them apart.
const SOUND = w => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^(\d+)$/, '$1').replace(/(ent|es|e|s|t|d|x|p|z)$/, '').replace(/(er|ez|ai|ait|et)$/, 'e');
const NUM = { 0: 'zéro', 1: 'un', 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept', 8: 'huit', 9: 'neuf', 10: 'dix', 12: 'douze', 20: 'vingt', 21: 'vingt et une', 28: 'vingt huit', 30: 'trente' };
export function scoreSpeech(target, heard) {
  const prep = t => norm(t.replace(/\d+/g, n => ' ' + (NUM[n] || n) + ' ').replace(/\$/g, ' dollars ')).replace(/'/g, "' ").split(' ').filter(Boolean);
  const T = prep(target), H = prep(heard), n = T.length, m = H.length, D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  const eq = (a, b) => a === b || SOUND(a) === SOUND(b) && SOUND(a).length > 0;
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = eq(T[i], H[j]) ? 1 + D[i + 1][j + 1] : Math.max(D[i + 1][j], D[i][j + 1]);
  const hit = new Array(n).fill(false); let i = 0, j = 0; while (i < n && j < m) { if (eq(T[i], H[j]) && D[i][j] === 1 + D[i + 1][j + 1]) { hit[i] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
  return { words: T.map((w, k) => [w, hit[k]]), score: n ? hit.filter(Boolean).length / n : 0 };
}
