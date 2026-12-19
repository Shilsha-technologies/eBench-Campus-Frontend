import Icon from "./Icon";

/**
 * Horizontal (desktop) / vertical (mobile) stepper for the journey stages.
 * stages: [{ key, label, state: "done" | "current" | "pending" }]  (as returned by /student/journey)
 */
export function JourneyStepper({ stages = [] }) {
  return (
    <ol className="flex flex-col sm:flex-row sm:items-start gap-0">
      {stages.map((st, i) => {
        const last = i === stages.length - 1;
        const done = st.state === "done";
        const current = st.state === "current";
        return (
          <li key={st.key ?? i} className="flex sm:flex-1 sm:flex-col sm:items-center gap-3 sm:gap-2 relative">
            <div className="flex sm:flex-row items-center flex-col sm:w-full">
              {/* connector (left half) */}
              <div className={`hidden sm:block h-0.5 flex-1 ${i === 0 ? "bg-transparent" : done || current ? "bg-[#2B7FFF]" : "bg-[#D9E6F5]"}`} />
              <div
                aria-current={current ? "step" : undefined}
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm font-semibold ${
                  done
                    ? "bg-[#2B7FFF] text-white"
                    : current
                    ? "bg-white text-[#2B7FFF] ring-2 ring-[#2B7FFF] ring-offset-2"
                    : "bg-[#EEF3F9] text-slate-400"
                }`}
              >
                {done ? <Icon name="check" className="w-4 h-4" /> : i + 1}
              </div>
              <div className={`hidden sm:block h-0.5 flex-1 ${last ? "bg-transparent" : done ? "bg-[#2B7FFF]" : "bg-[#D9E6F5]"}`} />
              {/* connector (mobile, vertical) */}
              {!last && <div className={`sm:hidden w-0.5 h-6 mt-1 ${done ? "bg-[#2B7FFF]" : "bg-[#D9E6F5]"}`} />}
            </div>
            <div className="sm:text-center pb-4 sm:pb-0 pt-1.5 sm:pt-0">
              <p className={`text-sm font-medium ${done || current ? "text-[#0F2744]" : "text-slate-400"}`}>{st.label}</p>
              <p className="text-xs text-slate-500">{done ? "Done" : current ? "You are here" : "Up next"}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Vertical activity feed.
 * items: [{ id, icon, title, meta, time }]
 */
export default function Timeline({ items = [] }) {
  return (
    <ul className="space-y-4">
      {items.map((it, i) => (
        <li key={it.id ?? i} className="flex gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#EAF3FF] text-[#2B7FFF] flex items-center justify-center shrink-0">
            <Icon name={it.icon || "info"} className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-[#0F2744]">{it.title}</p>
            {it.meta && <p className="text-xs text-slate-500 mt-0.5">{it.meta}</p>}
            {it.time && <p className="text-xs text-slate-400 mt-0.5">{it.time}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
