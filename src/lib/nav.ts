import { useEffect, useState } from 'react';

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'asic', label: 'ASIC flow' },
  { id: 'fpga', label: 'FPGA' },
  { id: 'embedded', label: 'Embedded' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Papers' },
  { id: 'contact', label: 'Contact' },
];

/** Which home-page section is in the middle of the viewport. */
export function useActiveSection(onHome: boolean) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!onHome) { setActive(''); return; }
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);
  return active;
}
