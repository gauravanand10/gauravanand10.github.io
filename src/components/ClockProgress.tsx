import { motion, useScroll, useSpring } from 'framer-motion';

/** Scroll progress drawn as a clock line: a square wave that "runs" across the top as you read. */
export default function ClockProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[6px]">
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX: x,
          background:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='6'%3E%3Cpath d='M0 5.5h4V.5h8v5h4' fill='none' stroke='%234fd4ff' stroke-width='1'/%3E%3C/svg%3E\") repeat-x, linear-gradient(90deg, rgb(var(--signal) / 0.3), rgb(var(--lime) / 0.3), rgb(var(--volt) / 0.4))",
        }}
      />
    </div>
  );
}
