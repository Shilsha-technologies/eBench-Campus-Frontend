export default function Card({ children, className = "", hover = false }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${hover ? "hover:shadow-md transition-shadow" : ""} ${className}`}>
      {children}
    </div>
  );
}
