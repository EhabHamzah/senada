interface GlowProgressProps {
  /** 0-100 */
  value: number;
  label?: string;
}

/** Progress bar holographic — dipakai mis. untuk indikator stok. */
export function GlowProgress({ value, label }: GlowProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 flex justify-between font-mono text-xs text-copper/80">
          <span>{label}</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 w-full overflow-hidden rounded-full bg-copper/10"
      >
        <div
          className="holo-border h-full rounded-full shadow-[0_0_10px_2px_rgba(201,131,74,0.5)] transition-all duration-700"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
