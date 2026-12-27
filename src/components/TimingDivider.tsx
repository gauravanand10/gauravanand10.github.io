const SPAN = 1600; // one repeat of the waveform, in px
const CLK = 24;
const WORD = 120;

function hexWords(seed: string, n: number) {
  let h = 2166136261;
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    for (const ch of seed + i) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    out.push(((h >>> 0) & 0xffff).toString(16).toUpperCase().padStart(4, '0'));
  }
  return out;
}

function Wave({ seed }: { seed: string }) {
  const words = hexWords(seed, SPAN / WORD);
  const clk = Array.from({ length: SPAN / CLK }, (_, i) => `M${i * CLK} 18V6H${i * CLK + CLK / 2}V18H${(i + 1) * CLK}`).join('');
  const valid = words.map((_, i) => (i % 3 === 2 ? `M${i * WORD} 66H${(i + 1) * WORD}` : `M${i * WORD} 66V54H${(i + 1) * WORD - 6}V66`)).join('');
  return (
    <g>
      <path d={clk} fill="none" stroke="rgb(var(--signal) / 0.55)" strokeWidth="1.2" />
      {words.map((w, i) => {
        const x = i * WORD;
        return (
          <g key={i}>
            <path d={`M${x} 36l5 -7H${x + WORD - 5}l5 7l-5 7H${x + 5}z`} fill={i % 3 === 2 ? 'rgb(var(--volt) / 0.04)' : 'rgb(var(--volt) / 0.12)'} stroke="rgb(var(--volt) / 0.55)" strokeWidth="1" />
            <text x={x + WORD / 2} y="39.5" textAnchor="middle" fontSize="9.5" fill={i % 3 === 2 ? 'rgba(197,203,224,0.3)' : 'rgba(255,255,255,0.75)'}>{i % 3 === 2 ? 'XXXX' : w}</text>
          </g>
        );
      })}
      <path d={valid} fill="none" stroke="rgb(var(--spark) / 0.55)" strokeWidth="1.2" />
    </g>
  );
}

/** Section break drawn as a timing diagram (clk, data bus, valid) that scrolls past like a running simulation. */
export default function TimingDivider({ from, to }: { from: string; to: string }) {
  const seed = `${from}>${to}`;
  return (
    <div aria-hidden className="relative z-10 py-6">
      <div className="wrap">
        <div className="flex items-stretch overflow-hidden rounded-xl border border-line bg-ink-950/50">
          <div className="flex shrink-0 flex-col justify-between border-r border-line px-3 py-2 font-mono text-[9.5px] leading-[24px] text-mute">
            <span className="text-signal/80">clk</span>
            <span className="text-volt/80">bus[15:0]</span>
            <span className="text-spark/80">valid</span>
          </div>
          <div className="relative min-w-0 flex-1 overflow-hidden">
            <svg width={SPAN * 2} height="74" className="timing-run block font-mono" style={{ fontFamily: 'JetBrains Mono Variable, JetBrains Mono, monospace' }}>
              <Wave seed={seed} />
              <g transform={`translate(${SPAN} 0)`}>
                <Wave seed={seed} />
              </g>
            </svg>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
          </div>
          <div className="hidden shrink-0 flex-col justify-center border-l border-line px-4 font-mono text-[9.5px] uppercase tracking-[0.14em] text-mute sm:flex">
            <span className="text-white/70">{from}</span>
            <span className="text-signal">↓ {to}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
