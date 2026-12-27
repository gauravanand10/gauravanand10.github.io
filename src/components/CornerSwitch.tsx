import { useEffect, useState } from 'react';

type Corner = 'tt' | 'ff' | 'ss';
const CORNERS: { k: Corner; label: string; hint: string; dot: string }[] = [
  { k: 'tt', label: 'TT', hint: 'Typical corner · cyan + violet', dot: '#4fd4ff' },
  { k: 'ff', label: 'FF', hint: 'Fast-fast corner · hot orange + magenta', dot: '#ff8a3d' },
  { k: 'ss', label: 'SS', hint: 'Slow-slow corner · cool mint', dot: '#5cffb0' },
];

const read = (): Corner => {
  try {
    const v = localStorage.getItem('corner');
    return v === 'ff' || v === 'ss' ? v : 'tt';
  } catch {
    return 'tt';
  }
};

/** Re-theme the whole site by "running it at a different process corner". */
export default function CornerSwitch({ className = '' }: { className?: string }) {
  const [c, setC] = useState<Corner>(read);

  useEffect(() => {
    const root = document.documentElement;
    if (c === 'tt') root.removeAttribute('data-corner');
    else root.setAttribute('data-corner', c);
    try { localStorage.setItem('corner', c); } catch { /* private mode */ }
  }, [c]);

  return (
    <div role="radiogroup" aria-label="Colour theme (process corner)" className={`flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-0.5 font-mono text-[10.5px] ${className}`}>
      {CORNERS.map((x) => (
        <button
          key={x.k}
          type="button"
          role="radio"
          aria-checked={c === x.k}
          title={x.hint}
          onClick={() => setC(x.k)}
          className={`flex items-center gap-1 rounded-full px-2 py-1.5 transition-all duration-300 ${c === x.k ? 'bg-white/10 text-white' : 'text-mute hover:text-white'}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full transition-transform ${c === x.k ? 'scale-125' : ''}`} style={{ background: x.dot, boxShadow: c === x.k ? `0 0 8px ${x.dot}` : 'none' }} />
          {x.label}
        </button>
      ))}
    </div>
  );
}
