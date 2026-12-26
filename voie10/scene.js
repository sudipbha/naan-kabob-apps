// The view from the train: a layered landscape whose light follows the ride from dawn to night.
const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const css = (c, a = 1) => `rgba(${c.map(Math.round).join(',')},${a})`;
// t, sky top, sky mid, sky low, far tint, near colour, ground, light level
const KEYS = [
  [0, '#2C3E86', '#C97F9E', '#FFC59E', '#8A7FB0', '#25315F', '#C9CDE8', 0.35],
  [0.18, '#4F86D9', '#A9CFF0', '#FFE3C2', '#92A9CF', '#2D4A78', '#F1F4FC', 0],
  [0.5, '#2F86DC', '#8CC8F2', '#DDF1F8', '#86AFD0', '#23507A', '#FBFDFF', 0],
  [0.74, '#4B5FB8', '#F29A74', '#FFD07A', '#A8749A', '#332F63', '#F7D9C9', 0.25],
  [0.88, '#1D2A6B', '#7A4C93', '#F0836E', '#5B4A8C', '#191E4D', '#9A95C4', 0.8],
  [1, '#0A1140', '#1C2B70', '#3B4E9C', '#27356F', '#0B1336', '#5D6BAA', 1]
].map(k => [k[0], ...k.slice(1, 7).map(hex), k[7]]);
function light(t) { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++; const a = KEYS[i], b = KEYS[i + 1], k = (t - a[0]) / (b[0] - a[0]); return [...[1, 2, 3, 4, 5, 6].map(j => mix(a[j], b[j], k)), a[7] + (b[7] - a[7]) * k]; }

// Each theme sets what rolls past. mark = a landmark on the horizon.
export const THEMES = {
  city: { hill: 0.55, city: 1, trees: 0.6, houses: 0.8 }, park: { hill: 1, city: 0.35, trees: 1.2, houses: 0.5 }, market: { hill: 0.45, city: 0.6, trees: 0.7, houses: 1.2 },
  river: { hill: 0.5, city: 0.8, trees: 0.5, houses: 0.3, water: 1 }, field: { hill: 0.8, city: 0, trees: 0.8, houses: 0.35 }, coast: { hill: 0.35, city: 0.15, trees: 0.4, houses: 0.4, water: 1 }, south: { hill: 0.4, city: 0.2, trees: 0.35, houses: 0.5, water: 1, round: 1 }, alps: { hill: 2.1, city: 0, trees: 1.3, houses: 0.3 }
};
export function drawScene(g, W, H, { theme = 'city', seed = 7, time = 0.5, x = 0, snow = true, mark = null, flakes = null, cache = null }) {
  const T = THEMES[theme] || THEMES.city, C = cache || build(T, seed, H), [s0, s1, s2, far, near, ground, dark] = light(time), hor = H * 0.72;
  let q = g.createLinearGradient(0, 0, 0, hor); q.addColorStop(0, css(s0)); q.addColorStop(0.58, css(s1)); q.addColorStop(1, css(s2)); g.fillStyle = q; g.fillRect(0, 0, W, H);
  if (dark > 0.5) { g.fillStyle = `rgba(255,255,255,${(dark - 0.5) * 1.5})`; for (const [a, b, r] of C.stars) g.fillRect(a * W, b * hor * 0.7, r, r); }
  // sun or moon
  const day = time < 0.88, k = day ? time / 0.88 : 0, sx = day ? W * (0.18 + k * 0.66) : W * 0.76, sy = day ? hor * (0.86 - Math.sin(k * Math.PI) * 0.62) : hor * 0.3, sr = H * (day ? 0.055 : 0.045);
  q = g.createRadialGradient(sx, sy, 0, sx, sy, sr * 5); q.addColorStop(0, day ? 'rgba(255,244,214,.75)' : 'rgba(220,230,255,.35)'); q.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = q; g.fillRect(sx - sr * 5, sy - sr * 5, sr * 10, sr * 10);
  g.fillStyle = day ? css(mix([255, 250, 232], [255, 196, 120], Math.abs(k - 0.5) * 1.7)) : '#EEF2FF'; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill();
  if (!day) { g.fillStyle = css(mix(s0, s1, 0.35)); g.beginPath(); g.arc(sx - sr * 0.42, sy - sr * 0.16, sr * 0.86, 0, 7); g.fill(); }
  const strip = (w, sp, f) => { let o = -((x * sp) % w); if (o > 0) o -= w; for (; o < W; o += w) { g.save(); g.translate(o, 0); f(); g.restore(); } };
  g.fillStyle = css(mix(s2, [255, 255, 255], 0.5), 0.5 - dark * 0.35); strip(C.w, 0.03, () => g.fill(C.clouds));
  g.fillStyle = css(mix(far, s2, 0.45)); strip(C.w, 0.05, () => g.fill(C.hill2)); g.fillStyle = css(mix(far, s2, 0.15)); strip(C.w, 0.09, () => g.fill(C.hill1));
  if (snow) { g.fillStyle = css(mix(ground, s2, 0.35), 0.75); strip(C.w, 0.09, () => g.fill(C.caps)); }
  if (mark) { g.save(); g.translate(W * mark.x, hor + H * 0.012); g.fillStyle = css(mix(far, near, 0.62)); landmark(g, mark.k, H * (mark.s || 0.42), css([255, 214, 120], 0.35 + dark * 0.65)); g.restore(); }
  if (T.city) { g.fillStyle = css(mix(far, near, 0.4)); strip(C.w, 0.16, () => { g.fill(C.city); }); if (dark > 0.2) { g.fillStyle = css([255, 218, 130], dark * 0.9); strip(C.w, 0.16, () => g.fill(C.lights)); } }
  if (T.water) { q = g.createLinearGradient(0, hor - H * 0.02, 0, H * 0.86); q.addColorStop(0, css(mix(s2, s1, 0.3))); q.addColorStop(1, css(mix(s1, near, 0.45))); g.fillStyle = q; g.fillRect(0, hor - H * 0.02, W, H); g.fillStyle = css(mix(s2, [255, 255, 255], 0.5), 0.45); strip(C.w, 0.4, () => g.fill(C.waves)); }
  else { q = g.createLinearGradient(0, hor, 0, H); q.addColorStop(0, css(mix(ground, s2, 0.4))); q.addColorStop(1, css(ground)); g.fillStyle = q; strip(C.w, 0.35, () => g.fill(C.land)); }
  strip(C.w, 0.45, () => { for (const [p, r, l, c] of C.houses) { g.fillStyle = css(mix(hex(c), near, 0.15 + dark * 0.65)); g.fill(p); g.fillStyle = css(snow ? mix(ground, [255, 255, 255], 0.3) : near); g.fill(r); g.fillStyle = css(mix([90, 110, 160], [255, 208, 112], 0.25 + dark * 0.75)); g.fill(l); } });
  g.fillStyle = css(mix(near, far, 0.12)); strip(C.w, 0.62, () => g.fill(C.trees)); if (snow) { g.fillStyle = css(ground, 0.8); strip(C.w, 0.62, () => g.fill(C.frost)); } g.fillStyle = css(mix(near, far, 0.2)); strip(C.w, 0.62, () => g.fill(C.leaf));
  // trackside
  g.fillStyle = css(mix(ground, [255, 255, 255], 0.35)); g.fillRect(0, H * 0.925, W, H); g.fillStyle = css(near); strip(C.pw, 2.6, () => { g.fillRect(40, H * 0.2, 4, H * 0.76); g.fillRect(40, H * 0.27, H * 0.13, 3); }); g.strokeStyle = css(near, 0.8); g.lineWidth = 1.4; g.beginPath(); { let o = -((x * 2.6) % C.pw); if (o > 0) o -= C.pw; for (; o < W; o += C.pw) { g.moveTo(o + 42, H * 0.215); g.quadraticCurveTo(o + 42 + C.pw / 2, H * 0.29, o + 42 + C.pw, H * 0.215); } } g.stroke();
  if (flakes) { g.fillStyle = `rgba(255,255,255,${0.9 - dark * 0.2})`; for (const f of flakes) { g.beginPath(); g.arc(f.x * W, f.y * H, f.r, 0, 7); g.fill(); } }
}
function build(T, seed, H) {
  const r = rnd(seed), w = 1100, hor = H * 0.72, C = { w, pw: 620, stars: Array.from({ length: 70 }, () => [r(), r(), r() < 0.2 ? 2 : 1.2]) };
  const ridge = (base, amp, n, caps) => { const p = new Path2D(), pts = []; for (let i = 0; i < n; i++) pts.push([i * w / n + r() * w / n * 0.5, base - amp * (0.35 + r() * 0.65)]); p.moveTo(0, H); p.lineTo(0, base); let px = 0, py = base; for (const [a, b] of pts) { const m = (px + a) / 2; if (T.hill > 1.5) p.lineTo(a, b); else p.bezierCurveTo(m, py, m, b, a, b); if (caps && T.hill > 1.5) { caps.moveTo(a, b); caps.lineTo(a - 26, b + amp * 0.24); caps.lineTo(a - 9, b + amp * 0.17); caps.lineTo(a + 5, b + amp * 0.27); caps.lineTo(a + 24, b + amp * 0.2); caps.closePath(); } px = a; py = b; } p.bezierCurveTo((px + w) / 2, py, (px + w) / 2, base, w, base); p.lineTo(w, H); p.closePath(); return p; };
  C.caps = new Path2D(); C.hill2 = ridge(hor, H * 0.2 * T.hill, 5, C.caps); C.hill1 = ridge(hor, H * 0.13 * T.hill, 6, null);
  C.clouds = new Path2D(); for (let i = 0; i < 6; i++) { const x = 60 + i * w / 6 + r() * 60, y = hor * (0.14 + r() * 0.42), L = 50 + r() * 90, h = 5 + r() * 5; C.clouds.roundRect(x, y, L, h, h / 2); C.clouds.roundRect(x + L * 0.2, y - h * 0.9, L * 0.5, h * 1.2, h / 2); }
  C.city = new Path2D(); C.lights = new Path2D(); let x = 0; while (x < w - 8) { const bw = 14 + r() * 26; if (x + bw > w) break; if (r() < 0.35 + T.city * 0.55) { const mid = 1 - Math.abs(x / w - 0.5) * 1.1, bh = H * (0.05 + r() * 0.24 * mid) * (0.4 + T.city * 0.7); C.city.rect(x, hor - bh, bw, bh + 6); if (bh > H * 0.18 && r() < 0.6) C.city.rect(x + bw / 2 - 1, hor - bh - H * 0.05, 2, H * 0.05); for (let a = x + 4; a < x + bw - 4; a += 6) for (let b = hor - bh + 5; b < hor - 5; b += 7) if (r() < 0.36) C.lights.rect(a, b, 2.4, 3); } x += bw + (r() < 0.2 ? 12 : 1); }
  C.land = new Path2D(); C.land.moveTo(0, H); C.land.lineTo(0, hor + 4); C.land.bezierCurveTo(w * 0.25, hor - H * 0.045, w * 0.35, hor + H * 0.05, w * 0.5, hor + 2); C.land.bezierCurveTo(w * 0.7, hor - H * 0.05, w * 0.8, hor + H * 0.03, w, hor + 4); C.land.lineTo(w, H); C.land.closePath();
  C.waves = new Path2D(); for (let i = 0; i < 40; i++) { const y = hor + r() * H * 0.2; C.waves.roundRect(r() * w, y, 14 + r() * 50, 1.6, 1); }
  C.houses = []; const pal = ['#C8553D', '#E9A23B', '#3E7CB1', '#A44A6B', '#F2D0A4', '#4E8D7C', '#8C6BB1']; for (let i = 0; i < 9 * T.houses; i++) { const hx = i * w / (9 * T.houses) + r() * 34, hw = 34 + r() * 24, hh = H * (0.1 + r() * 0.07), y = hor + H * (T.water ? 0.17 : 0.085), p = new Path2D(), rf = new Path2D(), l = new Path2D(); p.rect(hx, y - hh, hw, hh + 6); const flat = r() < 0.45; if (flat) rf.rect(hx - 2, y - hh - 4, hw + 4, 5); else { rf.moveTo(hx - 5, y - hh + 1); rf.lineTo(hx + hw / 2, y - hh - H * 0.07); rf.lineTo(hx + hw + 5, y - hh + 1); rf.closePath(); } for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) if (r() < 0.85) l.rect(hx + 6 + a * (hw - 12) / 3, y - hh + 8 + b * hh * 0.42, hw * 0.14, hh * 0.2); C.houses.push([p, rf, l, pal[Math.floor(r() * pal.length)]]); }
  C.trees = new Path2D(); C.leaf = new Path2D(); C.frost = new Path2D(); for (let i = 0; i < 26 * T.trees; i++) { const tx = r() * (w - 40) + 20, y = H * (0.86 + r() * 0.06), h = H * (0.1 + r() * 0.13), b = h * 0.27; if (!T.round && r() < 0.66) { for (let k = 0; k < 3; k++) { const ty = y - h + k * h * 0.26, bw = b * (0.5 + k * 0.28); C.trees.moveTo(tx, ty); C.trees.lineTo(tx - bw, ty + h * 0.42); C.trees.lineTo(tx + bw, ty + h * 0.42); C.trees.closePath(); C.frost.moveTo(tx, ty); C.frost.lineTo(tx - bw * 0.5, ty + h * 0.2); C.frost.lineTo(tx - bw * 0.1, ty + h * 0.15); C.frost.closePath(); } C.trees.rect(tx - 2, y - h * 0.1, 4, h * 0.14); } else { C.leaf.moveTo(tx + h * 0.26, y - h * 0.62); C.leaf.ellipse(tx, y - h * 0.62, h * 0.26, h * 0.34, 0, 0, 7); C.leaf.rect(tx - 2, y - h * 0.4, 4, h * 0.44); } }
  return C;
}
function landmark(g, k, h, glow) {
  g.beginPath(); const R = (x, y, w, hh) => g.rect(x * h, -y * h, w * h, hh * h), P = a => { g.moveTo(a[0][0] * h, -a[0][1] * h); a.slice(1).forEach(p => g.lineTo(p[0] * h, -p[1] * h)); g.closePath(); }; let lit = [];
  if (k === 'eiffel') { P([[-0.26, 0], [-0.17, 0], [-0.06, 0.3], [0.06, 0.3], [0.17, 0], [0.26, 0], [0.09, 0.34], [0.035, 0.66], [0.012, 1], [-0.012, 1], [-0.035, 0.66], [-0.09, 0.34]]); R(-0.13, 0.25, 0.26, 0.03); R(-0.07, 0.47, 0.14, 0.025); }
  if (k === 'chateau') { R(-0.42, 0.36, 0.84, 0.36); R(-0.13, 0.74, 0.26, 0.74); P([[-0.16, 0.74], [0, 1], [0.16, 0.74]]); for (const x of [-0.44, -0.26, 0.2, 0.36]) { R(x, 0.46, 0.1, 0.46); P([[x - 0.02, 0.46], [x + 0.05, 0.64], [x + 0.12, 0.46]]); } P([[-0.42, 0.36], [-0.34, 0.45], [0.34, 0.45], [0.42, 0.36]]); for (let a = -0.36; a < 0.4; a += 0.09) for (const b of [0.28, 0.17]) lit.push([a, b]); for (const b of [0.62, 0.5, 0.4]) lit.push([-0.06, b], [0.04, b]); }
  if (k === 'phare') { P([[-0.09, 0], [0.09, 0], [0.055, 0.76], [-0.055, 0.76]]); R(-0.08, 0.79, 0.16, 0.035); R(-0.045, 0.9, 0.09, 0.12); P([[-0.07, 0.9], [0, 1], [0.07, 0.9]]); lit.push([-0.025, 0.875]); }
  if (k === 'pont') { for (const x of [-0.42, 0.34]) { R(x, 0.8, 0.035, 0.8); R(x + 0.06, 0.8, 0.035, 0.8); R(x, 0.76, 0.09, 0.03); } R(-1.2, 0.2, 2.4, 0.035); for (let a = -1.1; a < 1.1; a += 0.09) { const c = a < -0.37 ? (a + 0.37) / 0.8 : a > 0.39 ? (a - 0.39) / 0.8 : null, y = c == null ? 0.26 + Math.pow((a - 0.01) / 0.38, 2) * 0.5 : Math.max(0.2, 0.76 - Math.abs(c) * 0.62); R(a, y, 0.008, y - 0.18); } }
  if (k === 'dome') { R(-0.3, 0.34, 0.6, 0.34); R(-0.17, 0.5, 0.34, 0.2); g.moveTo(0.17 * h, -0.5 * h); g.ellipse(0, -0.5 * h, 0.17 * h, 0.27 * h, 0, 0, Math.PI, true); R(-0.02, 0.86, 0.04, 0.12); P([[-0.03, 0.86], [0, 1], [0.03, 0.86]]); for (let a = -0.24; a < 0.26; a += 0.1) lit.push([a, 0.22]); }
  if (k === 'eglise') { R(-0.22, 0.38, 0.44, 0.38); P([[-0.25, 0.38], [0, 0.55], [0.25, 0.38]]); for (const x of [-0.27, 0.13]) { R(x, 0.64, 0.14, 0.64); P([[x - 0.015, 0.64], [x + 0.07, 0.98], [x + 0.155, 0.64]]); lit.push([x + 0.045, 0.55], [x + 0.045, 0.4]); } lit.push([-0.02, 0.3]); }
  if (k === 'palmes') { for (const [x, s] of [[-0.3, 0.75], [0, 1], [0.26, 0.68]]) { P([[x - 0.015, 0], [x + 0.02, 0], [x + 0.05, s * 0.8], [x + 0.03, s * 0.8]]); for (let i = 0; i < 7; i++) { const a = -0.35 + i * 0.64, dx = Math.cos(a) * 0.2 * s, dy = Math.sin(a) * 0.14 * s; g.moveTo((x + 0.04) * h, -s * 0.8 * h); g.quadraticCurveTo((x + 0.04 + dx * 0.6) * h, -(s * 0.86 + dy) * h, (x + 0.04 + dx) * h, -(s * 0.78 + dy * 0.6) * h); g.quadraticCurveTo((x + 0.04 + dx * 0.5) * h, -(s * 0.8 + dy * 0.7) * h, (x + 0.04) * h, -s * 0.8 * h); } } }
  if (k === 'tour') { P([[-0.12, 0], [0.12, 0], [0.09, 0.8], [-0.09, 0.8]]); P([[-0.12, 0.8], [0.12, 0.8], [0, 1]]); for (const b of [0.65, 0.45, 0.25]) lit.push([-0.02, b]); }
  g.fill(); if (lit.length) { g.fillStyle = glow; for (const [a, b] of lit) g.fillRect(a * h, -b * h, h * 0.035, h * 0.055); }
}
export class View {
  constructor(cv, o) { this.cv = cv; this.o = o; this.x = 0; this.sp = 0; this.goal = 0; this.time = o.time ?? 0.5; this.timeGoal = this.time; this.fl = Array.from({ length: 42 }, () => ({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 1.8, v: 0.05 + Math.random() * 0.09 })); this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; this.size(); this.ro = new ResizeObserver(() => this.size()); this.ro.observe(cv); this.last = 0; this.raf = requestAnimationFrame(t => this.tick(t)); }
  size() { const d = Math.min(2, devicePixelRatio || 1), w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return; if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.cv.width = w * d; this.cv.height = h * d; this.d = d; this.vh = Math.max(h, 230); this.cache = build(THEMES[this.o.theme] || THEMES.city, this.o.seed || 7, this.vh); this.draw(); }
  tick(t) { this.raf = requestAnimationFrame(t => this.tick(t)); if (!this.cv.isConnected) { this.stop(); return; } const dt = Math.min(0.05, (t - this.last) / 1000); if (t - this.last < 15) return; this.last = t; if (document.hidden || !this.w) return; this.sp += (this.goal - this.sp) * dt * 1.1; this.time += (this.timeGoal - this.time) * dt * 1.5; if (this.still) { if (Math.abs(this.timeGoal - this.time) > 0.001) this.draw(); return; } this.x += this.sp * dt * 60; for (const f of this.fl) { f.y += f.v * dt * 1.4; f.x -= (this.sp * 0.05 + 0.02) * dt * (0.6 + f.r * 0.5); if (f.y > 1) f.y = 0; if (f.x < 0) f.x += 1; } this.draw(); }
  draw() { if (!this.w) return; const g = this.cv.getContext('2d'); g.setTransform(this.d, 0, 0, this.d, 0, (this.h - this.vh) * this.d); drawScene(g, this.w, this.vh, { ...this.o, time: this.time, x: this.x, flakes: this.o.snow === false ? null : this.fl, cache: this.cache }); }
  stop() { cancelAnimationFrame(this.raf); this.ro.disconnect(); }
}
