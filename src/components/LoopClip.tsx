import type { Project } from '../data/projects';

/** Muted, looping clip (lighter than the GIF it was made from) framed like a monitor on the bench. */
export default function LoopClip({ demo, badge }: { demo: NonNullable<Project['demo']>; badge?: string }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <figure className="group/clip relative overflow-hidden rounded-xl border border-line bg-black">
      <video
        className="block aspect-[16/10] w-full object-cover [image-rendering:pixelated]"
        autoPlay={!reduce}
        loop
        muted
        playsInline
        controls={reduce}
        preload="metadata"
        poster={demo.poster}
        aria-label={demo.caption}
      >
        <source src={demo.webm} type="video/webm" />
        <source src={demo.mp4} type="video/mp4" />
      </video>
      {/* scanlines */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.22)_0px,rgba(0,0,0,0.22)_1px,transparent_1px,transparent_3px)] opacity-60" />
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-md border border-white/10 bg-black/60 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/90 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-spark pulse" />
        {badge ?? 'live'}
      </div>
      <figcaption className="border-t border-line bg-ink-950/80 px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-mute">{demo.caption}</figcaption>
    </figure>
  );
}
