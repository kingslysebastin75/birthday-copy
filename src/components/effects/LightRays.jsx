/** Slow-rotating volumetric light rays — cinematic, very subtle. */
export default function LightRays({ intensity = 0.7, className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="rays" style={{ opacity: intensity }} />
    </div>
  )
}