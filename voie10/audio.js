// Voices, sound effects, the train bed, microphone and haptics.
let ctx, voice, fx, amb, idx, cur = null, micOn = false;
const packs = new Map(), bufs = new Map();
export const opt = { fx: true, amb: true, hap: true };
const session = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch { } };

export async function init() { idx = await (await fetch('audio/index.json')).json(); }
export function unlock() {
  if (!ctx) {
    session('playback');
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const out = ctx.createDynamicsCompressor(); out.threshold.value = -10; out.ratio.value = 4; out.connect(ctx.destination);
    voice = ctx.createGain(); voice.connect(out); fx = ctx.createGain(); fx.gain.value = 0.5; fx.connect(out); amb = ctx.createGain(); amb.gain.value = 0; amb.connect(out);
    const room = ctx.createConvolver(), n = ctx.sampleRate * 1.6, b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    room.buffer = b; const w = ctx.createGain(); w.gain.value = 0.22; fx.connect(room); room.connect(w); w.connect(out);
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => { });
}
export const now = () => ctx ? ctx.currentTime : 0;
export const has = k => !!idx?.clips[k];
async function pack(p) {
  if (!packs.has(p)) packs.set(p, fetch('audio/' + idx.packs[p][0]).then(r => { if (!r.ok) throw new Error('audio ' + r.status); return r.arrayBuffer(); }).catch(e => { packs.delete(p); throw e; }));
  return packs.get(p);
}
export const loadPack = p => pack(p).catch(() => null);
export const packNames = () => Object.keys(idx.packs);
async function buf(k) {
  if (bufs.has(k)) return bufs.get(k);
  const c = idx.clips[k]; if (!c) return null; const raw = await pack(c[0]);
  const b = await new Promise((ok, no) => { const p = ctx.decodeAudioData(raw.slice(c[1], c[1] + c[2]), ok, no); p?.catch?.(no); });
  bufs.set(k, b); if (bufs.size > 160) bufs.delete(bufs.keys().next().value); return b;
}
export function stop() { if (cur) { const c = cur; cur = null; try { c.src.stop(); } catch { } c.done(false); } duck(false); }
const duck = on => { if (amb && ctx) amb.gain.setTargetAtTime(opt.amb && bed ? (on ? 0.05 : 0.17) : 0, ctx.currentTime, on ? 0.06 : 0.5); };
let turn = 0;
// Resolves true when the clip finishes, false if it was cut off or couldn't play.
export async function play(k) {
  if (!ctx || !idx) return false; const my = ++turn; stop(); let b; try { b = await buf(k); } catch { return false; } if (!b || my !== turn) return false;
  if (ctx.state !== 'running') { try { await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 400))]); } catch { } if (my !== turn) return false; }
  return new Promise(res => {
    const src = ctx.createBufferSource(); src.buffer = b; src.connect(voice); let over = false;
    const done = v => { if (over) return; over = true; clearTimeout(t); if (cur?.src === src) cur = null; duck(false); res(v); };
    const t = setTimeout(() => done(false), b.duration * 1000 + 1500);
    cur = { src, done }; src.onended = () => done(true); duck(true); src.start();
  });
}
export const dur = k => idx?.clips[k]?.[3] || 1.5;

// --- effects: a small bell instrument, tuned so streaks climb a scale ---------------
function tone(f, t = 0, len = 0.5, vol = 0.3, type = 'sine') {
  if (!ctx || !opt.fx) return; const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + t; o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, s + len); o.connect(g); g.connect(fx); o.start(s); o.stop(s + len + 0.05);
}
const bell = (f, t, v = 0.28) => { tone(f, t, 0.7, v); tone(f * 2, t, 0.35, v * 0.35); tone(f * 3.01, t, 0.15, v * 0.15); };
const SC = [392, 440, 493.88, 587.33, 659.25, 783.99, 880, 987.77, 1174.66, 1318.5];
function thump(t = 0, v = 0.6, f = 90) { if (!ctx || !opt.fx) return; const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + t; o.frequency.setValueAtTime(f * 2, s); o.frequency.exponentialRampToValueAtTime(f * 0.5, s + 0.12); g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(0.001, s + 0.18); o.connect(g); g.connect(fx); o.start(s); o.stop(s + 0.2); }
function noise(t, len, v, hz, q = 1) { if (!ctx || !opt.fx) return; const n = Math.ceil(ctx.sampleRate * len), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2); const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = q; g.gain.value = v; s.connect(f); f.connect(g); g.connect(fx); s.start(ctx.currentTime + t); }
export const sfx = {
  tap() { tone(520, 0, 0.06, 0.08); },
  good(combo = 1) { const i = Math.min(combo - 1, SC.length - 2); bell(SC[i], 0); bell(SC[i + 1], 0.09); haptic(1); },
  bad() { tone(196, 0, 0.28, 0.22, 'triangle'); tone(174.6, 0.11, 0.35, 0.2, 'triangle'); haptic(2); },
  chime() { [392, 587.33, 493.88, 783.99].forEach((f, i) => bell(f, i * 0.19, 0.24)); },
  punch() { noise(0, 0.05, 0.9, 2400, 0.8); thump(0.01, 0.9, 80); noise(0.09, 0.07, 0.5, 900); haptic(3); },
  win() { [392, 493.88, 587.33, 783.99, 987.77, 1174.66].forEach((f, i) => bell(f, i * 0.1, 0.22)); },
  card() { noise(0, 0.12, 0.3, 3200, 0.5); [659.25, 987.77, 1318.5].forEach((f, i) => bell(f, 0.08 + i * 0.12, 0.2)); }
};
// iPhone has no vibration API for web apps; toggling a native switch gives a tap on recent iOS.
let sw; export function haptic(n = 1) { if (!opt.hap) return; if (navigator.vibrate) { navigator.vibrate(n === 1 ? 12 : n === 2 ? [20, 40, 20] : 40); return; } if (!sw) { sw = document.createElement('label'); sw.style.cssText = 'position:fixed;left:-99px;top:0;opacity:0;pointer-events:none'; sw.ariaHidden = 'true'; sw.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.append(sw); } try { for (let i = 0; i < Math.min(n, 2); i++) setTimeout(() => sw.click(), i * 70); } catch { } }

// --- the train: low rumble plus the double clack of the rails -------------------------
let bed = null;
export function train(on) {
  if (!ctx) return;
  if (!on) { if (bed) { clearInterval(bed.iv); const b = bed; bed = null; amb.gain.setTargetAtTime(0, ctx.currentTime, 0.4); setTimeout(() => { try { b.src.stop(); } catch { } }, 1800); } return; }
  if (bed) return; const n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { l = l * 0.985 + (Math.random() * 2 - 1) * 0.05; d[i] = l * 3; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[n - 4000 + i] = d[n - 4000 + i] * (1 - k) + d[i] * k; }
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(); src.buffer = b; src.loop = true; src.loopStart = 4000 / ctx.sampleRate; src.loopEnd = 4; f.type = 'lowpass'; f.frequency.value = 340; src.connect(f); f.connect(amb); src.start();
  bed = { src, speed: 1, iv: 0, t: ctx.currentTime + 0.3 };
  const clack = s => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(150, s); o.frequency.exponentialRampToValueAtTime(60, s + 0.05); g.gain.setValueAtTime(0.5, s); g.gain.exponentialRampToValueAtTime(0.001, s + 0.09); o.connect(g); g.connect(amb); o.start(s); o.stop(s + 0.1); };
  bed.iv = setInterval(() => { if (!bed) return; if (bed.t < ctx.currentTime) bed.t = ctx.currentTime + 0.05; while (bed.t < ctx.currentTime + 0.6) { clack(bed.t); clack(bed.t + 0.13); bed.t += 1.5 / bed.speed; } }, 250);
  duck(false);
}
export const trainSpeed = s => { if (bed) bed.speed = s; };
export const refresh = () => duck(false);

// --- microphone ---------------------------------------------------------------------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let srFails = 0; export const canHear = () => !!SR && srFails < 2;
// Live recognition. Resolves {ok:true, alts} or {ok:false, why}. A watchdog covers iOS going silent.
export function listen(ms, onState) {
  let rec, fin; const p = new Promise(res => {
    let over = false, got = [], w; fin = v => { if (over) return; over = true; clearTimeout(w); micOn = false; session('playback'); try { rec.abort(); } catch { } if (!v.ok && v.why === 'service') srFails = 2; else if (!v.ok && ['silent', 'start'].includes(v.why)) srFails++; else if (v.ok) srFails = 0; setTimeout(unlock, 60); res(v); };
    try {
      session('play-and-record'); micOn = true; stop(); rec = new SR(); rec.lang = 'fr-FR'; rec.interimResults = true; rec.maxAlternatives = 5; let any = false;
      rec.onaudiostart = () => { any = true; onState?.('on'); }; rec.onresult = e => { any = true; got = []; for (const r of e.results) for (let i = 0; i < r.length; i++) got.push(r[i].transcript); const all = [...e.results].map(r => r[0].transcript).join(' '); got.unshift(all); onState?.('text', all); if (e.results[e.results.length - 1].isFinal) fin({ ok: true, alts: got }); };
      rec.onerror = e => fin({ ok: false, why: e.error === 'not-allowed' ? 'denied' : e.error === 'no-speech' ? 'quiet' : e.error === 'aborted' ? 'stop' : 'service' }); rec.onend = () => fin(got.length ? { ok: true, alts: got } : { ok: false, why: any ? 'quiet' : 'silent' });
      rec.start(); w = setTimeout(() => { try { rec.stop(); } catch { } setTimeout(() => fin(got.length ? { ok: true, alts: got } : { ok: false, why: any ? 'quiet' : 'silent' }), 900); }, ms);
    } catch { fin({ ok: false, why: 'start' }); }
  }); return { done: p, stop: () => { try { rec.stop(); } catch { fin({ ok: false, why: 'stop' }); } } };
}
// Fallback: record yourself, then hear both voices back to back.
export async function record(ms) {
  session('play-and-record'); stop(); micOn = true; const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); const mr = new MediaRecorder(st), ch = []; mr.ondataavailable = e => ch.push(e.data);
  const done = new Promise(res => { mr.onstop = async () => { st.getTracks().forEach(t => t.stop()); micOn = false; session('playback'); unlock(); try { const b = await new Blob(ch, { type: mr.mimeType }).arrayBuffer(); res(await new Promise((ok, no) => { const p = ctx.decodeAudioData(b, ok, no); p?.catch?.(no); })); } catch { res(null); } }; });
  mr.start(); const t = setTimeout(() => mr.state !== 'inactive' && mr.stop(), ms); return { done, stop: () => { clearTimeout(t); if (mr.state !== 'inactive') mr.stop(); } };
}
export function playBuffer(b) { return new Promise(r => { stop(); const s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = 1.6; s.buffer = b; s.connect(g); g.connect(voice); duck(true); const e = () => { duck(false); r(); }; s.onended = e; setTimeout(e, b.duration * 1000 + 800); s.start(); }); }
export const clipBuffer = k => buf(k);
export function shape(b, n = 48) { const d = b.getChannelData(0); let a = 0, z = d.length; const pk = d.reduce((m, x) => Math.max(m, Math.abs(x)), 0), th = pk * 0.08; while (a < z && Math.abs(d[a]) < th) a++; while (z > a && Math.abs(d[z - 1]) < th) z--; const o = [], w = Math.max(1, (z - a) / n); for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = Math.floor(a + i * w); j < a + (i + 1) * w && j < z; j += 4) { s += d[j] * d[j]; c++; } o.push(Math.sqrt(s / (c || 1))); } const m = Math.max(...o, 1e-6); return o.map(x => x / m); }
