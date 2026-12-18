export default function Button({ children, variant = "primary", size = "md", className = "", disabled = false, ...props }) {
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white border-transparent",
    secondary: "bg-white hover:bg-slate-50 text-slate-700 border-slate-300",
    outline: "bg-transparent hover:bg-indigo-50 text-indigo-600 border-indigo-300",
    danger: "bg-red-600 hover:bg-red-700 text-white border-transparent",
    ghost: "bg-transparent hover:bg-slate-100 text-slate-700 border-transparent",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base",
  };

  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
