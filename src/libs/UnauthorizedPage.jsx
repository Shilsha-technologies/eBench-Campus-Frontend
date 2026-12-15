import { useNavigate } from "react-router-dom";

function LockIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="10.5" width="16" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15.5" r="1.25" />
    </svg>
  );
}

function Unauthorized() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-6 py-16 dark:bg-slate-950">
      {/* Soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-500/10"
      />

      <section
        role="alert"
        className="relative flex w-full max-w-lg flex-col items-center text-center"
      >
        {/* Lock badge */}
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:text-indigo-400 dark:ring-slate-800">
          <LockIcon className="h-7 w-7" />
        </div>

        {/* Big status code */}
        <p className="select-none text-8xl font-bold leading-none tracking-tighter text-slate-900 sm:text-9xl dark:text-slate-800">
          403
        </p>

        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
          You don&apos;t have access to this page
        </h1>

        <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Your account doesn&apos;t have permission to view this content. If you
          think this is a mistake, contact your administrator to request access.
        </p>

        {/* Actions */}
        <div className="mt-8 flex w-full flex-col-reverse gap-3 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:focus-visible:ring-offset-slate-950"
          >
            Go back
          </button>

          <button
            type="button"
            onClick={handleGoHome}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950"
          >
            Go to home
          </button>
        </div>

        <p className="mt-8 text-xs text-slate-500 dark:text-slate-500">
          Error code: 403 Forbidden
        </p>
      </section>
    </main>
  );
}

export default Unauthorized;