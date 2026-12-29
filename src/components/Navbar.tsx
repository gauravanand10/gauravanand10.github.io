import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ChipLogo from './ChipLogo';
import { GitHubIcon, DocIcon } from './Icons';
import { profile, asset } from '../data/profile';
import { NAV, useActiveSection } from '../lib/nav';

/** Top bar for screens below xl; on desktop the Sidebar takes over. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === '/' || pathname === '';
  const active = useActiveSection(onHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const resumeHref = profile.resume.available ? asset(profile.resume.path) : '/#resume';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 xl:hidden ${open ? 'border-line bg-ink-950' : scrolled ? 'border-line bg-ink-950/90 backdrop-blur-md' : 'border-transparent bg-transparent'}`}>
      <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Gaurav Anand — home">
          <ChipLogo size={28} />
          <span className="text-[15px] font-semibold tracking-tight text-white">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <Link
                to={`/#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={`rounded-md px-2.5 py-1.5 text-[13.5px] transition-colors ${active === n.id ? 'bg-white/[0.06] text-white' : 'text-mute hover:text-white'}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <a href={resumeHref} {...(profile.resume.available ? { target: '_blank', rel: 'noreferrer' } : {})} className="btn-primary !px-3.5 !py-2 !text-[13px]">
            <DocIcon /> Resume
          </a>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-[1.5px] w-4 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-line bg-ink-950 px-4 pb-8 pt-2 lg:hidden"
          >
            <ul className="divide-y divide-line">
              {NAV.map((n, i) => (
                <li key={n.id}>
                  <Link to={`/#${n.id}`} onClick={() => setOpen(false)} className="flex items-center gap-4 py-4 text-[17px] text-white">
                    <span className="w-6 font-mono text-[11px] text-mute">{String(i + 1).padStart(2, '0')}</span>
                    <span>{n.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost justify-center"><GitHubIcon /> GitHub</a>
              <a href={resumeHref} onClick={() => setOpen(false)} className="btn-primary justify-center"><DocIcon /> Resume</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
