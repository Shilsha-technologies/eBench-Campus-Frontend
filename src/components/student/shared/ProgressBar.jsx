const COLORS = {
  brand: "bg-[#2B7FFF]",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  slate: "bg-slate-400",
};
const SIZES = { sm: "h-1.5", md: "h-2", lg: "h-3" };

export default function ProgressBar({ value = 0, max = 100, color = "brand", size = "md", label }) {
  const pct = Math.round(Math.min(Math.max((Number(value) / max) * 100, 0), 100)) || 0;
  return (
    <div
      className={`w-full bg-[#E8F0FA] rounded-full overflow-hidden ${SIZES[size]}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={`${COLORS[color] || COLORS.brand} ${SIZES[size]} rounded-full transition-[width] duration-500 ease-out`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
