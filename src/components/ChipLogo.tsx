/** Monogram in a package outline: a small QFP with GA on the die. */
export default function ChipLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="shrink-0">
      <g stroke="rgb(var(--signal) / 0.8)" strokeWidth="1.4" strokeLinecap="round">
        {[11, 16, 21].map((p) => (
          <path key={p} d={`M${p} 2.5v3.5M${p} 26v3.5M2.5 ${p}h3.5M26 ${p}h3.5`} />
        ))}
      </g>
      <rect x="6.5" y="6.5" width="19" height="19" rx="3" fill="#131519" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
      <text x="16" y="19.6" textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize="9" fontWeight="600" fill="#fff" letterSpacing="-0.3">GA</text>
      <circle cx="9.6" cy="9.6" r="0.9" fill="rgb(var(--signal))" />
    </svg>
  );
}
