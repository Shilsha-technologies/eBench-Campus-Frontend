import { useState } from "react";
import {
  useMentorInternsQuery,
  useMentorInternLogsQuery,
  useReviewWorkLogMutation,
  useSubmitInternReviewMutation,
} from "../../redux/services/trainingApi";
import { T } from "../../components/admin/superadmin/SuperAdminDashboard";
import {
  Users, Briefcase, CheckCircle, XCircle, Clock, FileText,
  Search, RefreshCw, Eye, Award, Calendar
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  active: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  completed: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
  cancelled: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
};

const REVIEW_STATUS_BADGES = {
  pending: { bg: "rgba(251,191,36,.12)", color: "#fbbf24", border: "1px solid rgba(251,191,36,.3)" },
  approved: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  rejected: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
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

export default function MentorInterns() {
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [showLogsModal, setShowLogsModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewData, setReviewData] = useState({
    log_id: "",
    status: "",
    feedback: "",
  });
  const [internReviewData, setInternReviewData] = useState({
    internship_id: "",
    review_type: "mid",
    rating: 5,
    feedback: "",
  });

  const { data: internsData, isLoading, refetch } = useMentorInternsQuery();
  const { data: logsData, isLoading: logsLoading } = useMentorInternLogsQuery(selectedIntern?.id, { skip: !selectedIntern?.id });
  const [reviewWorkLog, { isLoading: isReviewing }] = useReviewWorkLogMutation();
  const [submitInternReview, { isLoading: isSubmittingReview }] = useSubmitInternReviewMutation();

  const handleViewLogs = (intern) => {
    setSelectedIntern(intern);
    setShowLogsModal(true);
  };

  const handleReviewLog = (logId) => {
    setReviewData({
      log_id: logId,
      status: "",
      feedback: "",
    });
    setShowReviewModal(true);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      await reviewWorkLog(reviewData).unwrap();
      toast.success("Work log reviewed successfully");
      setShowReviewModal(false);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to review work log");
    }
  };

  const handleSubmitInternReview = async (e) => {
    e.preventDefault();
    try {
      await submitInternReview(internReviewData).unwrap();
      toast.success("Intern review submitted successfully");
      setShowReviewModal(false);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to submit review");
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
            <Users size={28} style={{ color: T.accent, marginRight: 8 }} />
            My Interns
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Manage your assigned interns and their work logs
          </p>
        </div>
        <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
      </div>

      {/* Interns Grid */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading interns...
        </div>
      ) : internsData?.interns?.length === 0 ? (
        <div style={{
          padding: "60px",
          textAlign: "center",
          color: T.textMuted,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
        }}>
          <Users size={48} style={{ color: T.textDim, marginBottom: 16 }} />
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            No Interns Assigned
          </h3>
          <p style={{ fontSize: 13 }}>
            You haven't been assigned any interns yet
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
          {internsData?.interns?.map((intern) => (
            <div
              key={intern.id}
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 16,
                padding: "20px",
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
                  <Users size={20} style={{ color: T.accent }} />
                </div>
                <div>
                  <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{intern.student_name}</h3>
                  <p style={{ fontSize: 11.5, color: T.textDim }}>{intern.student_email}</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Briefcase size={14} />
                  {intern.company_name}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Award size={14} />
                  {intern.role_title}
                </span>
              </div>

              <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Calendar size={14} />
                  {intern.start_date ? new Date(intern.start_date).toLocaleDateString() : "Not set"}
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
                  ...STATUS_BADGES[intern.status] || STATUS_BADGES.active,
                }}>
                  {intern.status}
                </span>
              </div>

              <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
                <Button icon={Eye} variant="secondary" size="sm" onClick={() => handleViewLogs(intern)}>
                  View Work Logs
                </Button>
                {intern.status === "active" && (
                  <Button
                    icon={Award}
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setInternReviewData({
                        internship_id: intern.id,
                        review_type: "mid",
                        rating: 5,
                        feedback: "",
                      });
                      setShowReviewModal(true);
                    }}
                  >
                    Submit Review
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Work Logs Modal */}
      <Modal
        isOpen={showLogsModal}
        onClose={() => setShowLogsModal(false)}
        title={`Work Logs - ${selectedIntern?.student_name}`}
      >
        {logsLoading ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            Loading work logs...
          </div>
        ) : logsData?.logs?.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            No work logs submitted yet
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${T.borderSoft}`, background: "rgba(255,255,255,.02)" }}>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Date</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Hours</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Activities</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Status</th>
                  <th style={{ textAlign: "left", padding: "12px", fontSize: 11, fontWeight: 700, color: T.textDim }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {logsData?.logs?.map((log) => (
                  <tr key={log.id} style={{ borderBottom: `1px solid rgba(255,255,255,.04)` }}>
                    <td style={{ padding: "12px", fontSize: 12, color: T.text }}>
                      {new Date(log.date).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "12px", fontSize: 12, color: T.textMuted }}>
                      {log.hours_worked}h
                    </td>
                    <td style={{ padding: "12px", fontSize: 12, color: T.textMuted, maxWidth: 200 }}>
                      {log.activities}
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
                        ...REVIEW_STATUS_BADGES[log.review_status] || REVIEW_STATUS_BADGES.pending,
                      }}>
                        {log.review_status}
                      </span>
                    </td>
                    <td style={{ padding: "12px" }}>
                      {log.review_status === "pending" && (
                        <Button
                          icon={Eye}
                          variant="primary"
                          size="sm"
                          onClick={() => handleReviewLog(log.id)}
                          disabled={isReviewing}
                        >
                          Review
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

      {/* Review Work Log Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title={reviewData.log_id ? "Review Work Log" : "Submit Intern Review"}
      >
        {reviewData.log_id ? (
          <form onSubmit={handleSubmitReview}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Status *
              </label>
              <select
                value={reviewData.status}
                onChange={(e) => setReviewData({ ...reviewData, status: e.target.value })}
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
                <option value="">Select status...</option>
                <option value="approved">Approve</option>
                <option value="rejected">Reject</option>
              </select>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Feedback
              </label>
              <textarea
                value={reviewData.feedback}
                onChange={(e) => setReviewData({ ...reviewData, feedback: e.target.value })}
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
                placeholder="Your feedback..."
              />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Button variant="secondary" onClick={() => setShowReviewModal(false)}>Cancel</Button>
              <Button type="submit" disabled={isReviewing}>
                {isReviewing ? "Submitting..." : "Submit Review"}
              </Button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmitInternReview}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Review Type *
              </label>
              <select
                value={internReviewData.review_type}
                onChange={(e) => setInternReviewData({ ...internReviewData, review_type: e.target.value })}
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
                <option value="mid">Mid-Internship Review</option>
                <option value="final">Final Review</option>
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Rating *
              </label>
              <select
                value={internReviewData.rating}
                onChange={(e) => setInternReviewData({ ...internReviewData, rating: parseInt(e.target.value) })}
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
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Satisfactory</option>
                <option value="2">2 - Needs Improvement</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Feedback *
              </label>
              <textarea
                value={internReviewData.feedback}
                onChange={(e) => setInternReviewData({ ...internReviewData, feedback: e.target.value })}
                rows={4}
                required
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
                placeholder="Detailed feedback..."
              />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Button variant="secondary" onClick={() => setShowReviewModal(false)}>Cancel</Button>
              <Button type="submit" disabled={isSubmittingReview}>
                {isSubmittingReview ? "Submitting..." : "Submit Review"}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
