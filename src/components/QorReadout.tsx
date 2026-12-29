import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const ROWS = [
  { label: 'DOOM timedemo', value: 47.6, dec: 1, unit: 'FPS', note: 'measured on the KC705', to: '/projects/doom-kc705' },
  { label: 'ATPG test coverage', value: 99.94, dec: 2, unit: '%', note: 'Sobel accelerator, Modus', to: '/projects/sobel-systolic-accelerator' },
  { label: 'INT8 MACs per cycle', value: 512, dec: 0, unit: '', note: 'YOLOv4-tiny PE array', to: '/projects/yolov4-tiny-zcu104' },
  { label: 'Worst slack @ 10 ns', value: 6.522, dec: 3, unit: 'ns', note: 'Sobel accelerator, Genus', to: '/projects/sobel-systolic-accelerator', sign: '+' },
];

/** Headline numbers from the project reports, as a four-column key-figures strip. Counts up once on load. */
export default function QorReadout() {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [k, setK] = useState(reduce ? 1 : 0);
  const started = useRef(false);

  useEffect(() => {
    if (reduce || started.current) return;
    started.current = true;
    const t0 = performance.now() + 500;
    let raf = 0;
    const tick = (t: number) => {
      const x = Math.max(0, Math.min(1, (t - t0) / 1200));
      setK(1 - Math.pow(1 - x, 3));
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <div>
      <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute">
        <span className="text-signal">$ report_qor</span> · key figures from the project reports
      </p>
      <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4" style={{ gap: 1 }}>
        {ROWS.map((r) => (
          <li key={r.label} className="bg-ink-900">
            <Link to={r.to} className="group block h-full px-5 py-5 transition-colors hover:bg-ink-850">
              <span className="block text-[12.5px] text-mute">{r.label}</span>
              <span className="mt-2 block text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tabular-nums tracking-tight text-white">
                {r.sign ?? ''}{(r.value * k).toFixed(r.dec)}
                {r.unit && <span className="ml-1 text-[0.55em] font-medium text-mute">{r.unit}</span>}
              </span>
              <span className="mt-1 block text-[12px] text-mute/80 group-hover:text-mute">{r.note} →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
