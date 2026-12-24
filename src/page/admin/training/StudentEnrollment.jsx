import { useState } from "react";
import {
  useListBatchesQuery,
  useEnrollStudentsMutation,
  useGetBatchEnrollmentsQuery,
  useDropEnrollmentMutation
} from "../../../redux/services/trainingApi";
import { T } from "../../../components/admin/superadmin/SuperAdminDashboard";
import {
  UserPlus, Search, RefreshCw, Layers, Users, CheckCircle, XCircle,
  Calendar, Plus, Trash2, FileText, GraduationCap
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  enrolled: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  dropped: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
  completed: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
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
          maxWidth: 600,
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

export default function StudentEnrollment() {
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showEnrollmentsModal, setShowEnrollmentsModal] = useState(false);
  const [enrollmentType, setEnrollmentType] = useState("student_vendor_id");
  const [studentIds, setStudentIds] = useState("");

  const { data: batchesData, isLoading: batchesLoading, refetch } = useListBatchesQuery({ status: "active" });
  const { data: enrollmentsData, isLoading: enrollmentsLoading } = useGetBatchEnrollmentsQuery(selectedBatch?.id, { skip: !selectedBatch?.id });
  const [enrollStudents, { isLoading: isEnrolling }] = useEnrollStudentsMutation();
  const [dropEnrollment, { isLoading: isDropping }] = useDropEnrollmentMutation();

  const handleEnrollStudents = async (e) => {
    e.preventDefault();
    if (!selectedBatch) return;

    const ids = studentIds.split("\n").map(id => id.trim()).filter(id => id);
    if (ids.length === 0) {
      toast.error("Please enter at least one student ID");
      return;
    }

    const students = ids.map(id => ({
      [enrollmentType]: id,
    }));

    try {
      const result = await enrollStudents({ batchId: selectedBatch.id, students }).unwrap();
      toast.success(result.message || `${result.enrolled?.length || 0} student(s) enrolled successfully`);
      setShowEnrollModal(false);
      setStudentIds("");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to enroll students");
    }
  };

  const handleDropEnrollment = async (enrollmentId) => {
    if (!confirm("Are you sure you want to drop this student from the batch?")) return;
    try {
      await dropEnrollment(enrollmentId).unwrap();
      toast.success("Student dropped successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to drop student");
    }
  };

  const activeBatches = batchesData?.batches?.filter(b => b.status === "active" || b.status === "draft") || [];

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
            {/* <UserPlus size={28} style={{ color: T.accent, marginRight: 8 }} /> */}
            Student Enrollment
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Enroll students into training batches
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
        </div>
      </div>

      {/* Batches Selection */}
      <div style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 16,
        padding: "20px",
        marginBottom: 24,
      }}>
        <h2 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
          <Layers size={18} style={{ color: T.accent }} />
          Select Batch
        </h2>
        {batchesLoading ? (
          <div style={{ padding: "20px", textAlign: "center", color: T.textMuted }}>
            Loading batches...
          </div>
        ) : activeBatches.length === 0 ? (
          <div style={{ padding: "20px", textAlign: "center", color: T.textMuted }}>
            No active or draft batches available
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 12 }}>
            {activeBatches.map((batch) => (
              <div
                key={batch.id}
                onClick={() => setSelectedBatch(batch)}
                style={{
                  padding: "16px",
                  borderRadius: 12,
                  border: `2px solid ${selectedBatch?.id === batch.id ? T.accent : T.border}`,
                  background: selectedBatch?.id === batch.id ? "rgba(34,197,94,.05)" : "transparent",
                  cursor: "pointer",
                  transition: "all .2s",
                }}
                onMouseEnter={e => {
                  if (selectedBatch?.id !== batch.id) {
                    e.currentTarget.style.background = "rgba(34,197,94,.03)";
                  }
                }}
                onMouseLeave={e => {
                  if (selectedBatch?.id !== batch.id) {
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "rgba(34,197,94,.15)",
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
                <div style={{ display: "flex", gap: 12, fontSize: 11.5, color: T.textMuted }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Users size={12} />
                    {batch.students || 0} enrolled
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    Capacity: {batch.capacity || "Unlimited"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Batch Actions */}
      {selectedBatch && (
        <div style={{
          background: "linear-gradient(135deg,rgba(34,197,94,.1),rgba(16,185,129,.05))",
          border: `1px solid ${T.border}`,
          borderRadius: 16,
          padding: "20px",
          marginBottom: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16 }}>{selectedBatch.name}</h3>
              <p style={{ fontSize: 12, color: T.textMuted }}>
                {selectedBatch.program_title} • {selectedBatch.students || 0} students enrolled
              </p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Button icon={Users} variant="secondary" onClick={() => setShowEnrollmentsModal(true)}>
                View Enrollments
              </Button>
              <Button icon={Plus} onClick={() => setShowEnrollModal(true)}>
                Enroll Students
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Enroll Students Modal */}
      <Modal isOpen={showEnrollModal} onClose={() => setShowEnrollModal(false)} title="Enroll Students">
        <form onSubmit={handleEnrollStudents}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Enrollment Type *
              </label>
              <select
                value={enrollmentType}
                onChange={(e) => setEnrollmentType(e.target.value)}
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
                <option value="student_vendor_id">Student Vendor ID</option>
                <option value="candidate_id">Candidate ID</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                {enrollmentType === "student_vendor_id" ? "Student Vendor IDs" : "Candidate IDs"} *
              </label>
              <textarea
                required
                value={studentIds}
                onChange={(e) => setStudentIds(e.target.value)}
                rows={6}
                placeholder={`Enter IDs (one per line):
uuid-1
uuid-2
uuid-3`}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                  fontFamily: "monospace",
                  resize: "vertical",
                }}
              />
              <p style={{ fontSize: 11, color: T.textDim, marginTop: 4 }}>
                Enter one ID per line. Maximum 500 students at a time.
              </p>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <Button variant="secondary" onClick={() => setShowEnrollModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={isEnrolling}>
                {isEnrolling ? "Enrolling..." : "Enroll Students"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* View Enrollments Modal */}
      <Modal isOpen={showEnrollmentsModal} onClose={() => setShowEnrollmentsModal(false)} title="Batch Enrollments">
        {enrollmentsLoading ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            Loading enrollments...
          </div>
        ) : enrollmentsData?.enrollments?.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            No enrollments found for this batch
          </div>
        ) : (
          <div style={{ maxHeight: "400px", overflowY: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${T.borderSoft}`, background: "rgba(255,255,255,.02)" }}>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Student</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Status</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Progress</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Enrolled</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrollmentsData?.enrollments?.map((enrollment) => (
                  <tr key={enrollment.enrollment_id} style={{ borderBottom: `1px solid rgba(255,255,255,.04)` }}>
                    <td style={{ padding: "12px" }}>
                      <div>
                        <p style={{ color: T.text, fontWeight: 600, fontSize: 12 }}>{enrollment.student_name}</p>
                        <p style={{ fontSize: 11, color: T.textDim }}>{enrollment.student_email}</p>
                      </div>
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
                        ...STATUS_BADGES[enrollment.status],
                      }}>
                        {enrollment.status === "enrolled" && <CheckCircle size={10} />}
                        {enrollment.status === "dropped" && <XCircle size={10} />}
                        {enrollment.status === "completed" && <GraduationCap size={10} />}
                        {enrollment.status}
                      </span>
                    </td>
                    <td style={{ padding: "12px", fontSize: 12, color: T.textMuted }}>
                      {enrollment.progress_pct ? `${enrollment.progress_pct.toFixed(1)}%` : "0%"}
                    </td>
                    <td style={{ padding: "12px", fontSize: 11, color: T.textMuted }}>
                      {new Date(enrollment.enrolled_at).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "12px" }}>
                      {enrollment.status === "enrolled" && (
                        <Button
                          icon={Trash2}
                          variant="danger"
                          size="sm"
                          onClick={() => handleDropEnrollment(enrollment.enrollment_id)}
                          disabled={isDropping}
                        >
                          Drop
                        </Button>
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
