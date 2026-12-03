import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { publications } from '../data/publications';
import { ArrowUpRight } from '../components/Icons';

const STATUS = {
  accepted: 'border-volt/40 bg-volt/10 text-volt',
  presented: 'border-signal/40 bg-signal/10 text-signal',
  published: 'border-signal/50 bg-signal/15 text-signal',
};

export default function Publications() {
  return (
    <section id="publications" aria-labelledby="pubs-title" className="relative py-28 md:py-32">
      <div className="wrap">
        <SectionHeading
          index="06.b"
          kicker="Publications"
          title={<span id="pubs-title">Papers &amp; <span className="text-grad">publications.</span></span>}
          lead="Conference papers on hardware architecture, FPGA acceleration and semiconductor inspection."
        />
        <ol className="grid gap-4">
          {publications.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <li className="panel group relative grid gap-5 p-6 transition-colors hover:border-white/20 sm:p-8 md:grid-cols-[64px_1fr_auto] md:items-start">
                <span className="font-mono text-[12px] text-signal">P.{String(publications.length - i).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h3 className="text-[clamp(1.05rem,2vw,1.35rem)] font-semibold leading-snug tracking-tight text-white">
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noreferrer" className="hover:text-signal">{p.title}</a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className={p.role === 'First Author' ? 'text-white' : 'text-fog/80'}>{p.role}</span>
                    <span className="text-white/20">•</span>
                    {p.venueUrl ? (
                      <a href={p.venueUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-signal hover:underline">
                        {p.venue} <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-signal">{p.venue}</span>
                    )}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.topics.map((t) => <li key={t} className="chip">{t}</li>)}
                  </ul>
                </div>
                <span className={`justify-self-start whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] md:justify-self-end ${STATUS[p.status]}`}>
                  {p.statusLabel}
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
