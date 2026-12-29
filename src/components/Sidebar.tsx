import { Link, useLocation } from 'react-router-dom';
import ChipLogo from './ChipLogo';
import { DocIcon, GitHubIcon } from './Icons';
import { profile, asset } from '../data/profile';
import { NAV, useActiveSection } from '../lib/nav';

/**
 * Desktop shell (xl and up): a fixed side panel with identity, a section index
 * drawn as a bus with one pin per section, and the main links.
 */
export default function Sidebar() {
  const { pathname } = useLocation();
  const onHome = pathname === '/' || pathname === '';
  const active = useActiveSection(onHome);
  const resumeHref = profile.resume.available ? asset(profile.resume.path) : '/#resume';

  return (
    <aside aria-label="Site" className="fixed inset-y-0 left-0 z-40 hidden w-[300px] flex-col border-r border-line bg-ink-950/95 xl:flex">
      <div className="flex h-full flex-col overflow-y-auto px-8 py-9">
        <Link to="/" className="flex items-center gap-3" aria-label="Gaurav Anand — home">
          <ChipLogo size={34} />
          <span>
            <span className="block text-[15px] font-semibold tracking-tight text-white">{profile.name}</span>
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">VLSI · RTL · FPGA</span>
          </span>
        </Link>

        <p className="mt-7 text-[14px] leading-relaxed text-mute">
          {profile.education.degree.replace('B.Tech — ', 'B.Tech in ')} student at Thapar Institute. I design and verify digital hardware, then bring it up on real boards.
        </p>

        <div className="mt-6 rounded-xl border border-line bg-ink-900 p-4">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" /> Now
          </p>
          <p className="mt-2 text-[13.5px] font-medium leading-snug text-white">{profile.now.title}</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-mute">5-stage RV32I core, modelled in Gem5</p>
        </div>

        <nav aria-label="Sections" className="mt-9">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute/80">Index</p>
          <ul className="relative">
            <span aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-line" />
            {NAV.map((n, i) => {
              const on = active === n.id;
              return (
                <li key={n.id}>
                  <Link
                    to={`/#${n.id}`}
                    aria-current={on ? 'true' : undefined}
                    className={`group relative flex items-center gap-4 py-[7px] text-[14px] transition-colors ${on ? 'text-white' : 'text-mute hover:text-white'}`}
                  >
                    <span
                      aria-hidden
                      className={`relative z-10 h-[11px] w-[11px] rounded-[3px] border transition-colors ${
                        on ? 'border-signal bg-signal' : 'border-white/20 bg-ink-950 group-hover:border-white/50'
                      }`}
                    />
                    <span className="w-6 font-mono text-[10.5px] text-mute/70">{String(i + 1).padStart(2, '0')}</span>
                    <span>{n.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto pt-10">
          <div className="grid grid-cols-2 gap-2">
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost justify-center !px-3 !text-[13px]">
              <GitHubIcon /> GitHub
            </a>
            <a href={resumeHref} {...(profile.resume.available ? { target: '_blank', rel: 'noreferrer' } : {})} className="btn-primary justify-center !px-3 !text-[13px]">
              <DocIcon /> Resume
            </a>
          </div>
          <div className="mt-5 flex items-center gap-4 text-[13px] text-mute">
            <a className="hover:text-white" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:text-white" href={profile.links.email}>Email</a>
          </div>
        </div>
      </div>
    </aside>
  );
}
