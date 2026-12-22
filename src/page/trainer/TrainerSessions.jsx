import { useState } from "react";
import {
  useTrainerBatchesQuery,
  useCreateSessionMutation,
  useTrainerSessionsQuery,
  useUpdateSessionMutation,
  useDeleteSessionMutation,
} from "../../redux/services/trainingApi";
import { T } from "../../components/admin/superadmin/SuperAdminDashboard";
import {
  Calendar, Plus, Search, RefreshCw, Clock, CheckCircle, XCircle,
  Edit, Trash2, Play, Pause, Layers
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  scheduled: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
  in_progress: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  completed: { bg: "rgba(148,163,184,.12)", color: "#94a3b8", border: "1px solid rgba(148,163,184,.3)" },
  cancelled: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
};

const Button = ({ children, icon: Icon, onClick, variant = "primary", disabled = false }) => {
  const variants = {
    primary: { background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", border: "none" },
    secondary: { background: "rgba(34,197,94,.08)", color: T.accent, border: `1px solid ${T.accent}30` },
    danger: { background: "linear-gradient(135deg,#ef4444,#dc2626)", color: "#fff", border: "none" },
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
          maxWidth: 500,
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

export default function TrainerSessions() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [formData, setFormData] = useState({
    batch_id: "",
    title: "",
    description: "",
    scheduled_date: "",
    scheduled_time: "",
    duration_minutes: 60,
  });

  const { data: batchesData } = useTrainerBatchesQuery();
  const { data: sessionsData, isLoading, refetch } = useTrainerSessionsQuery();
  const [createSession, { isLoading: isCreating }] = useCreateSessionMutation();
  const [updateSession, { isLoading: isUpdating }] = useUpdateSessionMutation();
  const [deleteSession, { isLoading: isDeleting }] = useDeleteSessionMutation();

  const handleCreateSession = async (e) => {
    e.preventDefault();
    try {
      await createSession(formData).unwrap();
      toast.success("Session created successfully");
      setShowCreateModal(false);
      setFormData({
        batch_id: "",
        title: "",
        description: "",
        scheduled_date: "",
        scheduled_time: "",
        duration_minutes: 60,
      });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to create session");
    }
  };

  const handleUpdateStatus = async (sessionId, status) => {
    try {
      await updateSession({ sessionId, status }).unwrap();
      toast.success(`Session ${status} successfully`);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to update session");
    }
  };

  const handleDelete = async (sessionId) => {
    if (!confirm("Are you sure you want to delete this session?")) return;
    try {
      await deleteSession(sessionId).unwrap();
      toast.success("Session deleted successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to delete session");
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
            <Calendar size={28} style={{ color: T.accent, marginRight: 8 }} />
            Training Sessions
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Schedule and manage training sessions
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Create Session</Button>
        </div>
      </div>

      {/* Sessions List */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading sessions...
        </div>
      ) : sessionsData?.sessions?.length === 0 ? (
        <div style={{
          padding: "60px",
          textAlign: "center",
          color: T.textMuted,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
        }}>
          <Calendar size={48} style={{ color: T.textDim, marginBottom: 16 }} />
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            No Sessions Found
          </h3>
          <p style={{ fontSize: 13, marginBottom: 16 }}>
            Create your first training session
          </p>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Create Session</Button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
          {sessionsData?.sessions?.map((session) => (
            <div
              key={session.id}
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 16,
                padding: "20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{session.title}</h3>
                <span style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "4px 10px",
                  borderRadius: 8,
                  fontSize: 11,
                  fontWeight: 600,
                  ...STATUS_BADGES[session.status] || STATUS_BADGES.scheduled,
                }}>
                  {session.status}
                </span>
              </div>

              <p style={{ fontSize: 12, color: T.textMuted, marginBottom: 12 }}>
                {session.description || "No description"}
              </p>

              <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Layers size={14} />
                  {session.batch_name || "Batch"}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Clock size={14} />
                  {session.duration_minutes} min
                </span>
              </div>

              <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 12 }}>
                {session.scheduled_date ? new Date(session.scheduled_date).toLocaleString() : "Not scheduled"}
              </div>

              <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
                {session.status === "scheduled" && (
                  <Button
                    icon={Play}
                    variant="primary"
                    size="sm"
                    onClick={() => handleUpdateStatus(session.id, "in_progress")}
                    disabled={isUpdating}
                  >
                    Start
                  </Button>
                )}
                {session.status === "in_progress" && (
                  <Button
                    icon={CheckCircle}
                    variant="primary"
                    size="sm"
                    onClick={() => handleUpdateStatus(session.id, "completed")}
                    disabled={isUpdating}
                  >
                    Complete
                  </Button>
                )}
                <Button
                  icon={Trash2}
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(session.id)}
                  disabled={isDeleting}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Session Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Session">
        <form onSubmit={handleCreateSession}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Batch *
            </label>
            <select
              value={formData.batch_id}
              onChange={(e) => setFormData({ ...formData, batch_id: e.target.value })}
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 10,
                border: `1px solid ${T.border}`,
                background: T.bg,
                fontSize: 13,
                color: T.text,
              }}
            >
              <option value="">Select a batch...</option>
              {batchesData?.batches?.map((batch) => (
                <option key={batch.id} value={batch.id}>
                  {batch.name}
                </option>
              ))}
            </select>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 10,
                border: `1px solid ${T.border}`,
                background: T.bg,
                fontSize: 13,
                color: T.text,
              }}
              placeholder="Session title"
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 10,
                border: `1px solid ${T.border}`,
                background: T.bg,
                fontSize: 13,
                color: T.text,
                resize: "vertical",
              }}
              placeholder="Session description"
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Date *
              </label>
              <input
                type="date"
                value={formData.scheduled_date}
                onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Time *
              </label>
              <input
                type="time"
                value={formData.scheduled_time}
                onChange={(e) => setFormData({ ...formData, scheduled_time: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
              />
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Duration (minutes)
            </label>
            <input
              type="number"
              value={formData.duration_minutes}
              onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value) })}
              min="15"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 10,
                border: `1px solid ${T.border}`,
                background: T.bg,
                fontSize: 13,
                color: T.text,
              }}
            />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button type="submit" disabled={isCreating}>
              {isCreating ? "Creating..." : "Create Session"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
