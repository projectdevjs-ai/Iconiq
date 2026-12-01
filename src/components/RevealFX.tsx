import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

/**
 * Effets de révélation « de folie », dessinés en direct (canvas, mélange additif) :
 *  - slash  : coup de lame lumineux en croissant (Épique)
 *  - pillar : colonne de lumière + étincelles qui montent + onde au sol (Légendaire)
 *  - portal : vortex tournant, éclairs sur le bord, particules aspirées (Mythique)
 *  - impact : impact manga — traits de vitesse, onde de choc, lettrage « BOOM ! » (Secrète)
 *  - charge : tourbillon d'énergie avant une grosse révélation (en boucle jusqu'à stop)
 */
export type FxKind = 'slash' | 'pillar' | 'portal' | 'impact' | 'charge' | 'ring';

export interface RevealFXHandle {
  play(kind: FxKind, color: string, glow?: string): void;
  stop(kind?: FxKind): void;
}

interface Fx { kind: FxKind; t0: number; dur: number; color: string; glow: string; seed: number; loop?: boolean; parts?: P[] }
interface P { a: number; r: number; v: number; s: number; life: number; z: number }

const DUR: Record<FxKind, number> = { slash: 1.1, pillar: 3.6, portal: 4.2, impact: 2.6, charge: 1e9, ring: 1.3 };
const WORDS = ['BOOM !', 'PAF !', 'WOW !', 'BAM !'];

function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`;
}
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const bell = (x: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, x)));

export const RevealFX = forwardRef<RevealFXHandle, { front?: boolean }>(function RevealFX({ front }, ref) {
  const cv = useRef<HTMLCanvasElement>(null);
  const list = useRef<Fx[]>([]);
  const raf = useRef(0);

  useEffect(() => {
    const c = cv.current!;
    const resize = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      c.width = innerWidth * dpr; c.height = innerHeight * dpr;
      c.getContext('2d')!.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener('resize', resize);
    return () => { removeEventListener('resize', resize); cancelAnimationFrame(raf.current); };
  }, []);

  const frame = (now: number) => {
    const c = cv.current;
    if (!c) return;
    const g = c.getContext('2d')!;
    const W = innerWidth, H = innerHeight, cx = W / 2, cy = H * 0.45;
    g.clearRect(0, 0, W, H);
    list.current = list.current.filter((f) => f.loop || (now - f.t0) / 1000 < f.dur);
    for (const f of list.current) {
      const t = (now - f.t0) / 1000, k = Math.min(1, t / f.dur);
      g.save();
      g.globalCompositeOperation = 'lighter';
      if (f.kind === 'slash') drawSlash(g, W, H, cx, cy, k, f);
      if (f.kind === 'pillar') drawPillar(g, W, H, cx, cy, t, k, f);
      if (f.kind === 'portal') drawPortal(g, cx, cy, t, k, f, Math.min(W, H));
      if (f.kind === 'charge') drawCharge(g, cx, cy, t, f, Math.min(W, H));
      if (f.kind === 'ring') drawRing(g, W, H, cx, cy, t, k, f);
      g.restore();
      if (f.kind === 'impact') drawImpact(g, W, H, cx, cy, t, k, f);
    }
    raf.current = list.current.length ? requestAnimationFrame(frame) : 0;
    if (!raf.current) g.clearRect(0, 0, W, H);
  };

  useImperativeHandle(ref, () => {
    const api: RevealFXHandle = {
    play(kind, color, glow = '#ffffff') {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('reduce')) return;
      const fx: Fx = { kind, t0: performance.now(), dur: DUR[kind], color, glow, seed: Math.random(), loop: kind === 'charge' };
      if (kind === 'portal' || kind === 'charge' || kind === 'pillar') {
        fx.parts = Array.from({ length: kind === 'pillar' ? 90 : 140 }, () => ({ a: Math.random() * Math.PI * 2, r: 0.3 + Math.random() * 0.9, v: 0.4 + Math.random(), s: 1 + Math.random() * 2.5, life: Math.random(), z: Math.random() }));
      }
      if (kind === 'charge') list.current = list.current.filter((x) => x.kind !== 'charge');
      list.current.push(fx);
      if (!raf.current) raf.current = requestAnimationFrame(frame);
    },
    stop(kind) {
      list.current = list.current.filter((f) => (kind ? f.kind !== kind : false));
    },
    };
    if (import.meta.env.VITE_EMBED) (window as any)[front ? '__iconiqFXFront' : '__iconiqFX'] = api;
    return api;
  });

  return <canvas ref={cv} className={`reveal-fx ${front ? 'front' : ''}`} />;
});

/* ── Coup de lame en croissant ──────────────────────── */
function drawSlash(g: CanvasRenderingContext2D, W: number, H: number, cx: number, cy: number, k: number, f: Fx) {
  const R = Math.min(W, H) * 0.42;
  const head = ease(Math.min(1, k * 1.6));
  const tail = ease(Math.max(0, k * 1.6 - 0.35));
  const a0 = -2.6, a1 = 0.5;
  const alpha = 1 - Math.max(0, (k - 0.6) / 0.4);
  for (let layer = 0; layer < 3; layer++) {
    g.beginPath();
    const from = a0 + (a1 - a0) * tail, to = a0 + (a1 - a0) * head;
    g.ellipse(cx, cy, R * (1 - layer * 0.03), R * 0.55, -0.35, from, to);
    g.strokeStyle = layer === 0 ? rgba(f.color, 0.35 * alpha) : layer === 1 ? rgba(f.glow, 0.6 * alpha) : rgba('#ffffff', 0.95 * alpha);
    g.lineWidth = [34, 14, 4][layer];
    g.shadowColor = f.color; g.shadowBlur = 30;
    g.lineCap = 'round';
    g.stroke();
  }
  // étincelles à la pointe
  const ah = a0 + (a1 - a0) * head, rot = -0.35;
  const px = cx + Math.cos(ah) * R * Math.cos(rot) - Math.sin(ah) * R * 0.55 * Math.sin(rot);
  const py = cy + Math.cos(ah) * R * Math.sin(rot) + Math.sin(ah) * R * 0.55 * Math.cos(rot);
  for (let i = 0; i < 10; i++) {
    const a = Math.random() * Math.PI * 2, d = Math.random() * 40 * alpha;
    g.fillStyle = rgba(i % 2 ? '#ffffff' : f.glow, alpha);
    g.beginPath(); g.arc(px + Math.cos(a) * d, py + Math.sin(a) * d, 1.5 + Math.random() * 2, 0, Math.PI * 2); g.fill();
  }
}

/* ── Colonne de lumière ─────────────────────────────── */
function drawPillar(g: CanvasRenderingContext2D, W: number, H: number, cx: number, cy: number, t: number, k: number, f: Fx) {
  const grow = ease(Math.min(1, k * 3)), fade = 1 - Math.max(0, (k - 0.55) / 0.45);
  const w = Math.min(W, 560) * 0.48 * grow;
  const grd = g.createLinearGradient(cx - w, 0, cx + w, 0);
  grd.addColorStop(0, rgba(f.color, 0));
  grd.addColorStop(0.3, rgba(f.color, 0.55 * fade));
  grd.addColorStop(0.5, rgba('#ffffff', 0.85 * fade));
  grd.addColorStop(0.7, rgba(f.color, 0.55 * fade));
  grd.addColorStop(1, rgba(f.color, 0));
  g.fillStyle = grd;
  g.fillRect(cx - w, 0, w * 2, H);
  // ondes au sol
  for (let i = 0; i < 3; i++) {
    const kk = (k * 2.2 + i * 0.33) % 1;
    g.beginPath();
    g.ellipse(cx, cy + H * 0.3, 40 + kk * W * 0.45, (40 + kk * W * 0.45) * 0.22, 0, 0, Math.PI * 2);
    g.strokeStyle = rgba(f.glow, (1 - kk) * 0.7 * fade);
    g.lineWidth = 3; g.stroke();
  }
  // étincelles qui montent
  for (const p of f.parts ?? []) {
    const y = cy + H * 0.32 - ((t * 160 * p.v + p.life * H) % (H * 0.9));
    const x = cx + Math.sin(p.a + t * 2 * p.v) * w * 0.9 * p.r;
    g.fillStyle = rgba(p.z > 0.5 ? '#ffffff' : f.glow, fade * (0.5 + p.z * 0.5));
    star(g, x, y, p.s * 1.6, t * 3 + p.a);
  }
}

/* ── Portail / vortex ───────────────────────────────── */
function drawPortal(g: CanvasRenderingContext2D, cx: number, cy: number, t: number, k: number, f: Fx, M: number) {
  const open = ease(Math.min(1, k * 2.5)), fade = 1 - Math.max(0, (k - 0.6) / 0.4);
  const R = M * 0.62 * open;
  // halo
  const rg = g.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 1.1);
  rg.addColorStop(0, rgba('#ffffff', 0.25 * fade)); rg.addColorStop(0.45, rgba(f.color, 0.3 * fade)); rg.addColorStop(1, rgba(f.color, 0));
  g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R * 1.1, 0, Math.PI * 2); g.fill();
  // bras en spirale
  for (let arm = 0; arm < 6; arm++) {
    g.beginPath();
    for (let i = 0; i <= 60; i++) {
      const u = i / 60, a = arm * (Math.PI / 3) + u * 4.2 - t * 3.2, r = R * (1 - u) * 0.98;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.82;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.strokeStyle = rgba(arm % 2 ? f.glow : f.color, 0.85 * fade);
    g.lineWidth = 5; g.shadowColor = f.color; g.shadowBlur = 18; g.stroke();
  }
  // éclairs sur le bord
  g.shadowBlur = 24;
  for (let b = 0; b < 4; b++) {
    if (Math.random() < 0.35) continue;
    const a0 = Math.random() * Math.PI * 2;
    g.beginPath();
    for (let i = 0; i <= 8; i++) {
      const a = a0 + i * 0.09, r = R * (0.95 + (Math.random() - 0.5) * 0.12);
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.82;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.strokeStyle = rgba('#ffffff', 0.9 * fade); g.lineWidth = 2; g.stroke();
  }
  // particules aspirées
  for (const p of f.parts ?? []) {
    const u = (p.life + t * 0.45 * p.v) % 1, r = R * 1.25 * (1 - u), a = p.a + u * 3;
    g.fillStyle = rgba(p.z > 0.6 ? '#ffffff' : f.glow, fade * u);
    g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.82, p.s * (0.5 + u), 0, Math.PI * 2); g.fill();
  }
}

/* ── Charge d'énergie (avant révélation) ────────────── */
function drawCharge(g: CanvasRenderingContext2D, cx: number, cy: number, t: number, f: Fx, M: number) {
  const pulse = 0.6 + 0.4 * Math.sin(t * 9);
  for (const p of f.parts ?? []) {
    const u = (p.life + t * 0.7 * p.v) % 1, r = M * 0.6 * (1 - u), a = p.a - u * 2.5;
    g.strokeStyle = rgba(p.z > 0.5 ? '#ffffff' : f.color, u * 0.9);
    g.lineWidth = p.s * 0.8;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    g.lineTo(cx + Math.cos(a + 0.12) * (r + 18), cy + Math.sin(a + 0.12) * (r + 18));
    g.stroke();
  }
  const rg = g.createRadialGradient(cx, cy, 0, cx, cy, M * 0.35);
  rg.addColorStop(0, rgba(f.glow, 0.35 * pulse)); rg.addColorStop(1, rgba(f.color, 0));
  g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, M * 0.35, 0, Math.PI * 2); g.fill();
}

/* ── Impact manga ───────────────────────────────────── */
function drawImpact(g: CanvasRenderingContext2D, W: number, H: number, cx: number, cy: number, t: number, k: number, f: Fx) {
  const fade = 1 - Math.max(0, (k - 0.55) / 0.45);
  // image d'impact inversée (2 éclairs très courts)
  if (t < 0.09 || (t > 0.16 && t < 0.22)) {
    g.fillStyle = t < 0.09 ? '#ffffff' : '#000000';
    g.globalAlpha = 0.85; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
  }
  // traits de vitesse (focus lines) qui tremblent
  const n = 90, inner = Math.min(W, H) * 0.36, outer = Math.hypot(W, H);
  const step = Math.floor(t * 12);
  g.save();
  g.fillStyle = rgba('#ffffff', 0.85 * fade);
  for (let i = 0; i < n; i++) {
    const rnd = Math.sin((i + 1) * 91.7 + step * 13.1) * 43758.5453 % 1;
    if (Math.abs(rnd) < 0.25) continue;
    const a = (i / n) * Math.PI * 2 + rnd * 0.03, w = 0.004 + Math.abs(rnd) * 0.01;
    const r0 = inner * (1 + Math.abs(rnd) * 0.45);
    g.beginPath();
    g.moveTo(cx + Math.cos(a - w) * outer, cy + Math.sin(a - w) * outer);
    g.lineTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    g.lineTo(cx + Math.cos(a + w) * outer, cy + Math.sin(a + w) * outer);
    g.fill();
  }
  g.restore();
  // ondes de choc
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 2; i++) {
    const kk = ease(Math.min(1, Math.max(0, t - i * 0.12) / 0.7));
    g.beginPath(); g.arc(cx, cy, 30 + kk * Math.max(W, H) * 0.7, 0, Math.PI * 2);
    g.strokeStyle = rgba(i ? '#ffffff' : f.color, (1 - kk) * 0.9); g.lineWidth = 18 * (1 - kk) + 2; g.stroke();
  }
  g.restore();
  // lettrage « BOOM ! »
  const pop = t < 0.25 ? 0 : Math.min(1, (t - 0.25) / 0.18);
  if (pop > 0 && fade > 0) {
    const word = WORDS[Math.floor(f.seed * WORDS.length)];
    const s = (1.6 - 0.6 * ease(pop)) * Math.min(W, 520) / 520;
    const jx = (Math.random() - 0.5) * 8 * fade, jy = (Math.random() - 0.5) * 8 * fade;
    g.save();
    g.translate(cx + jx, H * 0.2 + jy); g.rotate(-0.18); g.scale(s, s);
    g.font = '900 92px Unbounded, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.globalAlpha = fade * pop;
    g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = '#000'; g.strokeText(word, 0, 0);
    g.lineWidth = 8; g.strokeStyle = f.color; g.strokeText(word, 0, 0);
    g.fillStyle = '#fff'; g.fillText(word, 0, 0);
    g.restore();
  }
  void bell;
}

/* ── Anneau d'éclat (toutes les cartes) ───────────── */
function drawRing(g: CanvasRenderingContext2D, W: number, H: number, cx: number, cy: number, t: number, k: number, f: Fx) {
  const M = Math.max(W, H);
  for (let i = 0; i < 3; i++) {
    const kk = ease(Math.min(1, Math.max(0, t - i * 0.1) / 0.9));
    g.beginPath(); g.arc(cx, cy, 60 + kk * M * 0.55, 0, Math.PI * 2);
    g.strokeStyle = rgba(i === 1 ? '#ffffff' : f.color, (1 - kk) * 0.95);
    g.lineWidth = 14 * (1 - kk) + 2; g.shadowColor = f.color; g.shadowBlur = 25; g.stroke();
  }
  // rayons courts
  const fade = 1 - k;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + f.seed * 6, r0 = 120 + ease(k) * 140, r1 = r0 + 60 * fade;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    g.strokeStyle = rgba(i % 2 ? f.glow : '#ffffff', fade * 0.9); g.lineWidth = 3; g.stroke();
  }
}

function star(g: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number) {
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = rot + (i * Math.PI) / 4, rr = i % 2 ? r * 0.35 : r * 2.2;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? g.lineTo(px, py) : g.moveTo(px, py);
  }
  g.closePath(); g.fill();
}
