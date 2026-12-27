import { useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import { tapeOut } from '../components/Confetti';

const BITS = [3, 2, 1, 0];
const bit = (v: number, i: number) => (v >> i) & 1;

function Switch({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      onClick={onClick}
      className={`group relative h-12 w-full max-w-[64px] rounded-xl border font-mono text-[15px] font-semibold transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.7,0.5,1)] active:scale-90 ${
        on ? 'border-lime bg-lime/15 text-lime shadow-[0_0_20px_-4px_rgb(var(--lime)/0.7)]' : 'border-line bg-ink-900/70 text-mute hover:border-white/25 hover:text-fog'
      }`}
    >
      <span className={`absolute inset-x-2 top-1.5 h-1 rounded-full transition-colors ${on ? 'bg-lime' : 'bg-white/10'}`} />
      <span className="relative top-1">{on ? 1 : 0}</span>
    </button>
  );
}

/** A 4-bit ripple-carry adder visitors can poke at: flip bits, watch the carry ripple, overflow for a tape-out. */
export default function BitPlayground() {
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [wave, setWave] = useState(0);
  const cout = useRef<HTMLSpanElement>(null);

  const sum = a + b;
  const carries = [0];
  for (let i = 0; i < 4; i++) carries.push((bit(a, i) + bit(b, i) + carries[i]) >> 1);

  const rippled = carries.slice(1).filter(Boolean).length;

  const update = (na: number, nb: number) => {
    setA(na);
    setB(nb);
    setWave((w) => w + 1);
    if (na + nb > 15 && cout.current) {
      const r = cout.current.getBoundingClientRect();
      window.setTimeout(() => tapeOut(r.left + r.width / 2, r.top + r.height / 2, 'carry out!'), 500);
    }
  };

  return (
    <section id="playground" aria-labelledby="play-title" className="relative py-16 md:py-24">
      <div className="wrap">
        <Reveal className="mb-10 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[11px] text-lime">01.b</span>
            <span className="h-px w-10 bg-gradient-to-r from-lime/70 to-transparent" />
            <span className="label">Playground</span>
          </div>
          <h2 id="play-title" className="text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] tracking-tightest">
            Flip some <span className="text-grad">bits.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-mute">
            A 4-bit ripple-carry adder running in your browser. Click the switches and watch the carry ripple through four full adders. Overflow it if you can.
          </p>
        </Reveal>

        <Reveal className="panel relative overflow-hidden p-5 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_280px]">
            <div className="grid grid-cols-[52px_repeat(4,minmax(0,1fr))] items-center gap-x-3 gap-y-3 sm:grid-cols-[72px_repeat(4,minmax(0,1fr))]">
              {/* bit index header */}
              <span />
              {BITS.map((i) => <span key={i} className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-mute">bit {i}</span>)}

              <span className="font-mono text-[12px] text-signal">A</span>
              {BITS.map((i) => (
                <div key={`a${i}`} className="flex justify-center">
                  <Switch on={!!bit(a, i)} label={`A bit ${i}`} onClick={() => update(a ^ (1 << i), b)} />
                </div>
              ))}
              <span className="font-mono text-[12px] text-volt">B</span>
              {BITS.map((i) => (
                <div key={`b${i}`} className="flex justify-center">
                  <Switch on={!!bit(b, i)} label={`B bit ${i}`} onClick={() => update(a, b ^ (1 << i))} />
                </div>
              ))}

              {/* full adders with carry chain (ripples right → left) */}
              <span className="flex flex-col items-start font-mono text-[10px] leading-tight text-mute">
                <span>c_out</span>
                <span ref={cout} className={`mt-1 h-4 w-4 rounded-full border transition-all duration-300 ${carries[4] ? 'border-spark bg-spark shadow-[0_0_14px_rgb(var(--spark))]' : 'border-line bg-ink-900'}`} />
              </span>
              {BITS.map((i) => (
                <div key={`fa${i}-${wave}`} className="relative flex justify-center">
                  <div
                    className="relative w-full max-w-[90px] rounded-xl border border-white/15 bg-ink-950/70 px-2 py-2 text-center"
                    style={{ animation: wave ? `fa-ripple 0.5s ease-out ${(i * 0.14).toFixed(2)}s both` : undefined }}
                  >
                    <span className="block font-mono text-[10px] text-mute">FA{i}</span>
                    <span className="block font-mono text-[9px] text-mute/70">c{i + 1}={carries[i + 1]}</span>
                    {i > 0 && (
                      <span aria-hidden className={`absolute -right-3 top-1/2 h-px w-3 transition-colors ${carries[i] ? 'bg-amber' : 'bg-white/15'}`} />
                    )}
                  </div>
                </div>
              ))}

              <span className="font-mono text-[12px] text-lime">S</span>
              {BITS.map((i) => (
                <div key={`s${i}-${wave}`} className="flex justify-center">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-full border font-mono text-[14px] font-semibold ${bit(sum, i) ? 'border-lime bg-lime text-ink-950 shadow-[0_0_18px_rgb(var(--lime)/0.8)]' : 'border-line bg-ink-900 text-mute'} ${wave ? 'pop' : ''}`}
                    style={{ animationDelay: `${0.1 + i * 0.14}s` }}
                  >
                    {bit(sum, i)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-ink-950/60 p-5">
              <div aria-live="polite">
                <p className="label !text-[10px]">result</p>
                <p className="mt-2 font-display text-[clamp(2.2rem,5vw,3.2rem)] font-bold leading-none text-white">
                  <span className="text-signal">{a}</span> <span className="text-mute">+</span> <span className="text-volt">{b}</span> <span className="text-mute">=</span>{' '}
                  <span className={sum > 15 ? 'text-spark' : 'text-lime'}>{sum}</span>
                </p>
                <p className="mt-3 font-mono text-[12px] text-mute">
                  0x{a.toString(16).toUpperCase()} + 0x{b.toString(16).toUpperCase()} = 0x{sum.toString(16).toUpperCase()}
                </p>
                <p className="mt-1 font-mono text-[12px] text-mute">
                  {sum.toString(2).padStart(5, '0').replace(/^(\d)/, '$1·')} <span className="text-mute/60">(c_out·sum)</span>
                </p>
                <p className={`mt-3 font-mono text-[11px] uppercase tracking-[0.12em] ${sum > 15 ? 'text-spark' : 'text-mute/70'}`}>
                  {sum > 15 ? 'overflow: carry out is high' : `${rippled} carr${rippled === 1 ? 'y' : 'ies'} rippled`}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn-ghost !px-3 !py-2 !text-[11px]" onClick={() => update((Math.random() * 16) | 0, (Math.random() * 16) | 0)}>Random</button>
                <button type="button" className="btn-ghost !px-3 !py-2 !text-[11px]" onClick={() => update(15, 15)}>Max out</button>
                <button type="button" className="btn-ghost !px-3 !py-2 !text-[11px]" onClick={() => update(0, 0)}>Reset</button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
