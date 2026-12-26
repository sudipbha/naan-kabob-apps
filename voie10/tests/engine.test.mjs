// Run: node voie10/tests/engine.test.mjs   Simulates a learner for 120 days and checks the promises the app makes.
import assert from 'node:assert/strict';
import { UNITS, EARS } from '../content.js';
import { Course, Learner, Ride, freshState, tiles, sameSentence, scoreSpeech, dayKey } from '../engine.js';
const rng = (s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(5);
const course = new Course(UNITS, EARS), DAY = 864e5, t0 = Date.parse('2026-12-27T12:00:00');
function simulate(days, skillOf, skip = () => false, secs = { meet: 7, build: 13, dictate: 12, speak: 9, scene: 60, sprint: 62, match: 14, card: 12 }) {
  const S = freshState(t0), L = new Learner(course, S), log = [];
  for (let d = 0; d < days; d++) {
    if (skip(d)) continue; let now = t0 + d * DAY, el = 0, n = 0, types = {}, neu = 0, stops = new Set(); const r = new Ride(L, { now, rng, len: 600 }); const load = r.load;
    for (let g = 0; g < 500; g++) {
      let ex = r.next(el); if (!ex) break; ex = r.ready(ex); n++; types[ex.t] = (types[ex.t] || 0) + 1; stops.add(ex.stop);
      const sec = secs[ex.t] || 5; el += sec; now += sec * 1000;
      if (ex.opts) { assert(new Set(ex.opts.map(o => o.id || o)).size === ex.opts.length, 'duplicate options'); assert(ex.opts.length >= 3, ex.t + ' has too few options'); if (ex.t === 'picPick' || ex.t === 'listenPick') assert(new Set(ex.opts.map(o => o.e)).size === 4, 'same picture twice'); }
      if (ex.tiles) for (const w of tiles(ex.it.fr)) assert(ex.tiles.includes(w), 'missing tile ' + w);
      if (ex.t === 'card') { S.cards[ex.card.id] = 1; continue; } if (ex.t === 'scene') { const k = ex.scene.id; S.scenes[k] = { n: (S.scenes[k]?.n || 0) + 1, t: now }; continue; }
      if (ex.t === 'meet') { neu++; r.result(ex, {}, now); continue; } if (ex.t === 'match') continue;
      if (ex.t === 'sprint') { for (const c of ex.cards.slice(0, 25)) r.result(c, { ok: rng() < 0.9, ms: 1500 }, now); continue; }
      const it = ex.it, rec = it && S.items[it.id]?.c.last_review ? L.recall(it.id, now) : 0.85; r.result(ex, { ok: rng() < skillOf(ex, rec), ms: 3000 + rng() * 2500, given: ex.opts?.[0]?.id }, now);
    }
    L.commit(now); L.punch(now); const day = L.day(now); day.rides++; day.sec += el; log.push({ d, n, neu, types, el, load, stops: stops.size });
  } return { S, L, log };
}
const base = (ex, r) => Math.min(0.98, r * 1.0);
const A = simulate(120, base); const met = Object.keys(A.S.items).length, total = course.units.reduce((a, u) => a + u.W.length + u.P.length, 0);
const at = k => A.log.slice(0, k).reduce((a, x) => a + x.neu, 0); console.log('new items by day 7/30/60/90:', at(7), at(30), at(60), at(90), 'of', total); console.log('day 1', JSON.stringify(A.log[0].types)); console.log('day 10', JSON.stringify(A.log[9].types)); console.log('day 45', JSON.stringify(A.log[44].types)); console.log('due on day 60', A.log[59].load.due);
assert(A.log[0].neu >= 7 && A.log[0].neu <= 10); assert.equal(met, total); assert.equal(A.S.streak.n, 120); assert(A.log.every(x => x.el >= 540 && x.el < 760), 'ride length ' + A.log.map(x => x.el).join()); assert(A.log.slice(1).every(x => x.stops >= 4));
// A learner who is bad at listening and at negation should get more of both.
const share = (R, t) => { const l = R.log.slice(20, 60); return l.reduce((a, x) => a + (x.types[t] || 0), 0) / l.reduce((a, x) => a + x.n, 0); };
const B = simulate(60, (ex, r) => ['meaning', 'listenPick', 'dictate'].includes(ex.t) ? 0.45 : 0.96), C = simulate(60, (ex, r) => ['speak', 'build'].includes(ex.t) ? 0.45 : 0.96);
const ear = R => share(R, 'meaning') + share(R, 'dictate') + share(R, 'listenPick'), out = R => share(R, 'speak') + share(R, 'build'); console.log('listening share, weak ear vs weak mouth:', ear(B).toFixed(3), ear(C).toFixed(3), '| production:', out(B).toFixed(3), out(C).toFixed(3)); assert(ear(B) > ear(C) * 1.1); assert.equal(B.L.weakSkill(), 'ear'); assert(['speak', 'build'].includes(C.L.weakSkill()));
const N = simulate(60, (ex, r) => ex.it?.tags?.includes('negation') ? 0.3 : 0.95); assert(N.L.tagRank().slice(0, 2).some(t => t[0] === 'negation'));
const slow = simulate(40, () => 0.62), fast = simulate(40, () => 0.97), sum = R => R.log.slice(0, 40).reduce((a, x) => a + x.neu, 0); console.log('new items in 40 days, struggling vs strong:', sum(slow), sum(fast)); assert(sum(slow) < sum(fast) * 0.7);
// Streaks
const one = simulate(10, base, d => d === 5); assert.equal(one.S.streak.n, 9); const two = simulate(12, base, d => d > 2 && d < 8); assert.equal(two.S.streak.n, 4);
// Answers
assert(sameSentence('hier j\'ai travaillé', "J'ai travaillé hier.")); assert(sameSentence("s'il vous plaît un café", "Un café, s'il vous plaît.")); assert(sameSentence('non je suis en congé demain', 'Non, demain je suis en congé.')); assert(!sameSentence('un thé café', 'Un café')); assert(!sameSentence('je suis allé Montréal à', 'Je suis allé à Montréal.'));
assert.equal(scoreSpeech("J'ai dix dollars.", "j'ai 10 dollars").score, 1); assert.equal(scoreSpeech('Je parle un peu français.', 'je parles un peu français').score, 1); assert(scoreSpeech('Où est la gare ?', 'il fait froid').score < 0.4);
for (const u of UNITS) for (const p of u.phrases) assert(new RegExp(`(^|[\\s'-])(${p.cl})(?=$|[\\s,.!?-])`, 'i').test(p.fr), p.fr);
console.log('ok', dayKey(t0));
