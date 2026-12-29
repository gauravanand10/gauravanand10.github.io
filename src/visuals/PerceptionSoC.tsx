import { useEffect, useState } from 'react';

const MONO = 'JetBrains Mono Variable, JetBrains Mono, monospace';
const BOX = '#171a1f';
const EDGE = 'rgba(197,203,224,0.35)';
const DIM = 'rgba(197,203,224,0.5)';
const CYAN = '79 212 255';
const VIOLET = '143 124 255';
const PINK = '255 95 134';
const AMBER = '255 196 92';

function Block({ x, y, w, h, title, sub, color }: { x: number; y: number; w: number; h: number; title: string; sub?: string; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill={color ? `rgb(${color} / 0.08)` : BOX} stroke={color ? `rgb(${color} / 0.6)` : EDGE} />
      <text x={x + w / 2} y={y + h / 2 - (sub ? 2 : -3)} textAnchor="middle" fontSize="9" fill="#fff">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" fontSize="7.5" fill={DIM}>{sub}</text>}
    </g>
  );
}

// mini label map (stand-in for the 80×60 output) with the 8×8 ToF zones laid over it
const MX = 420;
const MY = 34;
const MW = 120;
const MH = 90;

/** Nexys 4 DDR perception system: camera / ToF / IMU sensors over SPI, INT8 U-Net, ToF fusion for per-object distance, servo and UART out. */
export default function PerceptionSoC({ className = '' }: { className?: string }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = !reduce;
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((v) => v + 1), 120);
    return () => clearInterval(id);
  }, [run]);

  // object blob position in label-map coordinates (0..1)
  const ox = 0.5 + Math.sin(t * 0.05) * 0.28;
  const oy = 0.55 + Math.cos(t * 0.037) * 0.18;
  const dist = Math.round(620 + Math.sin(t * 0.05) * 240);
  const zone = { c: Math.min(7, Math.floor(ox * 8)), r: Math.min(7, Math.floor(oy * 8)) };

  return (
    <svg viewBox="0 0 690 262" className={`h-auto w-full ${className}`} role="img" aria-label="Multi-sensor perception on an Artix-7: an ESP32-CAM and an 8 by 8 ToF node send frames over SPI; the FPGA double-buffers the camera frame, runs an INT8 U-Net on a 16 by 8 PE array to get an 80 by 60 label map, projects the ToF zones onto it to give each object a distance, reads two IMUs into a FIFO, drives a servo and streams results to a host PC over a 2 Mbaud UART">
      <g fontFamily={MONO}>
        {/* sensors */}
        <Block x={8} y={20} w={104} h={50} title="ESP32-CAM" sub="SPI 8 MHz" color={CYAN} />
        <Block x={8} y={100} w={104} h={50} title="ESP32 + ToF" sub="VL53L5CX · SPI 4 MHz" color={VIOLET} />
        <Block x={8} y={180} w={104} h={50} title="2 × MPU-6500" sub="IMU · SPI 0.5 MHz" color={AMBER} />

        {/* FPGA frame */}
        <rect x="130" y="8" width="430" height="236" rx="12" fill="none" stroke="rgba(197,203,224,0.3)" strokeDasharray="4 4" />
        <text x="140" y="257" fontSize="8" fill={DIM} letterSpacing="1">ARTIX-7 XC7A100T · NEXYS 4 DDR · 100 MHz · TIMING MET</text>

        <g stroke="rgba(130,150,200,0.35)" strokeWidth="1.3" fill="none">
          <path d="M112 45h30" />
          <path d="M112 125h30" />
          <path d="M112 205h30" />
          <path d="M246 45h18" />
          <path d="M380 45h40" />
          <path d="M480 124v20" />
          <path d="M246 125h28H300V170h100" />
          <path d="M246 205h28" />
          <path d="M440 190v15h-62" />
          <path d="M540 165h30" />
          <path d="M378 215h192" />
        </g>

        <Block x={142} y={20} w={104} h={50} title="FRAME BUF ×2" sub="160×120 grey" />
        <Block x={264} y={14} w={116} h={62} title="U-NET ACCEL" sub="16×8 PE · 12 layers" color={CYAN} />
        <text x="322" y="68" textAnchor="middle" fontSize="7.5" fill={DIM}>13.3 ms / frame</text>
        <Block x={142} y={100} w={104} h={50} title="ToF FRAME" sub="8×8 zones" />
        <Block x={142} y={180} w={104} h={50} title="IMU FIFO" sub="100 samples/s" />
        <Block x={274} y={180} w={104} h={50} title="PACKET ARBITER" sub="results ∥ IMU" />
        <rect x="400" y="144" width="140" height="46" rx="7" fill={`rgb(${PINK} / 0.08)`} stroke={`rgb(${PINK} / 0.6)`} />
        <text x="470" y="162" textAnchor="middle" fontSize="9" fill="#fff">FUSION</text>
        <text x="470" y="176" textAnchor="middle" fontSize="7.5" fill={DIM}>
          object @ <tspan fill="#fff">{dist} mm</tspan>
        </text>

        {/* label map with ToF overlay */}
        <text x={MX} y={MY - 8} fontSize="7.5" fill={DIM} letterSpacing="1">LABEL MAP + ToF 8×8</text>
        <rect x={MX} y={MY} width={MW} height={MH} rx="4" fill="#08090b" stroke={EDGE} />
        <ellipse cx={MX + ox * MW} cy={MY + oy * MH} rx="20" ry="16" fill={`rgb(${CYAN} / 0.45)`} />
        <rect x={MX + 6} y={MY + MH - 22} width="34" height="16" rx="2" fill={`rgb(${VIOLET} / 0.35)`} />
        <g stroke="rgba(197,203,224,0.18)" strokeWidth="0.7">
          {Array.from({ length: 7 }, (_, k) => (
            <g key={k}>
              <path d={`M${MX + ((k + 1) * MW) / 8} ${MY}v${MH}`} />
              <path d={`M${MX} ${MY + ((k + 1) * MH) / 8}h${MW}`} />
            </g>
          ))}
        </g>
        <rect x={MX + (zone.c * MW) / 8} y={MY + (zone.r * MH) / 8} width={MW / 8} height={MH / 8} fill="none" stroke={`rgb(${PINK})`} strokeWidth="1.4" />

        {/* outputs */}
        <Block x={570} y={140} w={112} h={50} title="SERVO PWM" sub="50 Hz" />
        <Block x={570} y={198} w={112} h={46} title="HOST PC" sub="UART 2 Mbaud" color={CYAN} />

        {run && (
          <g>
            {[0, 0.5, 1].map((b) => (
              <circle key={b} r="2.8" fill={`rgb(${CYAN})`}>
                <animateMotion dur="1.5s" begin={`${b}s`} repeatCount="indefinite" path="M112 45H264" />
              </circle>
            ))}
            <circle r="2.8" fill={`rgb(${CYAN})`}>
              <animateMotion dur="1.5s" begin="0.7s" repeatCount="indefinite" path={`M380 45H${MX}`} />
            </circle>
            <circle r="2.8" fill={`rgb(${VIOLET})`}>
              <animateMotion dur="2s" repeatCount="indefinite" path="M112 125H300V170H400" />
            </circle>
            <circle r="2.4" fill={`rgb(${AMBER})`}>
              <animateMotion dur="1s" repeatCount="indefinite" path="M112 205H274" />
            </circle>
            <rect width="5" height="5" x="-2.5" y="-2.5" fill={`rgb(${PINK})`}>
              <animateMotion dur="2s" begin="0.5s" repeatCount="indefinite" path="M440 190V205H378" />
            </rect>
            <rect width="5" height="5" x="-2.5" y="-2.5" fill={`rgb(${PINK})`}>
              <animateMotion dur="1.2s" repeatCount="indefinite" path="M378 215H570" />
            </rect>
            <rect width="5" height="5" x="-2.5" y="-2.5" fill={`rgb(${PINK})`}>
              <animateMotion dur="1.6s" repeatCount="indefinite" path="M540 165H570" />
            </rect>
          </g>
        )}
      </g>
    </svg>
  );
}
