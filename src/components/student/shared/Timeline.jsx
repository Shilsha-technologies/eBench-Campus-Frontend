import Card from "./Card";
import Badge from "./Badge";

export default function Timeline({ items, variant = "vertical" }) {
  if (variant === "horizontal") {
    return (
      <Card className="p-6 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {items.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.status === "completed"
                      ? "bg-emerald-100 text-emerald-600"
                      : item.status === "current"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {item.status === "completed" ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                <p
                  className={`text-xs mt-2 font-medium ${
                    item.status === "completed"
                      ? "text-emerald-600"
                      : item.status === "current"
                      ? "text-indigo-600"
                      : "text-slate-400"
                  }`}
                >
                  {item.label}
                </p>
                {item.date && <p className="text-[10px] text-slate-400 mt-0.5">{item.date}</p>}
              </div>
              {index < items.length - 1 && (
                <div
                  className={`w-16 h-0.5 mx-2 ${
                    item.status === "completed" ? "bg-emerald-400" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {items.map((item, index) => (
          <div key={index} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  item.status === "completed"
                    ? "bg-emerald-100 text-emerald-600"
                    : item.status === "current"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {item.status === "completed" ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className="text-xs font-medium">{index + 1}</span>
                )}
              </div>
              {index < items.length - 1 && (
                <div
                  className={`w-0.5 h-full mt-2 ${
                    item.status === "completed" ? "bg-emerald-200" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
            <div className="flex-1 pb-2">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-slate-900">{item.label}</p>
                {item.badge && <Badge status={item.badge} />}
              </div>
              {item.description && <p className="text-xs text-slate-500 mt-1">{item.description}</p>}
              {item.date && <p className="text-xs text-slate-400 mt-1">{item.date}</p>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
