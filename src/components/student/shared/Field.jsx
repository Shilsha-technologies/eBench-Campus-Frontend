export const inputClass = (hasError) =>
  `w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0F2744] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2B7FFF]/30 focus:border-[#2B7FFF] disabled:bg-slate-50 disabled:text-slate-500 ${
    hasError ? "border-rose-400" : "border-[#D3E3F5]"
  }`;

export function Field({ label, htmlFor, hint, error, required, children, className = "" }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-[#0F2744] mb-1.5">
        {label}
        {required && <span className="text-rose-500 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-rose-600 mt-1" role="alert">{error}</p>
      ) : hint ? (
        <p className="text-xs text-slate-500 mt-1">{hint}</p>
      ) : null}
    </div>
  );
}
