import { useState } from "react";
import { 
  useAssignMentorMutation, 
  useListStaffQuery,
  useListMentorAssignmentsQuery,
  useGetMentorAssignmentQuery,
  useUpdateMentorAssignmentMutation,
} from "../../../redux/services/trainingApi";
import { T } from "../../../components/admin/superadmin/SuperAdminDashboard";
import {
  Briefcase, Plus, Search, RefreshCw, UserPlus, Calendar, Building2,
  CheckCircle, XCircle, Crown, Mail, Phone, MapPin, Edit, Eye, Trash2
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  active: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  completed: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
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

const AssignmentCard = ({ assignment, onEdit, onView, onDelete }) => {
  const statusBadge = STATUS_BADGES[assignment.status] || STATUS_BADGES.active;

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
            background: "rgba(139,92,226,.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Briefcase size={20} style={{ color: "#8b5cf6" }} />
          </div>
          <div>
            <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{assignment.role_title}</h3>
            <p style={{ fontSize: 11.5, color: T.textDim, marginTop: 2 }}>{assignment.company_name}</p>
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
          {assignment.status === "active" && <Briefcase size={12} />}
          {assignment.status === "completed" && <CheckCircle size={12} />}
          {assignment.status === "cancelled" && <XCircle size={12} />}
          {assignment.status}
        </span>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.textMuted }}>
          <Crown size={14} style={{ color: "#fbbf24" }} />
          Mentor ID: {assignment.mentor_id?.slice(0, 8)}...
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.textMuted }}>
          <Calendar size={14} />
          {assignment.start_date ? new Date(assignment.start_date).toLocaleDateString() : "Not set"}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
        <Button icon={Eye} variant="secondary" size="sm" onClick={() => onView(assignment)}>View</Button>
        <Button icon={Edit} variant="secondary" size="sm" onClick={() => onEdit(assignment)}>Edit</Button>
        <Button icon={Trash2} variant="danger" size="sm" onClick={() => onDelete(assignment)}>Delete</Button>
      </div>
    </div>
  );
};

export default function MentorAssignment() {
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [formData, setFormData] = useState({
    mentor_id: "",
    student_vendor_id: "",
    candidate_id: "",
    company_name: "",
    role_title: "",
    company_ref: "",
    start_date: "",
    end_date: "",
  });

  const [assignMentor, { isLoading: isAssigning }] = useAssignMentorMutation();
  const [updateAssignment, { isLoading: isUpdating }] = useUpdateMentorAssignmentMutation();
  const { data: mentorsData } = useListStaffQuery({ staff_type: "mentor", approval_status: "approved" });
  const { data: assignmentsData, isLoading: assignmentsLoading, refetch } = useListMentorAssignmentsQuery();
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [editFormData, setEditFormData] = useState({
    status: "",
    start_date: "",
    end_date: "",
  });

  const handleAssignMentor = async (e) => {
    e.preventDefault();

    // Validate that exactly one of student_vendor_id or candidate_id is provided
    const hasStudentId = !!formData.student_vendor_id;
    const hasCandidateId = !!formData.candidate_id;

    if ((hasStudentId && hasCandidateId) || (!hasStudentId && !hasCandidateId)) {
      toast.error("Please provide exactly one: Student Vendor ID or Candidate ID");
      return;
    }

    const dataToSubmit = {
      mentor_id: formData.mentor_id,
      company_name: formData.company_name,
      role_title: formData.role_title,
      ...(formData.company_ref && { company_ref: formData.company_ref }),
      ...(formData.start_date && { start_date: formData.start_date }),
      ...(formData.end_date && { end_date: formData.end_date }),
      ...(hasStudentId ? { student_vendor_id: formData.student_vendor_id } : { candidate_id: formData.candidate_id }),
    };

    try {
      await assignMentor(dataToSubmit).unwrap();
      toast.success("Mentor assigned successfully");
      setShowAssignModal(false);
      setFormData({
        mentor_id: "",
        student_vendor_id: "",
        candidate_id: "",
        company_name: "",
        role_title: "",
        company_ref: "",
        start_date: "",
        end_date: "",
      });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to assign mentor");
    }
  };

  const handleEdit = (assignment) => {
    setSelectedAssignment(assignment);
    setEditFormData({
      status: assignment.status,
      start_date: assignment.start_date || "",
      end_date: assignment.end_date || "",
    });
    setShowEditModal(true);
  };

  const handleUpdateAssignment = async (e) => {
    e.preventDefault();
    try {
      await updateAssignment({
        assignmentId: selectedAssignment.id,
        status: editFormData.status,
        start_date: editFormData.start_date,
        end_date: editFormData.end_date,
      }).unwrap();
      toast.success("Assignment updated successfully");
      setShowEditModal(false);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to update assignment");
    }
  };

  const handleDelete = async (assignment) => {
    if (!confirm(`Are you sure you want to cancel this mentor assignment?`)) return;
    try {
      await updateAssignment({
        assignmentId: assignment.id,
        status: "cancelled",
      }).unwrap();
      toast.success("Assignment cancelled successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to cancel assignment");
    }
  };

  const handleView = (assignment) => {
    toast.info("View details coming soon");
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
            {/* <Briefcase size={28} style={{ color: T.accent, marginRight: 8 }} /> */}
            Mentor Assignments
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Link approved mentors to students for internships
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
          <Button icon={Plus} onClick={() => setShowAssignModal(true)}>Assign Mentor</Button>
        </div>
      </div>

      {/* Info Banner */}
      <div style={{
        background: "linear-gradient(135deg,rgba(139,92,226,.1),rgba(59,130,246,.05))",
        border: `1px solid rgba(139,92,226,.2)`,
        borderRadius: 16,
        padding: "16px 20px",
        marginBottom: 20,
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: "rgba(139,92,226,.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          <Crown size={20} style={{ color: "#8b5cf6" }} />
        </div>
        <div>
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 14, marginBottom: 2 }}>
            About Mentor Assignments
          </h3>
          <p style={{ fontSize: 12, color: T.textMuted }}>
            Assign approved mentors to guide students through their internship programs. Each assignment links a mentor to a student for a specific role and company.
          </p>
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
            placeholder="Search assignments..."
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
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Assignments Grid */}
      {assignmentsLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading assignments...
        </div>
      ) : assignmentsData?.assignments?.length === 0 ? (
        <div style={{
          padding: "60px",
          display:'flex',
          flexDirection:'column',
          justifyContent:'center',
          alignItems:'center',
          textAlign: "center",
          color: T.textMuted,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
        }}>
          <Briefcase size={48} style={{ color: T.textDim, marginBottom: 16 }} />
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            No Mentor Assignments Found
          </h3>
          <p style={{ fontSize: 13, marginBottom: 16 }}>
            Assign mentors to students for internship guidance
          </p>
          <Button icon={Plus} onClick={() => setShowAssignModal(true)}>Assign Mentor</Button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
          {assignmentsData?.assignments?.map((assignment) => (
            <AssignmentCard
              key={assignment.id}
              assignment={assignment}
              onEdit={handleEdit}
              onView={handleView}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Assign Mentor Modal */}
      <Modal isOpen={showAssignModal} onClose={() => setShowAssignModal(false)} title="Assign Mentor to Student">
        <form onSubmit={handleAssignMentor}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Mentor ID *
              </label>
              <input
                type="text"
                required
                value={formData.mentor_id}
                onChange={(e) => setFormData({ ...formData, mentor_id: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="Enter mentor UUID"
              />
              {mentorsData?.staff?.length > 0 && (
                <div style={{ marginTop: 8, fontSize: 11, color: T.textMuted }}>
                  Available mentors: {mentorsData.staff.map(m => `${m.name} (${m.id.slice(0, 8)}...)`).join(", ")}
                </div>
              )}
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Student Type *
              </label>
              <select
                value={formData.student_vendor_id ? "student" : formData.candidate_id ? "candidate" : ""}
                onChange={(e) => {
                  if (e.target.value === "student") {
                    setFormData({ ...formData, student_vendor_id: "", candidate_id: "" });
                  } else if (e.target.value === "candidate") {
                    setFormData({ ...formData, student_vendor_id: "", candidate_id: "" });
                  }
                }}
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
                <option value="">Select type</option>
                <option value="student">Student Account</option>
                <option value="candidate">Campus Candidate</option>
              </select>
            </div>

            {formData.student_vendor_id !== undefined && (
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Student Vendor ID *
                </label>
                <input
                  type="text"
                  value={formData.student_vendor_id}
                  onChange={(e) => setFormData({ ...formData, student_vendor_id: e.target.value, candidate_id: "" })}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: `1px solid ${T.border}`,
                    background: T.bg,
                    fontSize: 13,
                    color: T.text,
                  }}
                  placeholder="Enter student vendor UUID"
                />
              </div>
            )}

            {formData.candidate_id !== undefined && (
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Candidate ID *
                </label>
                <input
                  type="text"
                  value={formData.candidate_id}
                  onChange={(e) => setFormData({ ...formData, candidate_id: e.target.value, student_vendor_id: "" })}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: `1px solid ${T.border}`,
                    background: T.bg,
                    fontSize: 13,
                    color: T.text,
                  }}
                  placeholder="Enter candidate UUID"
                />
              </div>
            )}

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Company Name *
              </label>
              <input
                type="text"
                required
                value={formData.company_name}
                onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="Enter company name"
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Role Title *
              </label>
              <input
                type="text"
                required
                value={formData.role_title}
                onChange={(e) => setFormData({ ...formData, role_title: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="Enter role title"
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Company Reference
              </label>
              <input
                type="text"
                value={formData.company_ref}
                onChange={(e) => setFormData({ ...formData, company_ref: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="Enter company reference (optional)"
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
              <Button variant="secondary" onClick={() => setShowAssignModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={isAssigning}>
                {isAssigning ? "Assigning..." : "Assign Mentor"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Edit Assignment Modal */}
      {showEditModal && (
        <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Assignment">
          <form onSubmit={handleUpdateAssignment}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Status
              </label>
              <select
                value={editFormData.status}
                onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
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
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Start Date
                </label>
                <input
                  type="date"
                  value={editFormData.start_date}
                  onChange={(e) => setEditFormData({ ...editFormData, start_date: e.target.value })}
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
                  value={editFormData.end_date}
                  onChange={(e) => setEditFormData({ ...editFormData, end_date: e.target.value })}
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
              <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={isUpdating}>
                {isUpdating ? "Updating..." : "Update Assignment"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
