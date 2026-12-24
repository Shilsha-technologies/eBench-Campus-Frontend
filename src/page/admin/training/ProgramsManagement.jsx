import { useState } from "react";
import { 
  useCreateProgramMutation,
  useListProgramsQuery,
  useGetProgramQuery,
  useUpdateProgramMutation,
  useDeleteProgramMutation
} from "../../../redux/services/trainingApi";
import { T } from "../../../components/admin/superadmin/SuperAdminDashboard";
import {
  BookOpen, Plus, Search, Filter, RefreshCw, Clock, Calendar,
  CheckCircle, XCircle, Edit, Eye, Trash2, Zap, Brain, MessageSquare,
  Briefcase
} from "lucide-react";
import toast from "react-hot-toast";

const TRACK_ICONS = {
  communication: MessageSquare,
  technical: Brain,
  soft_skills: Briefcase,
  interview_prep: Zap,
};

const TRACK_COLORS = {
  communication: "#3b82f6",
  technical: "#8b5cf6",
  soft_skills: "#f59e0b",
  interview_prep: "#22c55e",
};

const STATUS_BADGES = {
  active: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  inactive: { bg: "rgba(148,163,184,.12)", color: "#94a3b8", border: "1px solid rgba(148,163,184,.3)" },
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
      background: "rgba(0,0,0,.5)",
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

const ProgramCard = ({ program, onEdit, onDelete }) => {
  const TrackIcon = TRACK_ICONS[program.track] || BookOpen;
  const trackColor = TRACK_COLORS[program.track] || "#64748b";

  return (
    <div style={{
      background: T.surface,
      border: `1px solid ${T.border}`,
      borderRadius: 16,
      padding: "20px",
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
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: `${trackColor}15`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <TrackIcon size={20} style={{ color: trackColor }} />
          </div>
          <div>
            <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{program.title}</h3>
            <p style={{ fontSize: 11.5, color: T.textDim, marginTop: 2 }}>{program.track}</p>
          </div>
        </div>
        <span style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          padding: "4px 10px",
          borderRadius: 8,
          fontSize: 11,
          fontWeight: 600,
          ...STATUS_BADGES[program.is_active ? "active" : "inactive"],
        }}>
          {program.is_active ? <CheckCircle size={12} /> : <XCircle size={12} />}
          {program.is_active ? "Active" : "Inactive"}
        </span>
      </div>

      {program.description && (
        <p style={{ fontSize: 12, color: T.textMuted, marginBottom: 12, lineHeight: 1.5 }}>
          {program.description}
        </p>
      )}

      <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.textMuted }}>
          <Calendar size={14} />
          {program.duration_weeks} week{program.duration_weeks !== 1 ? "s" : ""}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.textMuted }}>
          <Clock size={14} />
          Created {new Date(program.created_at).toLocaleDateString()}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
        <Button icon={Eye} variant="secondary" size="sm">View</Button>
        <Button icon={Edit} variant="secondary" size="sm" onClick={() => onEdit(program)}>Edit</Button>
        <Button icon={Trash2} variant="danger" size="sm" onClick={() => onDelete(program)}>Delete</Button>
      </div>
    </div>
  );
};

export default function ProgramsManagement() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    track: "communication",
    duration_weeks: 4,
  });

  const [createProgram, { isLoading: isCreating }] = useCreateProgramMutation();
  const { data: programsData, isLoading, refetch } = useListProgramsQuery();
  const [updateProgram, { isLoading: isUpdating }] = useUpdateProgramMutation();
  const [deleteProgram, { isLoading: isDeleting }] = useDeleteProgramMutation();

  const programs = programsData?.programs || [];

  const handleCreateProgram = async (e) => {
    e.preventDefault();
    try {
      await createProgram(formData).unwrap();
      toast.success("Program created successfully");
      setShowCreateModal(false);
      setFormData({ title: "", description: "", track: "communication", duration_weeks: 4 });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to create program");
    }
  };

  const handleEdit = (program) => {
    setSelectedProgramId(program.id);
    setFormData({
      title: program.title,
      description: program.description || "",
      track: program.track,
      duration_weeks: program.duration_weeks,
    });
    setShowEditModal(true);
  };

  const handleUpdateProgram = async (e) => {
    e.preventDefault();
    if (!selectedProgramId) return;
    try {
      await updateProgram({ programId: selectedProgramId, ...formData }).unwrap();
      toast.success("Program updated successfully");
      setShowEditModal(false);
      setSelectedProgramId(null);
      setFormData({ title: "", description: "", track: "communication", duration_weeks: 4 });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to update program");
    }
  };

  const handleDelete = async (program) => {
    if (!confirm(`Are you sure you want to delete "${program.title}"?`)) return;
    try {
      await deleteProgram(program.id).unwrap();
      toast.success("Program deleted successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to delete program");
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
            {/* <BookOpen size={28} style={{ color: T.accent, marginRight: 8 }} /> */}
            Programs Management
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Create and manage training programs
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary">Refresh</Button>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Create Program</Button>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 16,
        padding: "16px 20px",
        marginBottom: 20,
        display: "flex",
        gap: 12,
        flexWrap: "wrap",
        alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 200 }}>
          <Search size={16} style={{ color: T.textDim }} />
          <input
            type="text"
            placeholder="Search programs..."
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
        <select
          style={{
            padding: "8px 12px",
            borderRadius: 8,
            border: `1px solid ${T.border}`,
            background: T.bg,
            fontSize: 12,
            color: T.text,
            cursor: "pointer",
          }}
        >
          <option value="">All Tracks</option>
          <option value="communication">Communication</option>
          <option value="technical">Technical</option>
          <option value="soft_skills">Soft Skills</option>
          <option value="interview_prep">Interview Prep</option>
        </select>
        <select
          style={{
            padding: "8px 12px",
            borderRadius: 8,
            border: `1px solid ${T.border}`,
            background: T.bg,
            fontSize: 12,
            color: T.text,
            cursor: "pointer",
          }}
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Programs Grid */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading programs...
        </div>
      ) : programs.length === 0 ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          No programs found
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
          {programs.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Create Program Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Program">
        <form onSubmit={handleCreateProgram}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="Enter program title"
              />
            </div>
            <div>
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
                placeholder="Enter program description"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Track *
              </label>
              <select
                value={formData.track}
                onChange={(e) => setFormData({ ...formData, track: e.target.value })}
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
                <option value="communication">Communication</option>
                <option value="technical">Technical</option>
                <option value="soft_skills">Soft Skills</option>
                <option value="interview_prep">Interview Prep</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Duration (weeks)
              </label>
              <input
                type="number"
                min="1"
                max="104"
                value={formData.duration_weeks}
                onChange={(e) => setFormData({ ...formData, duration_weeks: parseInt(e.target.value) || 1 })}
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
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={isCreating}>
                {isCreating ? "Creating..." : "Create Program"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Edit Program Modal */}
      <Modal isOpen={showEditModal} onClose={() => { setShowEditModal(false); setSelectedProgramId(null); }} title="Edit Program">
        <form onSubmit={handleUpdateProgram}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="Enter program title"
              />
            </div>
            <div>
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
                placeholder="Enter program description"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Track *
              </label>
              <select
                value={formData.track}
                onChange={(e) => setFormData({ ...formData, track: e.target.value })}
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
                <option value="communication">Communication</option>
                <option value="technical">Technical</option>
                <option value="soft_skills">Soft Skills</option>
                <option value="interview_prep">Interview Prep</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Duration (weeks)
              </label>
              <input
                type="number"
                min="1"
                max="104"
                value={formData.duration_weeks}
                onChange={(e) => setFormData({ ...formData, duration_weeks: parseInt(e.target.value) || 1 })}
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
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <Button variant="secondary" onClick={() => { setShowEditModal(false); setSelectedProgramId(null); }}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={isUpdating}>
                {isUpdating ? "Updating..." : "Update Program"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
