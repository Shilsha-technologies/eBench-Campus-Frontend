export default function Badge({ status, variant = "default" }) {
  const variants = {
    default: {
      Completed: "bg-emerald-100 text-emerald-700",
      Pending: "bg-amber-100 text-amber-700",
      InProgress: "bg-blue-100 text-blue-700",
      Failed: "bg-red-100 text-red-700",
      Expired: "bg-slate-100 text-slate-600",
      Upcoming: "bg-indigo-100 text-indigo-700",
      Eligible: "bg-green-100 text-green-700",
      "Not Eligible": "bg-slate-100 text-slate-600",
      Active: "bg-emerald-100 text-emerald-700",
      Inactive: "bg-slate-100 text-slate-600",
    },
    outline: {
      Completed: "border border-emerald-300 text-emerald-700 bg-emerald-50",
      Pending: "border border-amber-300 text-amber-700 bg-amber-50",
      InProgress: "border border-blue-300 text-blue-700 bg-blue-50",
      Failed: "border border-red-300 text-red-700 bg-red-50",
      Expired: "border border-slate-300 text-slate-600 bg-slate-50",
      Upcoming: "border border-indigo-300 text-indigo-700 bg-indigo-50",
    }
  };

  const style = variants[variant]?.[status] || variants.default[status] || "bg-slate-100 text-slate-600";

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${style}`}>
      {status}
    </span>
  );
}
