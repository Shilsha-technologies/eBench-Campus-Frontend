import { useMentorDashboardQuery } from "../../redux/services/trainingApi";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import StatCard from "../../components/student/shared/StatCard";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { initials } from "../../components/student/shared/format";

const EMPTY_STATS = {
  total_interns: 0,
  active_interns: 0,
  completed_internships: 0,
  pending_reviews: 0,
  total_work_logs: 0,
  completion_rate: 0,
};

export default function MentorDashboard() {
  const { data, isLoading, isError, error, isFetching, refetch } = useMentorDashboardQuery();

  const stats = { ...EMPTY_STATS, ...(data?.stats || {}) };
  const recentInterns = data?.recent_interns || [];

  return (
    <div
      className="min-h-full bg-[#F4F8FD]  text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Mentor dashboard"
          description="An overview of your interns, their work logs and pending reviews."
          actions={
            <Button variant="secondary" onClick={refetch} loading={isFetching && !isLoading}>
              <Icon name="refresh" className="w-4 h-4" /> Refresh
            </Button>
          }
        />

        {isLoading ? (
          <PageLoader rows={1} />
        ) : isError ? (
          <ErrorState error={error} onRetry={refetch} title="Couldn't load your dashboard" />
        ) : (
          <div className="space-y-6">
            {/* Pending reviews is the thing a mentor must act on, so it gets called out */}
            {stats.pending_reviews > 0 && (
              <div className="flex items-center gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
                <Icon name="clock" className="w-5 h-5 shrink-0" />
                <p>
                  <strong>{stats.pending_reviews}</strong> work {stats.pending_reviews === 1 ? "log is" : "logs are"} waiting for your review.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <StatCard label="Total interns" value={stats.total_interns} icon="user" tone="brand" />
              <StatCard label="Active interns" value={stats.active_interns} icon="check" tone="emerald" />
              <StatCard label="Completed internships" value={stats.completed_internships} icon="certificate" tone="slate" />
              <StatCard label="Pending reviews" value={stats.pending_reviews} icon="clock" tone="amber" />
              <StatCard label="Work logs" value={stats.total_work_logs} icon="worklog" tone="brand" />
              <Card className="p-5">
                <p className="text-sm text-slate-500">Completion rate</p>
                <p className="text-2xl font-bold text-[#0F2744] mt-1 tabular-nums">{stats.completion_rate}%</p>
                <div className="mt-3">
                  <ProgressBar value={stats.completion_rate} color="emerald" label="Completion rate" />
                </div>
              </Card>
            </div>

            <Card>
              <CardHeader
                title="Recent interns"
                description={recentInterns.length ? `${recentInterns.length} most recent` : undefined}
              />
              <div className="p-5">
                {recentInterns.length === 0 ? (
                  <EmptyState
                    icon="user"
                    title="No interns assigned yet"
                    description="Interns will appear here once they're assigned to you."
                  />
                ) : (
                  <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {recentInterns.map((intern) => (
                      <li
                        key={intern.id}
                        className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-full bg-[#2B7FFF] text-white text-sm font-bold flex items-center justify-center shrink-0">
                            {initials(intern.student_name)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-[#0F2744] truncate">{intern.student_name}</h3>
                            <p className="text-xs text-slate-500 truncate flex items-center gap-1">
                              <Icon name="building" className="w-3.5 h-3.5 shrink-0" /> {intern.company_name}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <p className="text-sm text-slate-600 flex items-center gap-1.5 min-w-0">
                            <Icon name="briefcase" className="w-4 h-4 shrink-0 text-slate-400" />
                            <span className="truncate">{intern.role_title}</span>
                          </p>
                          <Badge status={intern.status} />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}