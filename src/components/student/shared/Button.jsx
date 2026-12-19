const VARIANTS = {
  primary: "bg-[#2B7FFF] hover:bg-[#1F6FEA] text-white border-transparent",
  secondary: "bg-white hover:bg-slate-50 text-[#0F2744] border-[#D3E3F5]",
  outline: "bg-transparent hover:bg-[#EEF5FF] text-[#2B7FFF] border-[#B9D4F3]",
  danger: "bg-rose-600 hover:bg-rose-700 text-white border-transparent",
  ghost: "bg-transparent hover:bg-slate-100 text-slate-700 border-transparent",
};
const SIZES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7FFF] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {loading && (
        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25" />
          <path d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" fill="currentColor" />
        </svg>
      )}
      {children}
    </button>
  );
}
