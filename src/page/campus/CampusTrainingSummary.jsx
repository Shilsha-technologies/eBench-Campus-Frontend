import { useState } from "react";
import {
  useCampusTrainingSummaryQuery,
  useCampusTrainingStudentsQuery,
  useCampusTrainingReportMutation,
} from "../../redux/services/trainingApi";
import { T } from "../../components/admin/superadmin/SuperAdminDashboard";
import {
  Building2, Users, Layers, Award, Download, Search, RefreshCw,
  FileText, Calendar, CheckCircle, TrendingUp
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

const Button = ({ children, icon: Icon, onClick, variant = "primary", disabled = false }) => {
  const variants = {
    primary: { background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", border: "none" },
    secondary: { background: "rgba(34,197,94,.08)", color: T.accent, border: `1px solid ${T.accent}30` },
  };
  const v = variants[variant];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "8px 14px",
        borderRadius: 10,
        fontSize: 12,
        fontWeight: 600,
        fontFamily: "'DM Sans',sans-serif",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all .2s",
        border: v.border,
        background: disabled ? "rgba(148,163,184,.2)" : v.background,
        color: disabled ? "#94a3b8" : v.color,
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {Icon && <Icon size={14} />}
      {children}
    </button>
  );
};

export default function CampusTrainingSummary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showStudentsModal, setShowStudentsModal] = useState(false);

  const { data: summaryData, isLoading: summaryLoading, refetch } = useCampusTrainingSummaryQuery();
  const { data: studentsData, isLoading: studentsLoading } = useCampusTrainingStudentsQuery(
    { search: searchTerm },
    { skip: !showStudentsModal }
  );
  const [generateReport, { isLoading: isGenerating }] = useCampusTrainingReportMutation();

  const stats = summaryData?.stats || {
    total_students: 0,
    enrolled_in_training: 0,
    completed_training: 0,
    active_internships: 0,
    completion_rate: 0,
    total_batches: 0,
  };

  const handleDownloadReport = async () => {
    try {
      const result = await generateReport({}).unwrap();
      if (result.download_url) {
        window.open(result.download_url, "_blank");
        toast.success("Report downloaded successfully");
      } else {
        toast.error("Failed to generate report");
      }
    } catch (error) {
      toast.error(error.data?.detail || "Failed to download report");
    }
  };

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
            <Building2 size={28} style={{ color: T.accent, marginRight: 8 }} />
            Campus Training Summary
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Overview of training activities across the campus
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
          <Button icon={Download} onClick={handleDownloadReport} disabled={isGenerating}>
            {isGenerating ? "Generating..." : "Download Report"}
          </Button>
        </div>
      </div>

      {summaryLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading summary...
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
            <StatCard icon={Users} label="Total Students" value={stats.total_students} color="#3b82f6" />
            <StatCard icon={Layers} label="Enrolled" value={stats.enrolled_in_training} color="#22c55e" />
            <StatCard icon={CheckCircle} label="Completed" value={stats.completed_training} color="#8b5cf6" />
            <StatCard icon={Award} label="Active Internships" value={stats.active_internships} color="#f59e0b" />
            <StatCard icon={TrendingUp} label="Completion Rate" value={`${stats.completion_rate}%`} color="#06b6d4" />
            <StatCard icon={FileText} label="Total Batches" value={stats.total_batches} color="#ef4444" />
          </div>

          {/* Program Distribution */}
          {summaryData?.program_distribution && (
            <div style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: "20px",
              marginBottom: 24,
            }}>
              <h2 style={{ color: T.text, fontWeight: 700, fontSize: 18, marginBottom: 16 }}>
                Program Distribution
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16 }}>
                {Object.entries(summaryData.program_distribution).map(([program, count]) => (
                  <div
                    key={program}
                    style={{
                      background: T.bg,
                      border: `1px solid ${T.borderSoft}`,
                      borderRadius: 12,
                      padding: "16px",
                    }}
                  >
                    <p style={{ fontSize: 24, fontWeight: 700, color: T.text, marginBottom: 4 }}>{count}</p>
                    <p style={{ fontSize: 12, color: T.textMuted }}>{program}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* View Students Button */}
          <div style={{
            background: "linear-gradient(135deg,rgba(34,197,94,.1),rgba(16,185,129,.05))",
            border: `1px solid ${T.border}`,
            borderRadius: 16,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}>
            <div>
              <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
                Student Training Status
              </h3>
              <p style={{ fontSize: 13, color: T.textMuted }}>
                View detailed training status for all students
              </p>
            </div>
            <Button icon={Users} onClick={() => setShowStudentsModal(true)}>
              View Students
            </Button>
          </div>
        </>
      )}

      {/* Students Modal */}
      {showStudentsModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,.6)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}
          onClick={() => setShowStudentsModal(false)}
        >
          <div
            style={{
              background: T.surface,
              borderRadius: 20,
              padding: "24px",
              maxWidth: 900,
              width: "90%",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 20px 60px rgba(0,0,0,.3)",
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ color: T.text, fontWeight: 700, fontSize: 18 }}>Student Training Status</h3>
              <button
                onClick={() => setShowStudentsModal(false)}
                style={{ background: "none", border: "none", cursor: "pointer", color: T.textMuted }}
              >
                <CheckCircle size={20} />
              </button>
            </div>

            {/* Search */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 10, border: `1px solid ${T.border}`, background: T.bg }}>
                <Search size={16} style={{ color: T.textDim }} />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    border: "none",
                    background: "transparent",
                    outline: "none",
                    fontSize: 13,
                    color: T.text,
                    width: "100%",
                  }}
                />
              </div>
            </div>

            {studentsLoading ? (
              <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
                Loading students...
              </div>
            ) : studentsData?.students?.length === 0 ? (
              <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
                No students found
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${T.borderSoft}`, background: "rgba(255,255,255,.02)" }}>
                      <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Student</th>
                      <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Email</th>
                      <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Program</th>
                      <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Batch</th>
                      <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Progress</th>
                      <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentsData?.students?.map((student) => (
                      <tr key={student.id} style={{ borderBottom: `1px solid rgba(255,255,255,.04)` }}>
                        <td style={{ padding: "12px", color: T.text, fontWeight: 600, fontSize: 12 }}>
                          {student.name}
                        </td>
                        <td style={{ padding: "12px", fontSize: 12, color: T.textMuted }}>
                          {student.email}
                        </td>
                        <td style={{ padding: "12px", fontSize: 12, color: T.textMuted }}>
                          {student.program_title || "N/A"}
                        </td>
                        <td style={{ padding: "12px", fontSize: 12, color: T.textMuted }}>
                          {student.batch_name || "N/A"}
                        </td>
                        <td style={{ padding: "12px", fontSize: 12, color: T.textMuted }}>
                          {student.progress_pct ? `${student.progress_pct.toFixed(1)}%` : "0%"}
                        </td>
                        <td style={{ padding: "12px" }}>
                          <span style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            padding: "3px 8px",
                            borderRadius: 6,
                            fontSize: 10.5,
                            fontWeight: 600,
                            background: student.status === "completed" ? "rgba(34,197,94,.12)" : "rgba(148,163,184,.12)",
                            color: student.status === "completed" ? "#22c55e" : "#94a3b8",
                          }}>
                            {student.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
