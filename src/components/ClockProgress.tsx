import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin reading-progress line along the top of the page. */
export default function ClockProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX: x,
          background: 'rgb(var(--signal) / 0.85)',
        }}
      />
    </div>
  );
}
