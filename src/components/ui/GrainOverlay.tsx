/** Faint film-grain texture for dark sections — pure CSS, no image request. */
export function GrainOverlay({ className }: { className?: string }) {
  return <div className={`grain-overlay ${className ?? ""}`} aria-hidden="true" />;
}
