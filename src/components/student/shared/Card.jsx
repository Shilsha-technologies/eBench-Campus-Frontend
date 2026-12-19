export default function Card({ children, className = "", hover = false, as: Tag = "div", ...rest }) {
  return (
    <Tag
      className={`bg-white rounded-2xl border border-[#E2EDF8] ${
        hover ? "hover:border-[#B9D4F3] transition-colors" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ title, description, action, className = "" }) {
  return (
    <div className={`flex items-start justify-between gap-3 px-5 pt-5 ${className}`}>
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold text-[#0F2744]">{title}</h2>
        {description && <p className="text-sm text-slate-500 mt-0.5">{description}</p>}
      </div>
      {action}
    </div>
  );
}
