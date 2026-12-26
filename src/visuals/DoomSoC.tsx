const MONO = 'JetBrains Mono Variable, JetBrains Mono, monospace';
const BOX = '#0e1322';
const EDGE = 'rgba(197,203,224,0.35)';
const DIM = 'rgba(197,203,224,0.5)';
const CYAN = '79 212 255';
const VIOLET = '143 124 255';
const PINK = '255 95 134';

const CHAIN = [
  ['AXI', 'DMA'],
  ['ASYNC', 'FIFO'],
  ['LINE', 'BUF'],
  ['3×', 'SCALE'],
  ['PALETTE', 'LUT'],
  ['YCbCr', '4:2:2'],
  ['ADV', '7511'],
];
const CX = (i: number) => 208 + i * 60;

function Block({ x, y, w, h, lines, color, sub }: { x: number; y: number; w: number; h: number; lines: string[]; color?: string; sub?: string }) {
  const mid = y + h / 2 - (lines.length - 1) * 6.5 - (sub ? 5 : 0);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill={color ? `rgb(${color} / 0.08)` : BOX} stroke={color ? `rgb(${color} / 0.6)` : EDGE} />
      {lines.map((l, i) => (
        <text key={l} x={x + w / 2} y={mid + i * 13 + 3.5} textAnchor="middle" fontSize="9.5" fill="#fff">{l}</text>
      ))}
      {sub && <text x={x + w / 2} y={mid + lines.length * 13 + 3} textAnchor="middle" fontSize="7.5" fill={DIM}>{sub}</text>}
    </g>
  );
}

/** KC705 DOOM SoC: MicroBlaze + LMB BRAM render a frame, it is presented to DDR3, and the custom video RTL scans it out to 720p HDMI. */
export default function DoomSoC({ className = '' }: { className?: string }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = !reduce;
  return (
    <svg viewBox="0 0 640 250" className={`h-auto w-full ${className}`} role="img" aria-label="KC705 DOOM system: a MicroBlaze CPU renders each frame in LMB block RAM, copies it through an AXI SmartConnect into DDR3, and a custom video pipeline (AXI DMA, async FIFO, line buffer, 3x scaler, palette, YCbCr 4:2:2, ADV7511) sends it to a 1280 by 720 HDMI monitor">
      <g fontFamily={MONO}>
        {/* CPU side */}
        <Block x={10} y={14} w={112} h={62} lines={['MICROBLAZE']} sub="v11 · 100 MHz" color={CYAN} />
        <Block x={10} y={92} w={112} h={54} lines={['LMB BRAM']} sub="128 KiB · renderer" />
        <Block x={10} y={162} w={112} h={46} lines={['2D BLITTER']} sub="custom AXI IP" />
        <path d="M66 76v16" stroke={`rgb(${CYAN} / 0.5)`} strokeWidth="1.4" />
        {run && (
          <rect x="16" y="98" width="100" height="42" rx="5" fill={`rgb(${CYAN} / 0.0)`}>
            <animate attributeName="fill" values={`rgb(${CYAN} / 0);rgb(${CYAN} / 0.22);rgb(${CYAN} / 0)`} dur="2.1s" repeatCount="indefinite" />
          </rect>
        )}

        {/* interconnect */}
        <rect x="146" y="14" width="26" height="194" rx="6" fill={BOX} stroke={EDGE} />
        <text x="159" y="111" textAnchor="middle" fontSize="8.5" fill={DIM} transform="rotate(-90 159 111)" letterSpacing="1.5">AXI SMARTCONNECT</text>
        <g stroke="rgba(130,150,200,0.35)" strokeWidth="1.3" fill="none">
          <path d="M122 45h24" />
          <path d="M122 185h24" />
          <path d="M172 50h28" />
          <path d="M172 150h22" />
        </g>

        {/* DDR3 */}
        <rect x="200" y="14" width="128" height="78" rx="8" fill={BOX} stroke={`rgb(${VIOLET} / 0.6)`} />
        <text x="264" y="32" textAnchor="middle" fontSize="9.5" fill="#fff">MIG DDR3-1600</text>
        <text x="264" y="44" textAnchor="middle" fontSize="7.5" fill={DIM}>1 GiB · 512-bit AXI @ 200 MHz</text>
        {[0, 1].map((k) => (
          <g key={k}>
            <rect x={214 + k * 54} y="54" width="46" height="28" rx="4" fill={`rgb(${VIOLET} / 0.12)`} stroke={`rgb(${VIOLET} / 0.45)`} />
            <text x={237 + k * 54} y="72" textAnchor="middle" fontSize="8.5" fill="#fff">FB{k}</text>
            {run && (
              <rect x={214 + k * 54} y="54" width="46" height="28" rx="4" fill={`rgb(${VIOLET} / 0)`}>
                <animate attributeName="fill" values={`rgb(${VIOLET} / 0);rgb(${VIOLET} / 0.35);rgb(${VIOLET} / 0)`} dur="4.2s" begin={`${k * 2.1}s`} repeatCount="indefinite" />
              </rect>
            )}
          </g>
        ))}

        {/* video system frame */}
        <rect x="194" y="112" width="440" height="96" rx="10" fill="none" stroke={`rgb(${PINK} / 0.45)`} strokeDasharray="4 4" />
        <text x="268" y="128" fontSize="8" fill={`rgb(${PINK})`} letterSpacing="1">KC705_VIDEO_SYSTEM · CUSTOM RTL · 74.25 MHz PIXEL CLK</text>
        <g stroke="rgba(130,150,200,0.35)" strokeWidth="1.2" fill="none">
          {CHAIN.slice(0, -1).map((_, i) => <path key={i} d={`M${CX(i) + 52} 165h8`} />)}
          <path d="M237 92v50" />
          <path d={`M${CX(6) + 26} 142V100H560V96`} />
        </g>
        {CHAIN.map((l, i) => <Block key={i} x={CX(i)} y={142} w={52} h={46} lines={l} color={i === 0 || i === 6 ? PINK : undefined} />)}

        {/* monitor */}
        <rect x="350" y="14" width="284" height="82" rx="8" fill="#05070d" stroke={EDGE} />
        <text x="362" y="30" fontSize="8" fill={DIM} letterSpacing="1.2">HDMI · 1280×720p60</text>
        <rect x="420" y="36" width="144" height="54" rx="2" fill={`rgb(${PINK} / 0.08)`} stroke={`rgb(${PINK} / 0.35)`} />
        <text x="372" y="56" fontSize="8" fill={DIM}>3× scaled</text>
        <text x="372" y="68" fontSize="8" fill={DIM}>centred</text>
        <text x="600" y="58" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">47.6</text>
        <text x="600" y="72" textAnchor="middle" fontSize="7.5" fill={DIM}>FPS timedemo</text>
        {/* stylised corridor in the frame */}
        <g stroke={`rgb(${PINK} / 0.5)`} strokeWidth="1" fill="none">
          <path d="M420 36l44 18h56l44-18M420 90l44-18h56l44 18M464 54v18M520 54v18" />
        </g>
        {run && (
          <rect x="420" y="36" width="144" height="2" fill={`rgb(${PINK} / 0.7)`}>
            <animate attributeName="y" values="36;88" dur="1.4s" repeatCount="indefinite" />
          </rect>
        )}

        {/* captions */}
        <text x="10" y="232" fontSize="8.5" fill={DIM}>CPU renders into BRAM → presents to DDR3 → video RTL scans out without touching the CPU</text>
        <text x="10" y="245" fontSize="8" fill="rgba(197,203,224,0.35)">post-route: WNS +0.177 ns · WHS +0.041 ns · 13.0 % LUTs · 2.99 W</text>

        {run && (
          <g>
            {/* present: CPU → SmartConnect → DDR */}
            <circle r="3" fill={`rgb(${CYAN})`}>
              <animateMotion dur="2.1s" repeatCount="indefinite" path="M122 45H159V50H200V68H214" />
            </circle>
            {/* blitter traffic */}
            <circle r="2.4" fill={`rgb(${CYAN} / 0.7)`}>
              <animateMotion dur="2.8s" begin="0.7s" repeatCount="indefinite" path="M122 185H159V50H200" />
            </circle>
            {/* scan-out: DDR → DMA → chain → monitor */}
            {[0, 0.35, 0.7, 1.05].map((b) => (
              <rect key={b} width="5" height="5" x="-2.5" y="-2.5" fill={`rgb(${PINK})`}>
                <animateMotion dur="2.8s" begin={`${b}s`} repeatCount="indefinite" path={`M237 82V165H${CX(6) + 26}V100H560V90`} />
              </rect>
            ))}
          </g>
        )}
      </g>
    </svg>
  );
}
