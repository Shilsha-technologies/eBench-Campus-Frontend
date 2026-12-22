import { useTrainerDashboardQuery } from "../../redux/services/trainingApi";
import { T } from "../../components/admin/superadmin/SuperAdminDashboard";
import {
  Users, Layers, CheckCircle, Clock, BookOpen, Calendar,
  TrendingUp, Award, RefreshCw
} from "lucide-react";
import toast from "react-hot-toast";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div style={{
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 16,
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: 16,
  }}>
    <div style={{
      width: 48,
      height: 48,
      borderRadius: 12,
      background: `${color}15`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <Icon size={24} style={{ color }} />
    </div>
    <div>
      <p style={{ fontSize: 12, color: T.textMuted, marginBottom: 2 }}>{label}</p>
      <p style={{ fontSize: 24, fontWeight: 700, color: T.text }}>{value}</p>
    </div>
  </div>
);

export default function TrainerDashboard() {
  const { data, isLoading, refetch } = useTrainerDashboardQuery();

  const stats = data?.stats || {
    total_batches: 0,
    active_batches: 0,
    total_students: 0,
    completed_sessions: 0,
    pending_assignments: 0,
    completion_rate: 0,
  };

  const recentBatches = data?.recent_batches || [];

  return (
    <div style={{ padding: "24px", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 16,
        marginBottom: 24,
      }}>
        <div>
          <h1 style={{ color: T.text, fontWeight: 800, fontSize: 26, marginBottom: 4 }}>
            <TrendingUp size={28} style={{ color: T.accent, marginRight: 8 }} />
            Trainer Dashboard
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Overview of your training activities
          </p>
        </div>
        <button
          onClick={() => refetch()}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 14px",
            borderRadius: 10,
            fontSize: 12,
            fontWeight: 600,
            border: `1px solid ${T.accent}30`,
            background: "rgba(34,197,94,.08)",
            color: T.accent,
            cursor: "pointer",
          }}
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading dashboard...
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
            <StatCard icon={Layers} label="Total Batches" value={stats.total_batches} color="#3b82f6" />
            <StatCard icon={CheckCircle} label="Active Batches" value={stats.active_batches} color="#22c55e" />
            <StatCard icon={Users} label="Total Students" value={stats.total_students} color="#8b5cf6" />
            <StatCard icon={BookOpen} label="Sessions Completed" value={stats.completed_sessions} color="#f59e0b" />
            <StatCard icon={Clock} label="Pending Assignments" value={stats.pending_assignments} color="#ef4444" />
            <StatCard icon={Award} label="Completion Rate" value={`${stats.completion_rate}%`} color="#06b6d4" />
          </div>

          {/* Recent Batches */}
          <div style={{
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 16,
            padding: "20px",
          }}>
            <h2 style={{ color: T.text, fontWeight: 700, fontSize: 18, marginBottom: 16 }}>
              Recent Batches
            </h2>
            {recentBatches.length === 0 ? (
              <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
                No batches assigned yet
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
                {recentBatches.map((batch) => (
                  <div
                    key={batch.id}
                    style={{
                      background: T.bg,
                      border: `1px solid ${T.borderSoft}`,
                      borderRadius: 12,
                      padding: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                      <div style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: "rgba(34,197,94,.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}>
                        <Layers size={18} style={{ color: T.accent }} />
                      </div>
                      <div>
                        <h3 style={{ color: T.text, fontWeight: 600, fontSize: 14 }}>{batch.name}</h3>
                        <p style={{ fontSize: 11, color: T.textDim }}>{batch.program_title || "Program"}</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 12, fontSize: 11.5, color: T.textMuted, marginBottom: 12 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <Users size={12} />
                        {batch.students_count || 0} students
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <Calendar size={12} />
                        {batch.start_date ? new Date(batch.start_date).toLocaleDateString() : "Not set"}
                      </span>
                    </div>
                    <span style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "3px 8px",
                      borderRadius: 6,
                      fontSize: 10.5,
                      fontWeight: 600,
                      background: batch.status === "active" ? "rgba(34,197,94,.12)" : "rgba(148,163,184,.12)",
                      color: batch.status === "active" ? "#22c55e" : "#94a3b8",
                    }}>
                      {batch.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
