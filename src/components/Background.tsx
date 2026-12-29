/** Quiet fixed backdrop: a soft light at the top and a faint dot grid that fades out. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(1100px 520px at 70% -12%, rgb(var(--signal) / 0.07), transparent 65%)' }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, transparent 55%)',
          maskImage: 'linear-gradient(to bottom, #000 0%, transparent 55%)',
        }}
      />
    </div>
  );
}
