import { useState } from "react";
import {
  useTrainerBatchesQuery,
  useCreateAssignmentMutation,
  useTrainerAssignmentsQuery,
  useUpdateAssignmentMutation,
  useDeleteAssignmentMutation,
  useAssignmentSubmissionsQuery,
  useGradeSubmissionMutation,
} from "../../redux/services/trainingApi";
import { T } from "../../components/admin/superadmin/SuperAdminDashboard";
import {
  FileCheck, Plus, Search, RefreshCw, Edit, Trash2, CheckCircle,
  XCircle, Layers, Clock, Award
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  active: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  closed: { bg: "rgba(148,163,184,.12)", color: "#94a3b8", border: "1px solid rgba(148,163,184,.3)" },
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

export default function TrainerAssignments() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSubmissionsModal, setShowSubmissionsModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [formData, setFormData] = useState({
    batch_id: "",
    title: "",
    description: "",
    assignment_type: "assignment",
    due_date: "",
    max_score: 100,
  });
  const [gradeData, setGradeData] = useState({});

  const { data: batchesData } = useTrainerBatchesQuery();
  const { data: assignmentsData, isLoading, refetch } = useTrainerAssignmentsQuery();
  const { data: submissionsData, isLoading: submissionsLoading } = useAssignmentSubmissionsQuery(selectedAssignment?.id, { skip: !selectedAssignment?.id });
  const [createAssignment, { isLoading: isCreating }] = useCreateAssignmentMutation();
  const [updateAssignment, { isLoading: isUpdating }] = useUpdateAssignmentMutation();
  const [deleteAssignment, { isLoading: isDeleting }] = useDeleteAssignmentMutation();
  const [gradeSubmission, { isLoading: isGrading }] = useGradeSubmissionMutation();

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    try {
      await createAssignment(formData).unwrap();
      toast.success("Assignment created successfully");
      setShowCreateModal(false);
      setFormData({
        batch_id: "",
        title: "",
        description: "",
        assignment_type: "assignment",
        due_date: "",
        max_score: 100,
      });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to create assignment");
    }
  };

  const handleDelete = async (assignmentId) => {
    if (!confirm("Are you sure you want to delete this assignment?")) return;
    try {
      await deleteAssignment(assignmentId).unwrap();
      toast.success("Assignment deleted successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to delete assignment");
    }
  };

  const handleCloseAssignment = async (assignmentId) => {
    try {
      await updateAssignment({ assignmentId, status: "closed" }).unwrap();
      toast.success("Assignment closed successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to close assignment");
    }
  };

  const handleViewSubmissions = (assignment) => {
    setSelectedAssignment(assignment);
    setGradeData({});
    setShowSubmissionsModal(true);
  };

  const handleGrade = async (submissionId) => {
    const score = gradeData[submissionId];
    if (!score || score < 0 || score > selectedAssignment.max_score) {
      toast.error(`Please enter a valid score (0-${selectedAssignment.max_score})`);
      return;
    }
    try {
      await gradeSubmission({
        submissionId,
        score: parseInt(score),
        feedback: gradeData[`feedback_${submissionId}`] || "",
      }).unwrap();
      toast.success("Submission graded successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to grade submission");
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
            <FileCheck size={28} style={{ color: T.accent, marginRight: 8 }} />
            Assignments
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Create and manage student assignments
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Create Assignment</Button>
        </div>
      </div>

      {/* Assignments List */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading assignments...
        </div>
      ) : assignmentsData?.assignments?.length === 0 ? (
        <div style={{
          padding: "60px",
          textAlign: "center",
          color: T.textMuted,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
        }}>
          <FileCheck size={48} style={{ color: T.textDim, marginBottom: 16 }} />
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            No Assignments Found
          </h3>
          <p style={{ fontSize: 13, marginBottom: 16 }}>
            Create your first assignment
          </p>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Create Assignment</Button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
          {assignmentsData?.assignments?.map((assignment) => (
            <div
              key={assignment.id}
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 16,
                padding: "20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{assignment.title}</h3>
                <span style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "4px 10px",
                  borderRadius: 8,
                  fontSize: 11,
                  fontWeight: 600,
                  ...STATUS_BADGES[assignment.status] || STATUS_BADGES.active,
                }}>
                  {assignment.status}
                </span>
              </div>

              <p style={{ fontSize: 12, color: T.textMuted, marginBottom: 12 }}>
                {assignment.description || "No description"}
              </p>

              <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Layers size={14} />
                  {assignment.batch_name || "Batch"}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Award size={14} />
                  Max: {assignment.max_score}
                </span>
              </div>

              <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 12 }}>
                {assignment.due_date ? `Due: ${new Date(assignment.due_date).toLocaleDateString()}` : "No due date"}
              </div>

              <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
                <Button
                  icon={Award}
                  variant="secondary"
                  size="sm"
                  onClick={() => handleViewSubmissions(assignment)}
                >
                  Submissions
                </Button>
                {assignment.status === "active" && (
                  <Button
                    icon={CheckCircle}
                    variant="secondary"
                    size="sm"
                    onClick={() => handleCloseAssignment(assignment.id)}
                    disabled={isUpdating}
                  >
                    Close
                  </Button>
                )}
                <Button
                  icon={Trash2}
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(assignment.id)}
                  disabled={isDeleting}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Assignment Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Assignment">
        <form onSubmit={handleCreateAssignment}>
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
              placeholder="Assignment title"
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Type *
            </label>
            <select
              value={formData.assignment_type}
              onChange={(e) => setFormData({ ...formData, assignment_type: e.target.value })}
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
              <option value="assignment">Assignment</option>
              <option value="quiz">Quiz</option>
              <option value="project">Project</option>
            </select>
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
              placeholder="Assignment description"
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Due Date
              </label>
              <input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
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
                Max Score
              </label>
              <input
                type="number"
                value={formData.max_score}
                onChange={(e) => setFormData({ ...formData, max_score: parseInt(e.target.value) })}
                min="1"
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
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button type="submit" disabled={isCreating}>
              {isCreating ? "Creating..." : "Create Assignment"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Submissions Modal */}
      <Modal
        isOpen={showSubmissionsModal}
        onClose={() => setShowSubmissionsModal(false)}
        title={`Submissions - ${selectedAssignment?.title}`}
      >
        {submissionsLoading ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            Loading submissions...
          </div>
        ) : submissionsData?.submissions?.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            No submissions yet
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${T.borderSoft}`, background: "rgba(255,255,255,.02)" }}>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Student</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Submitted</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Score</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissionsData?.submissions?.map((submission) => (
                  <tr key={submission.id} style={{ borderBottom: `1px solid rgba(255,255,255,.04)` }}>
                    <td style={{ padding: "12px", color: T.text, fontWeight: 600, fontSize: 12 }}>
                      {submission.student_name}
                    </td>
                    <td style={{ padding: "12px", fontSize: 12, color: T.textMuted }}>
                      {new Date(submission.submitted_at).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "12px", fontSize: 12, color: T.textMuted }}>
                      {submission.score !== null ? `${submission.score}/${selectedAssignment?.max_score}` : "Not graded"}
                    </td>
                    <td style={{ padding: "12px" }}>
                      {submission.score === null ? (
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <input
                            type="number"
                            min="0"
                            max={selectedAssignment?.max_score}
                            placeholder="Score"
                            value={gradeData[submission.id] || ""}
                            onChange={(e) => setGradeData({ ...gradeData, [submission.id]: e.target.value })}
                            style={{
                              width: 60,
                              padding: "6px 8px",
                              borderRadius: 6,
                              border: `1px solid ${T.border}`,
                              background: T.bg,
                              fontSize: 12,
                              color: T.text,
                            }}
                          />
                          <Button
                            icon={Award}
                            variant="primary"
                            size="sm"
                            onClick={() => handleGrade(submission.id)}
                            disabled={isGrading}
                          >
                            Grade
                          </Button>
                        </div>
                      ) : (
                        <span style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          padding: "3px 8px",
                          borderRadius: 6,
                          fontSize: 10.5,
                          fontWeight: 600,
                          background: "rgba(34,197,94,.12)",
                          color: "#22c55e",
                        }}>
                          <CheckCircle size={10} />
                          Graded
                        </span>
                      )}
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
