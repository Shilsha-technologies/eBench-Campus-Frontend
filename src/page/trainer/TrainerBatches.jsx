import { useState } from "react";
import { useTrainerBatchesQuery, useTrainerBatchStudentsQuery } from "../../redux/services/trainingApi";
import { T } from "../../components/admin/superadmin/SuperAdminDashboard";
import {
  Layers, Users, Calendar, Clock, CheckCircle, XCircle, Search,
  RefreshCw, Eye, TrendingUp
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  active: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  completed: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
  draft: { bg: "rgba(148,163,184,.12)", color: "#94a3b8", border: "1px solid rgba(148,163,184,.3)" },
  cancelled: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
};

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

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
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
      onClick={onClose}
    >
      <div
        style={{
          background: T.surface,
          borderRadius: 20,
          padding: "24px",
          maxWidth: 700,
          width: "90%",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,.3)",
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 18 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: T.textMuted }}>
            <XCircle size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

const BatchCard = ({ batch, onViewStudents }) => {
  const statusBadge = STATUS_BADGES[batch.status] || STATUS_BADGES.draft;

  return (
    <div style={{
      background: T.surface,
      border: `1px solid ${T.border}`,
      borderRadius: 16,
      padding: "20px",
      transition: "all .3s",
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
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: "rgba(34,197,94,.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <Layers size={20} style={{ color: T.accent }} />
        </div>
        <div>
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{batch.name}</h3>
          <p style={{ fontSize: 11.5, color: T.textDim }}>{batch.program_title || "Program"}</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Users size={14} />
          {batch.students_count || 0} students
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Calendar size={14} />
          {batch.start_date ? new Date(batch.start_date).toLocaleDateString() : "Not set"}
        </span>
      </div>

      <div style={{ marginBottom: 12 }}>
        <span style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          padding: "4px 10px",
          borderRadius: 8,
          fontSize: 11,
          fontWeight: 600,
          ...statusBadge,
        }}>
          {batch.status === "active" && <CheckCircle size={10} />}
          {batch.status === "cancelled" && <XCircle size={10} />}
          {batch.status}
        </span>
      </div>

      <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
        <Button icon={Users} variant="secondary" size="sm" onClick={() => onViewStudents(batch)}>
          View Students
        </Button>
      </div>
    </div>
  );
};

export default function TrainerBatches() {
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [showStudentsModal, setShowStudentsModal] = useState(false);

  const { data, isLoading, refetch } = useTrainerBatchesQuery();
  const { data: studentsData, isLoading: studentsLoading } = useTrainerBatchStudentsQuery(selectedBatch?.id, { skip: !selectedBatch?.id });

  const handleViewStudents = (batch) => {
    setSelectedBatch(batch);
    setShowStudentsModal(true);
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
            <TrendingUp size={28} style={{ color: T.accent, marginRight: 8 }} />
            My Batches
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Manage your assigned training batches
          </p>
        </div>
        <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
      </div>

      {/* Batches Grid */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading batches...
        </div>
      ) : data?.batches?.length === 0 ? (
        <div style={{
          padding: "60px",
          textAlign: "center",
          color: T.textMuted,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
        }}>
          <Layers size={48} style={{ color: T.textDim, marginBottom: 16 }} />
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            No Batches Assigned
          </h3>
          <p style={{ fontSize: 13 }}>
            You haven't been assigned to any training batches yet
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
          {data?.batches?.map((batch) => (
            <BatchCard
              key={batch.id}
              batch={batch}
              onViewStudents={handleViewStudents}
            />
          ))}
        </div>
      )}

      {/* Students Modal */}
      <Modal
        isOpen={showStudentsModal}
        onClose={() => setShowStudentsModal(false)}
        title={`Students - ${selectedBatch?.name}`}
      >
        {studentsLoading ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            Loading students...
          </div>
        ) : studentsData?.students?.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            No students enrolled in this batch
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${T.borderSoft}`, background: "rgba(255,255,255,.02)" }}>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Student</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Email</th>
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
                        background: student.status === "enrolled" ? "rgba(34,197,94,.12)" : "rgba(148,163,184,.12)",
                        color: student.status === "enrolled" ? "#22c55e" : "#94a3b8",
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
      </Modal>
    </div>
  );
}
