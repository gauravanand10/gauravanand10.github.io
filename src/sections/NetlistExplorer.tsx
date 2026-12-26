import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, type Project, type Track } from '../data/projects';
import Reveal from '../components/Reveal';

const FILTERS: { key: Track | 'all'; label: string; net: string }[] = [
  { key: 'all', label: 'All', net: 'top' },
  { key: 'vlsi', label: 'VLSI / ASIC', net: 'u_vlsi' },
  { key: 'fpga', label: 'FPGA', net: 'u_fpga' },
  { key: 'embedded', label: 'Embedded', net: 'u_embedded' },
];

const inst = (p: Project) => `u_${p.slug.replace(/-/g, '_')}`;

function Cell({ p }: { p: Project }) {
  const h = p.highlights[0];
  return (
    <Link
      to={`/projects/${p.slug}`}
      className="logic-cell group relative flex h-full flex-col rounded-xl border border-line bg-ink-900/70 p-4 pb-9 transition-colors duration-300 hover:border-signal/50 hover:bg-ink-850 focus-visible:border-signal"
    >
      {/* pins */}
      <span aria-hidden className="absolute -left-[5px] top-1/3 flex flex-col gap-2">
        {[0, 1, 2].map((i) => <span key={i} className="block h-px w-[9px] bg-white/25 transition-colors group-hover:bg-signal" />)}
      </span>
      <span aria-hidden className="absolute -right-[5px] top-1/3 flex flex-col gap-2">
        {[0, 1].map((i) => <span key={i} className="block h-px w-[9px] bg-white/25 transition-colors group-hover:bg-volt" />)}
      </span>
      <span className="font-mono text-[10px] text-signal/80">{inst(p)}</span>
      <span className="mt-2 font-display text-[17px] font-semibold leading-tight text-white">{p.title}</span>
      <span className="mt-1 text-[12.5px] leading-snug text-mute">{p.subtitle}</span>
      {h && (
        <span className="mt-auto pt-4 font-mono text-[10.5px] text-fog/80">
          <span className="text-mute">{h.label}: </span>
          <span className="text-white">{h.value}</span>
        </span>
      )}
      <span aria-hidden className="cell-trace absolute inset-x-3 bottom-3 h-[12px] opacity-30 transition-opacity duration-300 group-hover:opacity-100" />
    </Link>
  );
}

/** Every project as an instance in a netlist; pick a module to filter. */
export default function NetlistExplorer() {
  const [f, setF] = useState<Track | 'all'>('all');
  const shown = projects.filter((p) => f === 'all' || p.tracks.includes(f));
  return (
    <section id="netlist" aria-labelledby="netlist-title" className="relative py-20 md:py-28">
      <div className="wrap">
        <Reveal className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[11px] text-signal">02.c</span>
              <span className="h-px w-10 bg-gradient-to-r from-signal/70 to-transparent" />
              <span className="label">Netlist · all projects</span>
            </div>
            <h3 id="netlist-title" className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.05] tracking-tightest">Every build, as an instance.</h3>
          </div>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {FILTERS.map((x) => (
              <button
                key={x.key}
                type="button"
                aria-pressed={f === x.key}
                onClick={() => setF(x.key)}
                className={`rounded-lg border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${f === x.key ? 'border-signal bg-signal/10 text-white' : 'border-line text-mute hover:border-white/20 hover:text-fog'}`}
              >
                <span className="mr-1.5 text-signal/70">{x.net}</span>
                {x.label}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="mb-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute" aria-live="polite">
          // report_hierarchy · <span className="text-white">{shown.length}</span> instance{shown.length === 1 ? '' : 's'}
        </p>

        <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <Cell p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
