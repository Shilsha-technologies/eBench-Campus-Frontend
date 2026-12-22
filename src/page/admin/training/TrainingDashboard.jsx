import { useEffect } from "react";
import { useGetTrainingDashboardQuery } from "../../../redux/services/trainingApi";
import { T } from "../../../components/admin/superadmin/SuperAdminDashboard";
import {
  Users, BookOpen, Award, TrendingUp, UserCheck, Crown,
  AlertCircle, CheckCircle, XCircle, Activity, GraduationCap,
  Briefcase, RefreshCw
} from "lucide-react";
import toast from "react-hot-toast";

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <div style={{
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 18,
    padding: "20px 22px",
    boxShadow: "0 8px 24px rgba(0,0,0,.06)",
    transition: "all .3s",
    cursor: "default",
  }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-2px)";
      e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,.12)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "none";
      e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.06)";
    }}
  >
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
      <div style={{ width: 42, height: 42, borderRadius: 12, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 16px ${color}25` }}>
        <Icon size={20} style={{ color }} />
      </div>
    </div>
    <h3 style={{ color: T.text, fontWeight: 800, fontSize: 24, marginBottom: 4 }}>{value}</h3>
    <p style={{ color: T.textMuted, fontSize: 13, fontWeight: 500 }}>{title}</p>
  </div>
);

const ActionCard = ({ title, description, icon: Icon, color, onClick }) => (
  <button
    onClick={onClick}
    style={{
      background: T.surface,
      border: `1px solid ${T.border}`,
      borderRadius: 18,
      padding: "20px",
      boxShadow: "0 8px 24px rgba(0,0,0,.06)",
      transition: "all .3s",
      cursor: "pointer",
      textAlign: "left",
      width: "100%",
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-2px)";
      e.currentTarget.style.borderColor = color;
      e.currentTarget.style.boxShadow = `0 12px 32px ${color}20`;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "none";
      e.currentTarget.style.borderColor = T.border;
      e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.06)";
    }}
  >
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 8 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon size={18} style={{ color }} />
      </div>
      <div>
        <h4 style={{ color: T.text, fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{title}</h4>
        <p style={{ color: T.textMuted, fontSize: 12 }}>{description}</p>
      </div>
    </div>
  </button>
);

export default function TrainingDashboard() {
  const { data, isLoading, error, refetch } = useGetTrainingDashboardQuery();

  useEffect(() => {
    if (error) {
      toast.error("Failed to load dashboard data");
    }
  }, [error]);

  const summary = data?.summary || {};

  const stats = [
    { title: "Active Batches", value: summary.active_batches || 0, icon: BookOpen, color: "#22c55e" },
    { title: "Students in Training", value: summary.students_in_training || 0, icon: Users, color: "#3b82f6" },
    { title: "Completed Programs", value: summary.completed || 0, icon: Award, color: "#f59e0b" },
    { title: "Certificates Issued", value: summary.certificates_issued || 0, icon: GraduationCap, color: "#8b5cf6" },
    { title: "Open Recommendations", value: summary.open_recommendations || 0, icon: TrendingUp, color: "#ef4444" },
    { title: "Pending Staff Approvals", value: summary.staff_pending_approval || 0, icon: UserCheck, color: "#fbbf24" },
    { title: "Batches Without Trainer", value: summary.batches_without_trainer || 0, icon: AlertCircle, color: "#06b6d4" },
    { title: "Active Interns", value: summary.active_interns || 0, icon: Briefcase, color: "#10b981" },
  ];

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
          <h1 style={{
            color: T.text,
            fontWeight: 800,
            fontSize: 26,
            marginBottom: 4,
            display: "flex",
            alignItems: "center",
            gap: 10
          }}>
            <Crown size={28} style={{ color: T.gold }} />
            Training Operations Dashboard
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Overview of training programs, batches, and staff activities
          </p>
        </div>
        <button
          onClick={() => refetch()}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 16px",
            borderRadius: 12,
            background: "rgba(34,197,94,.1)",
            border: `1px solid rgba(34,197,94,.3)`,
            color: "#34c759",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all .15s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "rgba(34,197,94,.2)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "rgba(34,197,94,.1)";
          }}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {isLoading ? (
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
          color: T.textMuted,
        }}>
          <Activity size={24} className="animate-spin" />
          <span style={{ marginLeft: 12 }}>Loading dashboard...</span>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>

          {/* Quick Actions */}
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ color: T.text, fontWeight: 700, fontSize: 18, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <Activity size={20} style={{ color: T.accent }} />
              Quick Actions
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
              <ActionCard
                title="Create Staff"
                description="Add new trainers or mentors"
                icon={UserCheck}
                color="#22c55e"
                onClick={() => window.location.href = "/superadmin/training/staff"}
              />
              <ActionCard
                title="Create Program"
                description="Define new training programs"
                icon={BookOpen}
                color="#3b82f6"
                onClick={() => window.location.href = "/superadmin/training/programs"}
              />
              <ActionCard
                title="Create Batch"
                description="Start a new training batch"
                icon={Users}
                color="#f59e0b"
                onClick={() => window.location.href = "/superadmin/training/batches"}
              />
              <ActionCard
                title="Generate Recommendations"
                description="Analyze candidate scores for training needs"
                icon={TrendingUp}
                color="#ef4444"
                onClick={() => window.location.href = "/superadmin/training/recommendations"}
              />
              <ActionCard
                title="Assign Mentors"
                description="Link mentors to students for internships"
                icon={Briefcase}
                color="#8b5cf6"
                onClick={() => window.location.href = "/superadmin/training/mentor-assignments"}
              />
              <ActionCard
                title="View Activity Log"
                description="Audit trail of all training operations"
                icon={Activity}
                color="#06b6d4"
                onClick={() => window.location.href = "/superadmin/training/activity"}
              />
            </div>
          </div>

          {/* Alerts Section */}
          {(summary.batches_without_trainer > 0 || summary.staff_pending_approval > 0 || summary.open_recommendations > 0) && (
            <div style={{
              background: "rgba(251,191,36,.08)",
              border: `1px solid ${T.gold}30`,
              borderRadius: 16,
              padding: "20px",
            }}>
              <h3 style={{ color: T.gold, fontWeight: 700, fontSize: 16, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <AlertCircle size={18} />
                Attention Required
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {summary.batches_without_trainer > 0 && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: T.textMuted, fontSize: 13 }}>
                    <XCircle size={14} style={{ color: "#ef4444" }} />
                    {summary.batches_without_trainer} batch(es) without assigned trainer
                  </div>
                )}
                {summary.staff_pending_approval > 0 && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: T.textMuted, fontSize: 13 }}>
                    <AlertCircle size={14} style={{ color: "#fbbf24" }} />
                    {summary.staff_pending_approval} staff member(s) pending approval
                  </div>
                )}
                {summary.open_recommendations > 0 && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: T.textMuted, fontSize: 13 }}>
                    <TrendingUp size={14} style={{ color: "#ef4444" }} />
                    {summary.open_recommendations} training recommendation(s) to review
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
