import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const ROWS = [
  { label: 'DOOM timedemo', value: 47.6, dec: 1, unit: 'FPS', note: 'on the KC705', to: '/projects/doom-kc705' },
  { label: 'ATPG test coverage', value: 99.94, dec: 2, unit: '%', note: 'Sobel accelerator', to: '/projects/sobel-systolic-accelerator' },
  { label: 'INT8 MACs per cycle', value: 512, dec: 0, unit: '', note: 'YOLOv4-tiny PE array', to: '/projects/yolov4-tiny-zcu104' },
  { label: 'worst slack @ 10 ns', value: 6.522, dec: 3, unit: 'ns', note: 'Sobel, Genus', to: '/projects/sobel-systolic-accelerator', sign: '+' },
];

/** A few headline numbers from the projects, printed like a QoR report and counted up once on load. */
export default function QorReadout() {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [k, setK] = useState(reduce ? 1 : 0);
  const started = useRef(false);

  useEffect(() => {
    if (reduce || started.current) return;
    started.current = true;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const x = Math.min(1, (t - t0) / 1400);
      setK(1 - Math.pow(1 - x, 3));
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    const id = window.setTimeout(() => (raf = requestAnimationFrame(tick)), 900);
    return () => { clearTimeout(id); cancelAnimationFrame(raf); };
  }, [reduce]);

  return (
    <div className="mt-6 max-w-lg overflow-hidden rounded-xl border border-line bg-ink-950/70">
      <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
        <span><span className="text-signal">$</span> report_qor</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-signal pulse" /> from project reports</span>
      </div>
      <ul className="divide-y divide-line">
        {ROWS.map((r) => (
          <li key={r.label}>
            <Link to={r.to} className="group flex items-baseline justify-between gap-3 px-4 py-2 font-mono text-[11.5px] transition-colors hover:bg-signal/5">
              <span className="text-mute group-hover:text-fog">{r.label}<span className="ml-2 hidden text-[10px] text-mute/60 sm:inline">· {r.note}</span></span>
              <span className="tabular-nums text-white">
                {r.sign ?? ''}{(r.value * k).toFixed(r.dec)}
                {r.unit && <span className="ml-1 text-mute">{r.unit}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
