/**
 * The House of Tattersall emblem on its own, used sparingly as a divider.
 * Replaced the knot mark on 30 December 2026 when the logo changed.
 */

export function EmblemMark({ className = "h-8" }: { className?: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/images/emblem.png"
      alt=""
      aria-hidden="true"
      width={500}
      height={844}
      className={`w-auto opacity-70 ${className}`}
    />
  );
}

export function EmblemRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 ${className}`} role="presentation">
      <span className="h-px flex-1 bg-[var(--rule)]" />
      <EmblemMark className="h-9" />
      <span className="h-px flex-1 bg-[var(--rule)]" />
    </div>
  );
}
