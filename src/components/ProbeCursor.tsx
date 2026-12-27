import { useEffect, useRef, useState } from 'react';

/** A logic-probe ring that trails the pointer and reads HIGH over anything clickable. Mouse / trackpad only. */
export default function ProbeCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [high, setHigh] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setOn(true);
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      if (ring.current) ring.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as HTMLElement | null;
      setHigh(!!t?.closest('a, button, [role="radio"], input, label, video'));
    };
    const leave = () => { tx = -100; ty = -100; };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  if (!on) return null;
  return (
    <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[70]">
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200 ease-out ${
          high ? 'h-11 w-11 border-lime bg-lime/10 shadow-[0_0_18px_rgb(var(--lime)/0.5)]' : 'h-7 w-7 border-signal/60'
        }`}
      />
      <span className={`absolute left-4 top-3 whitespace-nowrap rounded bg-ink-950/80 px-1 font-mono text-[9px] transition-opacity duration-200 ${high ? 'text-lime opacity-100' : 'opacity-0'}`}>1 · HIGH</span>
    </div>
  );
}
