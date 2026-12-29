import { useEffect, useState } from 'react';

const MONO = 'JetBrains Mono Variable, JetBrains Mono, monospace';
const BOX = '#171a1f';
const EDGE = 'rgba(197,203,224,0.35)';
const DIM = 'rgba(197,203,224,0.5)';
const CYAN = '79 212 255';
const VIOLET = '143 124 255';
const PINK = '255 95 134';

// 32 output channels across, 16 input channels down: 512 INT8 MACs per cycle
const COLS = 32;
const ROWS = 16;
const CELL = 8;
const GAP = 1.2;
const AX = 300;
const AY = 92;
const AW = COLS * (CELL + GAP) - GAP;
const AH = ROWS * (CELL + GAP) - GAP;

/** YOLOv4-tiny INT8 engine on the ZCU104: descriptors and weights from DDR, 8-row line buffer, 32×16 PE array, epilogue, writer. */
export default function YoloAccel({ className = '' }: { className?: string }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = !reduce;
  const [layer, setLayer] = useState(0);

  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setLayer((l) => (l + 1) % 21), 1600);
    return () => clearInterval(id);
  }, [run]);

  return (
    <svg viewBox="0 0 700 300" className={`h-auto w-full ${className}`} role="img" aria-label="YOLOv4-tiny accelerator: the ARM writes 21 layer descriptors into DDR; for each layer the engine loads 32 output channels of weights into block RAM, streams the feature map through an 8-row line buffer into a 32 by 16 INT8 processing-element array, applies bias, leaky-ReLU and int8 rounding in the epilogue, and writes the result back to DDR">
      <g fontFamily={MONO}>
        {/* PS + DDR */}
        <rect x="10" y="14" width="104" height="58" rx="8" fill={BOX} stroke={EDGE} />
        <text x="62" y="36" textAnchor="middle" fontSize="9.5" fill="#fff">ARM A53 · PS</text>
        <text x="62" y="49" textAnchor="middle" fontSize="7.5" fill={DIM}>PetaLinux · TCP server</text>
        <text x="62" y="61" textAnchor="middle" fontSize="7.5" fill={DIM}>AXI-Lite → start</text>

        <rect x="10" y="88" width="104" height="148" rx="8" fill={BOX} stroke={`rgb(${VIOLET} / 0.6)`} />
        <text x="62" y="106" textAnchor="middle" fontSize="9.5" fill="#fff">DDR4</text>
        {[
          ['descriptors', '21 layers'],
          ['weights', 'INT8 + requant'],
          ['feature maps', '416×416 in'],
        ].map(([a, b], i) => (
          <g key={a}>
            <rect x="20" y={116 + i * 38} width="84" height="30" rx="4" fill={`rgb(${VIOLET} / 0.1)`} stroke={`rgb(${VIOLET} / 0.35)`} />
            <text x="62" y={129 + i * 38} textAnchor="middle" fontSize="8" fill="#fff">{a}</text>
            <text x="62" y={140 + i * 38} textAnchor="middle" fontSize="7.5" fill={DIM}>{b}</text>
          </g>
        ))}

        {/* AXI burst engine */}
        <rect x="132" y="14" width="24" height="222" rx="6" fill={BOX} stroke={EDGE} />
        <text x="144" y="125" textAnchor="middle" fontSize="8" fill={DIM} transform="rotate(-90 144 125)" letterSpacing="1.4">AXI BURST GEN</text>
        <g stroke="rgba(130,150,200,0.35)" strokeWidth="1.3" fill="none">
          <path d="M114 43h18" />
          <path d="M114 131h18" />
          <path d="M114 169h18" />
          <path d="M114 207h18" />
          <path d="M156 43h18" />
          <path d="M156 160h18" />
        </g>

        {/* weight loader + BRAM */}
        <rect x="174" y="14" width="106" height="58" rx="7" fill={BOX} stroke={EDGE} />
        <text x="227" y="36" textAnchor="middle" fontSize="9" fill="#fff">WEIGHT LOADER</text>
        <text x="227" y="49" textAnchor="middle" fontSize="7.5" fill={DIM}>+ descriptor fetch</text>
        <rect x={AX} y="14" width={AW} height="44" rx="7" fill={`rgb(${VIOLET} / 0.08)`} stroke={`rgb(${VIOLET} / 0.55)`} />
        <text x={AX + AW / 2} y="32" textAnchor="middle" fontSize="9" fill="#fff">WEIGHT + REQUANT BRAM</text>
        <text x={AX + AW / 2} y="45" textAnchor="middle" fontSize="7.5" fill={DIM}>one group of 32 output channels at a time</text>
        <path d="M280 36h20" stroke="rgba(130,150,200,0.35)" strokeWidth="1.3" />
        <g stroke={`rgb(${VIOLET} / 0.3)`} strokeWidth="1">
          {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${AX + 8 + k * 36} 58v${AY - 60}`} />)}
        </g>
        <text x={AX + AW / 2} y="84" textAnchor="middle" fontSize="7.5" fill={`rgb(${VIOLET})`} letterSpacing="1">32 OUT-CH ↓</text>

        {/* line buffer */}
        <rect x="174" y="92" width="106" height={AH} rx="7" fill={BOX} stroke={`rgb(${CYAN} / 0.55)`} />
        <text x="227" y="108" textAnchor="middle" fontSize="9" fill="#fff">LINE BUFFER</text>
        <text x="227" y="120" textAnchor="middle" fontSize="7.5" fill={DIM}>8 rows · maxpool fused</text>
        {Array.from({ length: 8 }, (_, r) => (
          <rect key={r} x="186" y={128 + r * 11} width="82" height="7" rx="1.5" fill={`rgb(${CYAN} / 0.18)`}>
            {run && <animate attributeName="fill" values={`rgb(${CYAN} / 0.12);rgb(${CYAN} / 0.5);rgb(${CYAN} / 0.12)`} dur="1.6s" begin={`${r * 0.2}s`} repeatCount="indefinite" />}
          </rect>
        ))}
        <text x="227" y="226" textAnchor="middle" fontSize="7.5" fill={`rgb(${CYAN})`} letterSpacing="1">16 IN-CH → ROWS</text>
        <path d="M280 165h20" stroke={`rgb(${CYAN} / 0.5)`} strokeWidth="1.3" />

        {/* PE array */}
        <g>
          {Array.from({ length: ROWS }, (_, r) =>
            Array.from({ length: COLS }, (_, c) => (
              <rect key={`${r}-${c}`} x={AX + c * (CELL + GAP)} y={AY + r * (CELL + GAP)} width={CELL} height={CELL} rx="1.5" fill="#131519" stroke={`rgb(${CYAN} / 0.22)`} strokeWidth="0.6" />
            )),
          )}
          {run &&
            Array.from({ length: COLS }, (_, c) => (
              <rect key={`w${c}`} x={AX + c * (CELL + GAP)} y={AY} width={CELL} height={AH} rx="1.5" fill={`rgb(${CYAN} / 0)`}>
                <animate attributeName="fill" values={`rgb(${CYAN} / 0);rgb(${CYAN} / 0.42);rgb(${VIOLET} / 0.18);rgb(${CYAN} / 0)`} dur="1.6s" begin={`${c * 0.04}s`} repeatCount="indefinite" />
              </rect>
            ))}
        </g>
        <text x={AX + AW / 2} y={AY + AH + 14} textAnchor="middle" fontSize="8.5" fill="#fff">32 × 16 PE ARRAY · 512 INT8 MAC / cycle</text>
        <text x={AX + AW / 2} y={AY + AH + 26} textAnchor="middle" fontSize="7.5" fill={DIM}>one kernel tap × 16-input-channel chunk per cycle</text>

        {/* epilogue + writer */}
        <g stroke="rgba(130,150,200,0.35)" strokeWidth="1.3" fill="none">
          <path d={`M${AX + AW} ${AY + 34}h12`} />
          <path d="M642 124v20" />
          <path d="M642 200v76H62v-40" />
        </g>
        <rect x="598" y="92" width="92" height="32" rx="7" fill={`rgb(${PINK} / 0.08)`} stroke={`rgb(${PINK} / 0.6)`} />
        <text x="644" y="106" textAnchor="middle" fontSize="8.5" fill="#fff">EPILOGUE</text>
        <text x="644" y="117" textAnchor="middle" fontSize="7.5" fill={DIM}>bias · leaky · int8</text>
        <rect x="598" y="144" width="92" height="56" rx="7" fill={BOX} stroke={EDGE} />
        <text x="644" y="162" textAnchor="middle" fontSize="8.5" fill="#fff">WRITER</text>
        <text x="644" y="174" textAnchor="middle" fontSize="7.5" fill={DIM}>32-ch pixels</text>
        <text x="644" y="185" textAnchor="middle" fontSize="7.5" fill={DIM}>upsample · route</text>
        <text x="644" y="196" textAnchor="middle" fontSize="7.5" fill={DIM}>fused → DDR</text>

        {/* status */}
        <text x="174" y="294" fontSize="8.5" fill={DIM}>
          layer <tspan fill="#fff">{String(layer + 1).padStart(2, '0')}</tspan>/21 · 187.5 MHz · 7.48 M cycles/frame (RTL sim) · bit-exact vs golden model
        </text>

        {run && (
          <g>
            <circle r="3" fill={`rgb(${VIOLET})`}>
              <animateMotion dur="1.6s" repeatCount="indefinite" path="M104 131H144V43H300" />
            </circle>
            {[0, 0.4, 0.8, 1.2].map((b) => (
              <circle key={b} r="2.6" fill={`rgb(${CYAN})`}>
                <animateMotion dur="1.6s" begin={`${b}s`} repeatCount="indefinite" path={`M104 207H144V160H${AX}`} />
              </circle>
            ))}
            <rect width="5" height="5" x="-2.5" y="-2.5" fill={`rgb(${PINK})`}>
              <animateMotion dur="3.2s" repeatCount="indefinite" path={`M${AX + AW} ${AY + 34}H642V172V276H62V236`} />
            </rect>
          </g>
        )}
      </g>
    </svg>
  );
}
