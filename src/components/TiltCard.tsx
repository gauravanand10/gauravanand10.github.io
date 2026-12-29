/** Card surface used by every project. Quiet border that brightens on hover; no tilt. */
export default function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string; max?: number }) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-900 transition-colors duration-300 hover:border-white/[0.16] ${className}`}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
