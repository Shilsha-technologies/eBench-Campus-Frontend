import Card from "./Card";
import Icon from "./Icon";

const TONES = {
  brand: "bg-[#EAF3FF] text-[#2B7FFF]",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
  rose: "bg-rose-50 text-rose-600",
  slate: "bg-slate-100 text-slate-500",
};

/** `icon` is an Icon name (string) or a ready-made element. */
export default function StatCard({ label, value, sub, icon, tone = "brand", onClick }) {
  const body = (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-[#0F2744] mt-1 tabular-nums">{value}</p>
        {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
      </div>
      {icon && (
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${TONES[tone] || TONES.brand}`}>
          {typeof icon === "string" ? <Icon name={icon} className="w-5 h-5" /> : icon}
        </div>
      )}
    </div>
  );
  if (onClick) {
    return (
      <Card hover className="text-left">
        <button onClick={onClick} className="w-full text-left p-5 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7FFF]">
          {body}
        </button>
      </Card>
    );
  }
  return <Card className="p-5">{body}</Card>;
}
