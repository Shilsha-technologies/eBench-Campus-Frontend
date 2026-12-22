export default function Tabs({ tabs, value, onChange, className = "" }) {
  return (
    <div role="tablist" className={`flex gap-1 border-b border-[#E2EDF8] overflow-x-auto overflow-y-hidden ${className}`}>
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={`relative px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7FFF] rounded-t-lg ${
              active ? "text-[#2B7FFF]" : "text-slate-500 hover:text-[#0F2744]"
            }`}
          >
            {t.label}
            {t.count > 0 && (
              <span className={`ml-2 px-1.5 py-0.5 rounded-full text-[11px] ${active ? "bg-[#EAF3FF] text-[#2B7FFF]" : "bg-slate-100 text-slate-500"}`}>
                {t.count}
              </span>
            )}
            {active && <span className="absolute left-2 right-2 -bottom-px h-0.5 bg-[#2B7FFF] rounded-full" />}
          </button>
        );
      })}
    </div>
  );
}
