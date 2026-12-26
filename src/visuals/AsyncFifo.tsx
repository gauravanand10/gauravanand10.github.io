import { useEffect, useRef, useState } from 'react';

const MONO = 'JetBrains Mono Variable, JetBrains Mono, monospace';
const BOX = '#0e1322';
const EDGE = 'rgba(197,203,224,0.35)';
const DIM = 'rgba(197,203,224,0.5)';
const CYAN = '79 212 255';
const VIOLET = '143 124 255';
const PINK = '255 95 134';

const DEPTH = 16; // default FIFO_DEPTH; pointers carry one extra wrap bit
const MASK = DEPTH * 2 - 1;
const gray = (b: number) => (b ^ (b >> 1)) & MASK;
const fromGray = (g: number) => {
  let b = 0;
  for (let x = g; x; x >>= 1) b ^= x;
  return b & MASK;
};
const bits = (v: number) => v.toString(2).padStart(5, '0');

interface Sim {
  w: number; // write pointer (binary, 5 bits)
  r: number; // read pointer
  rq: [number, number]; // read gray pointer through 2 write-clock flops
  wq: [number, number]; // write gray pointer through 2 read-clock flops
  wt: number; // write-clock tick count
  wPh: number;
  rPh: number;
}

const init: Sim = { w: 0, r: 0, rq: [0, 0], wq: [0, 0], wt: 0, wPh: 0, rPh: 0 };

/** Dual-clock FIFO: binary pointers address the RAM; Gray pointers cross domains through 2-flop synchronisers to make full / empty. */
export default function AsyncFifo({ className = '' }: { className?: string }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = !reduce;
  const sim = useRef<Sim>({ ...init, w: 9, r: 3, rq: [gray(3), gray(3)], wq: [gray(9), gray(9)] });
  const [, force] = useState(0);

  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => {
      const s = { ...sim.current };
      // wclk is faster than rclk (3 : 2) so the FIFO fills while writing and drains while idle
      s.wPh += 1 / 3;
      s.rPh += 1 / 5;
      if (s.wPh >= 1) {
        s.wPh -= 1;
        s.wt += 1;
        const full = ((s.w - fromGray(s.rq[1])) & MASK) === DEPTH;
        const wrEn = s.wt % 70 < 30;
        if (wrEn && !full) s.w = (s.w + 1) & MASK;
        s.rq = [gray(s.r), s.rq[0]];
      }
      if (s.rPh >= 1) {
        s.rPh -= 1;
        const empty = s.r === fromGray(s.wq[1]);
        if (!empty) s.r = (s.r + 1) & MASK;
        s.wq = [gray(s.w), s.wq[0]];
      }
      sim.current = s;
      force((n) => n + 1);
    }, 70);
    return () => clearInterval(id);
  }, [run]);

  const s = sim.current;
  const full = ((s.w - fromGray(s.rq[1])) & MASK) === DEPTH;
  const empty = s.r === fromGray(s.wq[1]);
  const count = (s.w - s.r) & MASK;
  const wa = s.w & (DEPTH - 1);
  const ra = s.r & (DEPTH - 1);
  const occupied = (a: number) => ((a - ra) & (DEPTH - 1)) < count || count === DEPTH;

  const flag = (x: number, y: number, label: string, on: boolean, c: string) => (
    <g>
      <rect x={x} y={y} width="64" height="22" rx="5" fill={on ? `rgb(${c} / 0.3)` : BOX} stroke={on ? `rgb(${c})` : EDGE} />
      <text x={x + 32} y={y + 15} textAnchor="middle" fontSize="9" fontWeight="600" fill={on ? '#fff' : DIM}>{label}</text>
    </g>
  );

  const reg = (x: number, y: number, title: string, value: string, c: string) => (
    <g>
      <rect x={x} y={y} width="96" height="34" rx="6" fill={BOX} stroke={`rgb(${c} / 0.5)`} />
      <text x={x + 8} y={y + 13} fontSize="7.5" fill={DIM}>{title}</text>
      <text x={x + 8} y={y + 27} fontSize="10" fill="#fff" letterSpacing="1">{value}</text>
    </g>
  );

  const flop = (x: number, y: number, c: string) => (
    <g>
      <rect x={x} y={y} width="24" height="24" rx="4" fill={BOX} stroke={`rgb(${c} / 0.6)`} />
      <text x={x + 12} y={y + 15} textAnchor="middle" fontSize="7.5" fill={DIM}>FF</text>
    </g>
  );

  return (
    <svg viewBox="0 0 640 280" className={`h-auto w-full ${className}`} role="img" aria-label="Asynchronous FIFO: the write domain advances a binary write pointer that addresses a 16-entry RAM; its Gray-coded copy crosses into the read domain through a two-flop synchroniser to compute empty, while the read pointer's Gray copy crosses back through another two-flop synchroniser to compute full">
      <g fontFamily={MONO}>
        {/* clock domains */}
        <rect x="6" y="6" width="228" height="252" rx="12" fill={`rgb(${CYAN} / 0.04)`} stroke={`rgb(${CYAN} / 0.3)`} />
        <rect x="406" y="6" width="228" height="252" rx="12" fill={`rgb(${VIOLET} / 0.05)`} stroke={`rgb(${VIOLET} / 0.3)`} />
        <text x="18" y="24" fontSize="8.5" fill={`rgb(${CYAN})`} letterSpacing="1.4">WRITE DOMAIN · wclk</text>
        <text x="622" y="24" textAnchor="end" fontSize="8.5" fill={`rgb(${VIOLET})`} letterSpacing="1.4">READ DOMAIN · rclk</text>

        {/* clock waveforms */}
        <svg x="18" y="30" width="110" height="14" overflow="hidden">
          <path d={`M0 12${'h6v-10h6v10'.repeat(14)}`} fill="none" stroke={`rgb(${CYAN} / 0.7)`} strokeWidth="1.2">
            {run && <animateTransform attributeName="transform" type="translate" from="0 0" to="-12 0" dur="0.21s" repeatCount="indefinite" />}
          </path>
        </svg>
        <svg x="512" y="30" width="110" height="14" overflow="hidden">
          <path d={`M0 12${'h10v-10h10v10'.repeat(9)}`} fill="none" stroke={`rgb(${VIOLET} / 0.7)`} strokeWidth="1.2">
            {run && <animateTransform attributeName="transform" type="translate" from="0 0" to="-20 0" dur="0.35s" repeatCount="indefinite" />}
          </path>
        </svg>

        {/* write side */}
        {reg(18, 54, 'wptr · binary', bits(s.w), CYAN)}
        {reg(18, 100, 'wptr · gray', bits(gray(s.w)), CYAN)}
        <path d="M66 88v12" stroke={`rgb(${CYAN} / 0.5)`} strokeWidth="1.2" />
        <text x="66" y="96" dx="6" fontSize="7.5" fill={DIM}>bin→gray</text>
        {flag(140, 54, 'FULL', full, PINK)}
        <text x="172" y="96" textAnchor="middle" fontSize="7.5" fill={DIM}>next wgray ==</text>
        <text x="172" y="106" textAnchor="middle" fontSize="7.5" fill={DIM}>rq2, 2 MSBs</text>
        <text x="172" y="116" textAnchor="middle" fontSize="7.5" fill={DIM}>inverted</text>
        <text x="18" y="176" fontSize="7.5" fill={DIM}>rptr gray → 2-flop sync</text>
        {reg(18, 185, 'rq2 (synced)', bits(s.rq[1]), CYAN)}
        {flop(130, 190, CYAN)}
        {flop(170, 190, CYAN)}
        <g stroke={`rgb(${CYAN} / 0.5)`} strokeWidth="1.2" fill="none">
          <path d="M130 202h-16" />
          <path d="M170 202h-16" />
          <path d="M172 190V122" strokeDasharray="3 3" />
        </g>

        {/* RAM */}
        <text x="320" y="24" textAnchor="middle" fontSize="8.5" fill="#fff">DUAL-PORT RAM</text>
        <text x="320" y="36" textAnchor="middle" fontSize="7.5" fill={DIM}>16 × DATA_WIDTH · {count}/16 used</text>
        {Array.from({ length: DEPTH }, (_, a) => {
          const x = 256 + (a % 4) * 34;
          const y = 46 + Math.floor(a / 4) * 30;
          const isW = a === wa;
          const isR = a === ra;
          return (
            <g key={a}>
              <rect x={x} y={y} width="28" height="24" rx="4" fill={occupied(a) ? `rgb(${CYAN} / 0.32)` : '#0c111f'} stroke={isW ? `rgb(${CYAN})` : isR ? `rgb(${VIOLET})` : EDGE} strokeWidth={isW || isR ? 1.8 : 0.8} />
              <text x={x + 14} y={y + 15} textAnchor="middle" fontSize="7.5" fill={occupied(a) ? '#fff' : DIM}>{a.toString(16).toUpperCase()}</text>
            </g>
          );
        })}
        <text x="320" y="180" textAnchor="middle" fontSize="8" fill={DIM}>
          <tspan fill={`rgb(${CYAN})`}>□ waddr</tspan>{'   '}<tspan fill={`rgb(${VIOLET})`}>□ raddr</tspan>
        </text>
        <g stroke="rgba(130,150,200,0.35)" strokeWidth="1.2" fill="none">
          <path d="M114 81H250V58H256" strokeDasharray="2 3" />
          <path d="M526 81H396V58H392" strokeDasharray="2 3" />
        </g>

        {/* domain crossings */}
        <g strokeWidth="1.3" fill="none">
          <path d="M114 117H214V202H432" stroke={`rgb(${CYAN} / 0.55)`} />
          <path d="M622 117H628V250H206V202H194" stroke={`rgb(${VIOLET} / 0.55)`} />
        </g>
        <text x="320" y="197" textAnchor="middle" fontSize="7.5" fill={`rgb(${CYAN})`}>wptr gray →</text>
        <text x="320" y="246" textAnchor="middle" fontSize="7.5" fill={`rgb(${VIOLET})`}>← rptr gray</text>

        {/* read side */}
        {reg(526, 54, 'rptr · binary', bits(s.r), VIOLET)}
        {reg(526, 100, 'rptr · gray', bits(gray(s.r)), VIOLET)}
        <path d="M574 88v12" stroke={`rgb(${VIOLET} / 0.5)`} strokeWidth="1.2" />
        {flag(432, 54, 'EMPTY', empty, PINK)}
        <text x="464" y="96" textAnchor="middle" fontSize="7.5" fill={DIM}>next rgray ==</text>
        <text x="464" y="106" textAnchor="middle" fontSize="7.5" fill={DIM}>wq2</text>
        <text x="622" y="176" textAnchor="end" fontSize="7.5" fill={DIM}>wptr gray → 2-flop sync</text>
        {flop(432, 190, VIOLET)}
        {flop(472, 190, VIOLET)}
        {reg(526, 185, 'wq2 (synced)', bits(s.wq[1]), VIOLET)}
        <g stroke={`rgb(${VIOLET} / 0.5)`} strokeWidth="1.2" fill="none">
          <path d="M456 202h16" />
          <path d="M496 202h30" />
          <path d="M464 190V112" strokeDasharray="3 3" />
        </g>

        <text x="320" y="272" textAnchor="middle" fontSize="8" fill={DIM}>Gray code: one bit changes per step, so a pointer caught mid-change is off by at most one</text>

        {run && (
          <g>
            <circle r="2.8" fill={`rgb(${CYAN})`}>
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M114 117H214V202H432" />
            </circle>
            <circle r="2.8" fill={`rgb(${VIOLET})`}>
              <animateMotion dur="1.4s" begin="0.7s" repeatCount="indefinite" path="M622 117H628V250H206V202H194" />
            </circle>
          </g>
        )}
      </g>
    </svg>
  );
}
