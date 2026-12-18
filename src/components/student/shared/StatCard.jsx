import Card from "./Card";

export default function StatCard({ label, value, icon, color = "indigo", trend, sub }) {
  const colors = {
    indigo: { bg: "bg-indigo-50", text: "text-indigo-600", icon: "text-indigo-500" },
    emerald: { bg: "bg-emerald-50", text: "text-emerald-600", icon: "text-emerald-500" },
    amber: { bg: "bg-amber-50", text: "text-amber-600", icon: "text-amber-500" },
    red: { bg: "bg-red-50", text: "text-red-600", icon: "text-red-500" },
    blue: { bg: "bg-blue-50", text: "text-blue-600", icon: "text-blue-500" },
    violet: { bg: "bg-violet-50", text: "text-violet-600", icon: "text-violet-500" },
  };

  const theme = colors[color] || colors.indigo;

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
          {trend && (
            <p className={`text-xs mt-1 ${trend.includes("+") ? "text-emerald-600" : "text-red-600"}`}>
              {trend}
            </p>
          )}
          {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
        </div>
        <div className={`w-12 h-12 rounded-xl ${theme.bg} flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
