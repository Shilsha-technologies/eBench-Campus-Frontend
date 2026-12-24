// src/pages/trainer/TrainerDashboard.jsx
import {
  useTrainerDashboardQuery,
  useTrainerBatchesQuery,
} from "../../redux/services/trainingApi";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import StatCard from "../../components/student/shared/StatCard";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { initials } from "../../components/student/shared/format";
import { fmtDate, fmtDateTime, asArray } from "./trainerHelpers";

export default function TrainerDashboard() {
  const {
    data: dashRes,
    isLoading: dashLoading,
    isError: dashError,
    error: dashErr,
    refetch: refetchDash,
  } = useTrainerDashboardQuery();

  const {
    data: batchesRes,
    isLoading: batchesLoading,
    isError: batchesError,
    error: batchesErr,
    refetch: refetchBatches,
  } = useTrainerBatchesQuery();

  if (dashLoading || batchesLoading) return <PageLoader rows={4} />;

  if (dashError || batchesError) {
    return (
      <ErrorState
        error={dashErr || batchesErr}
        onRetry={() => {
          refetchDash();
          refetchBatches();
        }}
        title="Couldn't load trainer dashboard"
      />
    );
  }

  const summary = dashRes?.summary ?? {};
  const nextSessions = asArray(dashRes?.next_sessions);
  const batches = asArray(batchesRes?.batches);
  const recentBatches = batches.slice(0, 3);

  // Dashboard summary does not expose a completion rate; derive an approximation
  // from the ratio of active vs total if available, else hide the card.
  const completionRate =
    summary.active_batches != null && batches.length
      ? Math.round((summary.active_batches / batches.length) * 100)
      : null;

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Trainer dashboard"
          description="Overview of your training activities, batches, and sessions."
        />

        <div className="space-y-6">
          {summary.pending_grading > 0 && (
            <div className="flex items-center gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
              <Icon name="clock" className="w-5 h-5 shrink-0" />
              <p>
                <strong>{summary.pending_grading}</strong> submission
                {summary.pending_grading === 1 ? " is" : "s are"} waiting for your review.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard label="Active batches" value={summary.active_batches ?? 0} icon="briefcase" tone="brand" />
            <StatCard label="Active students" value={summary.active_students ?? 0} icon="user" tone="slate" />
            <StatCard label="Pending grading" value={summary.pending_grading ?? 0} icon="clock" tone="amber" />
            <StatCard label="Upcoming sessions" value={summary.upcoming_sessions ?? 0} icon="worklog" tone="brand" />
            {completionRate != null && (
              <Card className="p-5">
                <p className="text-sm text-slate-500">Batch activity</p>
                <p className="text-2xl font-bold text-[#0F2744] mt-1 tabular-nums">
                  {completionRate}%
                </p>
                <div className="mt-3">
                  <ProgressBar value={completionRate} color="emerald" label="Active batches" />
                </div>
              </Card>
            )}
          </div>

          {/* Next sessions */}
          <Card>
            <CardHeader
              title="Upcoming sessions"
              description={nextSessions.length ? `${nextSessions.length} upcoming` : undefined}
            />
            <div className="p-5">
              {nextSessions.length === 0 ? (
                <EmptyState
                  icon="calendar"
                  title="No upcoming sessions"
                  description="Scheduled sessions will appear here."
                />
              ) : (
                <ul className="space-y-3">
                  {nextSessions.map((s) => (
                    <li
                      key={s.id}
                      className="rounded-xl border border-[#E2EDF8] bg-white p-4 flex items-center gap-3"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#EAF3FF] text-[#2B7FFF] flex items-center justify-center shrink-0">
                        <Icon name="calendar" className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-[#0F2744] truncate">{s.title}</h3>
                        <p className="text-xs text-slate-500">
                          {fmtDateTime(s.starts_at)}
                          {s.batch_name ? ` · ${s.batch_name}` : ""}
                        </p>
                      </div>
                      <Badge status={s.status} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>

          {/* Recent batches */}
          <Card>
            <CardHeader
              title="Recent batches"
              description={recentBatches.length ? `${recentBatches.length} most recent` : undefined}
            />
            <div className="p-5">
              {recentBatches.length === 0 ? (
                <EmptyState
                  icon="briefcase"
                  title="No batches assigned yet"
                  description="Batches will appear here once they're assigned to you."
                />
              ) : (
                <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {recentBatches.map((batch) => (
                    <li
                      key={batch.id}
                      className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-full bg-[#2B7FFF] text-white text-sm font-bold flex items-center justify-center shrink-0">
                          {initials(batch.name)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-[#0F2744] truncate">{batch.name}</h3>
                          <p className="text-xs text-slate-500 truncate">
                            {batch.program_title || "Program"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <p className="text-sm text-slate-600 flex items-center gap-1.5 min-w-0">
                          <Icon name="user" className="w-4 h-4 shrink-0 text-slate-400" />
                          <span className="truncate">{batch.students ?? 0} students</span>
                        </p>
                        <Badge status={batch.status} />
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                        <Icon name="calendar" className="w-3.5 h-3.5 shrink-0" />
                        <span>{fmtDate(batch.start_date)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}