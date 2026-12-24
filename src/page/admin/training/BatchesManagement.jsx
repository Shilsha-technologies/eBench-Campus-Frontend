import { useState } from "react";
import {
  useListBatchesQuery,
  useCreateBatchMutation,
  useUpdateBatchMutation,
  useAssignTrainerToBatchMutation,
  useGetBatchEnrollmentsQuery,
  useGetBatchQuery,
  useDeleteBatchMutation,
  useListProgramsQuery,
  useListStaffQuery,
} from "../../../redux/services/trainingApi";
import { T } from "../../../components/admin/superadmin/SuperAdminDashboard";
import {
  Layers, Plus, Search, Filter, RefreshCw, Calendar, Users,
  CheckCircle, XCircle, Clock, Play, Pause, Edit, Eye, UserPlus,
  ChevronDown, ChevronUp, Trash2
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  draft: { bg: "rgba(148,163,184,.12)", color: "#94a3b8", border: "1px solid rgba(148,163,184,.3)" },
  active: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  completed: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
  cancelled: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
};

const Button = ({ children, icon: Icon, onClick, variant = "primary", disabled = false, size = "md" }) => {
  const variants = {
    primary: { background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", border: "none" },
    secondary: { background: "rgba(34,197,94,.08)", color: T.accent, border: `1px solid ${T.accent}30` },
    danger: { background: "linear-gradient(135deg,#ef4444,#dc2626)", color: "#fff", border: "none" },
    success: { background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", border: "none" },
  };
  const sizes = {
    sm: { padding: "6px 10px", fontSize: 11 },
    md: { padding: "8px 14px", fontSize: 12 },
  };
  const v = variants[variant];
  const s = sizes[size];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        borderRadius: 10,
        fontWeight: 600,
        fontFamily: "'DM Sans',sans-serif",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all .2s",
        border: v.border,
        background: disabled ? "rgba(148,163,184,.2)" : v.background,
        color: disabled ? "#94a3b8" : v.color,
        opacity: disabled ? 0.6 : 1,
        ...s,
      }}
    >
      {Icon && <Icon size={size === "sm" ? 12 : 14} />}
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

const BatchCard = ({ batch, onActivate, onAssignTrainer, onViewEnrollments, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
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
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: "rgba(34,197,94,.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Layers size={20} style={{ color: T.accent }} />
          </div>
          <div>
            <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{batch.name}</h3>
            <p style={{ fontSize: 11.5, color: T.textDim, marginTop: 2 }}>{batch.program_title || "Program"}</p>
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
          ...statusBadge,
        }}>
          {batch.status === "active" && <Play size={12} />}
          {batch.status === "draft" && <Clock size={12} />}
          {batch.status === "completed" && <CheckCircle size={12} />}
          {batch.status === "cancelled" && <XCircle size={12} />}
          {batch.status}
        </span>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.textMuted }}>
          <Calendar size={14} />
          {batch.start_date ? new Date(batch.start_date).toLocaleDateString() : "Not set"}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.textMuted }}>
          <Users size={14} />
          {batch.students || 0} enrolled
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.textMuted }}>
          Capacity: {batch.capacity || "Unlimited"}
        </div>
      </div>

      {batch.trainer_name && (
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 12,
          color: T.textMuted,
          marginBottom: 12,
          padding: "6px 10px",
          background: "rgba(34,197,94,.06)",
          borderRadius: 8,
        }}>
          <UserPlus size={14} style={{ color: T.accent }} />
          Trainer: {batch.trainer_name}
        </div>
      )}

      <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
        <Button icon={Eye} variant="secondary" size="sm" onClick={() => onViewEnrollments(batch)}>Enrollments</Button>
        {batch.status === "draft" && (
          <Button icon={Play} variant="success" size="sm" onClick={() => onActivate(batch)}>Activate</Button>
        )}
        {batch.status === "draft" && !batch.trainer_id && (
          <Button icon={UserPlus} variant="primary" size="sm" onClick={() => onAssignTrainer(batch)}>Assign Trainer</Button>
        )}
        <Button icon={Edit} variant="secondary" size="sm">Edit</Button>
        <Button icon={Trash2} variant="danger" size="sm" onClick={() => onDelete(batch)}>Delete</Button>
      </div>
    </div>
  );
};

export default function BatchesManagement() {
  const [filters, setFilters] = useState({ status: "", track: "", trainer_id: "" });
  const [page, setPage] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [formData, setFormData] = useState({
    program_id: "",
    name: "",
    capacity: 0,
    start_date: "",
    end_date: "",
  });
  const [assignFormData, setAssignFormData] = useState({ trainer_id: "" });

  const { data, isLoading, refetch } = useListBatchesQuery({
    ...filters,
    page,
    limit: 20,
  });

  const { data: programsData } = useListProgramsQuery();
  const { data: staffData } = useListStaffQuery({ staff_type: "trainer", approval_status: "approved" });

  const [createBatch, { isLoading: isCreating }] = useCreateBatchMutation();
  const [updateBatch, { isLoading: isUpdating }] = useUpdateBatchMutation();
  const [assignTrainer, { isLoading: isAssigning }] = useAssignTrainerToBatchMutation();
  const [deleteBatch, { isLoading: isDeleting }] = useDeleteBatchMutation();

  const handleCreateBatch = async (e) => {
    e.preventDefault();
    try {
      await createBatch(formData).unwrap();
      toast.success("Batch created successfully");
      setShowCreateModal(false);
      setFormData({ program_id: "", name: "", capacity: 0, start_date: "", end_date: "" });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to create batch");
    }
  };

  const handleActivate = async (batch) => {
    try {
      await updateBatch({ batchId: batch.id, status: "active" }).unwrap();
      toast.success("Batch activated successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to activate batch");
    }
  };

  const handleAssignTrainer = async (e) => {
    e.preventDefault();
    if (!selectedBatch) return;
    try {
      await assignTrainer({ batchId: selectedBatch.id, trainerId: assignFormData.trainer_id }).unwrap();
      toast.success("Trainer assigned successfully");
      setShowAssignModal(false);
      setAssignFormData({ trainer_id: "" });
      setSelectedBatch(null);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to assign trainer");
    }
  };

  const handleViewEnrollments = (batch) => {
    toast.info("Enrollments view coming soon");
  };

  const handleDelete = async (batch) => {
    if (!confirm(`Are you sure you want to delete "${batch.name}"?`)) return;
    try {
      await deleteBatch(batch.id).unwrap();
      toast.success("Batch deleted successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to delete batch");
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
            {/* <Layers size={28} style={{ color: T.accent, marginRight: 8 }} /> */}
            Batches Management
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Create and manage training batches
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Create Batch</Button>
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
            placeholder="Search batches..."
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
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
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
          <option value="draft">Draft</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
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
          <option value="">All Tracks</option>
          <option value="communication">Communication</option>
          <option value="technical">Technical</option>
          <option value="soft_skills">Soft Skills</option>
          <option value="interview_prep">Interview Prep</option>
        </select>
      </div>

      {/* Batches Grid */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading batches...
        </div>
      ) : data?.batches?.length === 0 ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          No batches found
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
          {data?.batches?.map((batch) => (
            <BatchCard
              key={batch.id}
              batch={batch}
              onActivate={handleActivate}
              onAssignTrainer={(batch) => {
                setSelectedBatch(batch);
                setShowAssignModal(true);
              }}
              onViewEnrollments={handleViewEnrollments}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {data && data.total > 20 && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
          <p style={{ fontSize: 12, color: T.textMuted }}>
            Showing {((page - 1) * 20) + 1} to {Math.min(page * 20, data.total)} of {data.total}
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <Button
              variant="secondary"
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <Button
              variant="secondary"
              onClick={() => setPage(p => p + 1)}
              disabled={page * 20 >= data.total}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Create Batch Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Batch">
        <form onSubmit={handleCreateBatch}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Program *
              </label>
              <select
                required
                value={formData.program_id}
                onChange={(e) => setFormData({ ...formData, program_id: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                  cursor: "pointer",
                }}
              >
                <option value="">Select a program</option>
                {programsData?.programs?.map((program) => (
                  <option key={program.id} value={program.id}>
                    {program.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Batch Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="Enter batch name"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Capacity
              </label>
              <input
                type="number"
                min="1"
                max="5000"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 30 })}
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
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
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
                  End Date
                </label>
                <input
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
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
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={isCreating}>
                {isCreating ? "Creating..." : "Create Batch"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Assign Trainer Modal */}
      <Modal isOpen={showAssignModal} onClose={() => setShowAssignModal(false)} title="Assign Trainer">
        <form onSubmit={handleAssignTrainer}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Trainer *
              </label>
              <select
                required
                value={assignFormData.trainer_id}
                onChange={(e) => setAssignFormData({ ...assignFormData, trainer_id: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                  cursor: "pointer",
                }}
              >
                <option value="">Select a trainer</option>
                {staffData?.staff
                  ?.filter((staff) => !staff.is_disabled)
                  .map((trainer) => (
                  <option key={trainer.id} value={trainer.id}>
                    {trainer.name} ({trainer.email})
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <Button variant="secondary" onClick={() => setShowAssignModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={isAssigning}>
                {isAssigning ? "Assigning..." : "Assign Trainer"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
