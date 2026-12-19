import Card from "./Card";
import Button from "./Button";
import Icon from "./Icon";
import { getErrorMessage } from "./format";

export function Skeleton({ className = "" }) {
  return <div className={`animate-pulse rounded-lg bg-[#E8F0FA] ${className}`} />;
}

export function PageLoader({ rows = 3 }) {
  return (
    <div className="space-y-4" role="status" aria-label="Loading">
      <Skeleton className="h-8 w-56" />
      <Skeleton className="h-4 w-80 max-w-full" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-32" />
      ))}
    </div>
  );
}

export function ErrorState({ error, onRetry, title = "We couldn't load this" }) {
  return (
    <Card className="p-8 text-center">
      <div className="mx-auto w-11 h-11 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
        <Icon name="warning" className="w-5 h-5" />
      </div>
      <h2 className="mt-3 font-semibold text-[#0F2744]">{title}</h2>
      <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">{getErrorMessage(error)}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-4" onClick={onRetry}>
          <Icon name="refresh" className="w-4 h-4" /> Try again
        </Button>
      )}
    </Card>
  );
}

export function EmptyState({ icon = "inbox", title, description, action }) {
  return (
    <Card className="p-8 text-center border-dashed">
      <div className="mx-auto w-11 h-11 rounded-full bg-[#EAF3FF] text-[#2B7FFF] flex items-center justify-center">
        <Icon name={icon} className="w-5 h-5" />
      </div>
      <h3 className="mt-3 font-semibold text-[#0F2744]">{title}</h3>
      {description && <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </Card>
  );
}
