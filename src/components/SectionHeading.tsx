import Reveal from './Reveal';

export default function SectionHeading({
  index,
  kicker,
  title,
  lead,
  align = 'left',
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'left' | 'center';
}) {
  const center = align === 'center';
  return (
    <Reveal className={`mb-10 md:mb-14 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <div className={`mb-6 flex items-center gap-3 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.16em] ${center ? 'justify-center' : ''}`}>
        <span className="text-signal">{index}</span>
        <span className="text-mute">{kicker}</span>
      </div>
      <h2 className="text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-[1.1] tracking-tightest">{title}</h2>
      {lead && <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-mute md:text-[17px]">{lead}</p>}
    </Reveal>
  );
}
