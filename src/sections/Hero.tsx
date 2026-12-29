import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SiliconDie from '../visuals/SiliconDie';
import { Arrow, ArrowUpRight, GitHubIcon } from '../components/Icons';
import { profile } from '../data/profile';
import QorReadout from '../components/QorReadout';

const ease = [0.2, 0.7, 0.2, 1] as const;
const up = (d: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease } });

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative pb-16 pt-28 md:pb-20 md:pt-32 xl:pt-20">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <motion.p {...up(0)} className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-900 px-3 py-1 text-[12.5px] text-mute xl:hidden">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              Now: {profile.now.title}
            </motion.p>

            <motion.h1 {...up(0.06)} id="hero-title" className="mt-6 xl:mt-0 text-[clamp(2.4rem,6.4vw,4.1rem)] font-semibold leading-[1.04] tracking-tightest">
              <span className="sr-only">{profile.name}: </span>
              Digital hardware,<br />
              <span className="text-grad">from RTL to silicon to board.</span>
            </motion.h1>

            <motion.p {...up(0.14)} className="mt-6 max-w-[36rem] text-[17px] leading-relaxed text-mute">
              I'm Gaurav, a B.Tech VLSI Design student at Thapar Institute. I write and verify RTL, take designs through synthesis, DFT and place-and-route, and bring FPGA systems up on real hardware.
            </motion.p>

            <motion.div {...up(0.22)} className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/#projects" className="btn-primary">
                View projects <Arrow />
              </Link>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost">
                <GitHubIcon /> GitHub <ArrowUpRight />
              </a>
            </motion.div>

            <motion.dl {...up(0.3)} className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-5 text-[13px]">
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">Focus</dt>
                <dd className="mt-1.5 text-fog">RTL · DV · ASIC · FPGA</dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">Studying</dt>
                <dd className="mt-1.5 text-fog">B.Tech VLSI · TIET</dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">Member</dt>
                <dd className="mt-1.5">
                  <a className="text-fog hover:text-white" href={profile.org.url} target="_blank" rel="noreferrer">@{profile.org.name}</a>
                </dd>
              </div>
            </motion.dl>
          </div>

          <motion.figure initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.2 }} className="relative">
            <SiliconDie />
          </motion.figure>
        </div>

        <motion.div {...up(0.4)} className="mt-14">
          <QorReadout />
        </motion.div>
      </div>
    </section>
  );
}
