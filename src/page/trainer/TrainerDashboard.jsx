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
  total_batches: 0,
  active_batches: 0,
  total_students: 0,
  completed_sessions: 0,
  pending_assignments: 0,
  completion_rate: 0,
};

export default function TrainerDashboard() {
  // Hardcoded values - will be replaced with API integration later
  const stats = {
    total_batches: 5,
    active_batches: 3,
    total_students: 45,
    completed_sessions: 28,
    pending_assignments: 7,
    completion_rate: 85,
  };

  const recentBatches = [
    {
      id: 1,
      name: "Full Stack Development",
      program_title: "Web Development Program",
      students_count: 15,
      start_date: "2024-01-15",
      status: "active",
    },
    {
      id: 2,
      name: "Data Science Fundamentals",
      program_title: "AI/ML Program",
      students_count: 12,
      start_date: "2024-02-01",
      status: "active",
    },
    {
      id: 3,
      name: "Mobile App Development",
      program_title: "Mobile Development",
      students_count: 18,
      start_date: "2024-03-10",
      status: "upcoming",
    },
  ];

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
          {/* Pending assignments alert */}
          {stats.pending_assignments > 0 && (
            <div className="flex items-center gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
              <Icon name="clock" className="w-5 h-5 shrink-0" />
              <p>
                <strong>{stats.pending_assignments}</strong> assignment{stats.pending_assignments === 1 ? " is" : "s are"} waiting for your review.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard label="Total batches" value={stats.total_batches} icon="briefcase" tone="brand" />
            <StatCard label="Active batches" value={stats.active_batches} icon="check" tone="emerald" />
            <StatCard label="Total students" value={stats.total_students} icon="user" tone="slate" />
            <StatCard label="Sessions completed" value={stats.completed_sessions} icon="worklog" tone="brand" />
            <StatCard label="Pending assignments" value={stats.pending_assignments} icon="clock" tone="amber" />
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
                          <p className="text-xs text-slate-500 truncate">{batch.program_title || "Program"}</p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <p className="text-sm text-slate-600 flex items-center gap-1.5 min-w-0">
                          <Icon name="user" className="w-4 h-4 shrink-0 text-slate-400" />
                          <span className="truncate">{batch.students_count || 0} students</span>
                        </p>
                        <Badge status={batch.status} />
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                        <Icon name="calendar" className="w-3.5 h-3.5 shrink-0" />
                        <span>{batch.start_date ? new Date(batch.start_date).toLocaleDateString() : "Not set"}</span>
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
