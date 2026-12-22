import { useState } from "react";
import {
  useStudentTrainingsQuery,
  useStudentTrainingDetailQuery,
  useCompleteMaterialMutation,
  useSubmitAssignmentMutation,
  useStudentCertificatesQuery,
  useStudentInternshipsQuery,
  useSubmitTrainingWorkLogMutation,
  useResubmitWorkLogMutation,
} from "../../redux/services/trainingApi";
import { T } from "../../components/admin/superadmin/SuperAdminDashboard";
import {
  BookOpen, Layers, CheckCircle, Clock, Award, FileText,
  Calendar, Briefcase, Plus, RefreshCw, Play, Download
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  enrolled: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  in_progress: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
  completed: { bg: "rgba(148,163,184,.12)", color: "#94a3b8", border: "1px solid rgba(148,163,184,.3)" },
  dropped: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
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
            <CheckCircle size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default function StudentTraining() {
  const [activeTab, setActiveTab] = useState("trainings");
  const [selectedTraining, setSelectedTraining] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showWorkLogModal, setShowWorkLogModal] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [workLogData, setWorkLogData] = useState({
    internship_id: "",
    date: "",
    hours_worked: "",
    activities: "",
    challenges: "",
  });

  const { data: trainingsData, isLoading: trainingsLoading, refetch: refetchTrainings } = useStudentTrainingsQuery();
  const { data: trainingDetail, isLoading: detailLoading } = useStudentTrainingDetailQuery(selectedTraining?.id, { skip: !selectedTraining?.id });
  const { data: certificatesData, isLoading: certificatesLoading, refetch: refetchCertificates } = useStudentCertificatesQuery();
  const { data: internshipsData, isLoading: internshipsLoading, refetch: refetchInternships } = useStudentInternshipsQuery();

  const [completeMaterial, { isLoading: isCompleting }] = useCompleteMaterialMutation();
  const [submitAssignment, { isLoading: isSubmitting }] = useSubmitAssignmentMutation();
  const [submitWorkLog, { isLoading: isSubmittingLog }] = useSubmitTrainingWorkLogMutation();
  const [resubmitWorkLog, { isLoading: isResubmitting }] = useResubmitWorkLogMutation();

  const handleViewTraining = (training) => {
    setSelectedTraining(training);
    setShowDetailModal(true);
  };

  const handleCompleteMaterial = async (materialId) => {
    try {
      await completeMaterial({ enrollmentId: selectedTraining.enrollment_id, materialId }).unwrap();
      toast.success("Material marked as complete");
      refetchTrainings();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to complete material");
    }
  };

  const handleSubmitWorkLog = async (e) => {
    e.preventDefault();
    try {
      await submitWorkLog(workLogData).unwrap();
      toast.success("Work log submitted successfully");
      setShowWorkLogModal(false);
      setWorkLogData({
        internship_id: "",
        date: "",
        hours_worked: "",
        activities: "",
        challenges: "",
      });
      refetchInternships();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to submit work log");
    }
  };

  const handleWorkLogClick = (internship) => {
    setSelectedInternship(internship);
    setWorkLogData({
      internship_id: internship.id,
      date: "",
      hours_worked: "",
      activities: "",
      challenges: "",
    });
    setShowWorkLogModal(true);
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
            <BookOpen size={28} style={{ color: T.accent, marginRight: 8 }} />
            My Training
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            View your enrolled training programs and progress
          </p>
        </div>
        <Button icon={RefreshCw} variant="secondary" onClick={() => {
          refetchTrainings();
          refetchCertificates();
          refetchInternships();
        }}>Refresh</Button>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, borderBottom: `1px solid ${T.borderSoft}`, paddingBottom: 12 }}>
        <button
          onClick={() => setActiveTab("trainings")}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            border: "none",
            background: activeTab === "trainings" ? "rgba(34,197,94,.15)" : "transparent",
            color: activeTab === "trainings" ? T.accent : T.textMuted,
            cursor: "pointer",
          }}
        >
          Trainings
        </button>
        <button
          onClick={() => setActiveTab("certificates")}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            border: "none",
            background: activeTab === "certificates" ? "rgba(34,197,94,.15)" : "transparent",
            color: activeTab === "certificates" ? T.accent : T.textMuted,
            cursor: "pointer",
          }}
        >
          Certificates
        </button>
        <button
          onClick={() => setActiveTab("internships")}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            border: "none",
            background: activeTab === "internships" ? "rgba(34,197,94,.15)" : "transparent",
            color: activeTab === "internships" ? T.accent : T.textMuted,
            cursor: "pointer",
          }}
        >
          Internships
        </button>
      </div>

      {/* Trainings Tab */}
      {activeTab === "trainings" && (
        trainingsLoading ? (
          <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
            Loading trainings...
          </div>
        ) : trainingsData?.trainings?.length === 0 ? (
          <div style={{
            padding: "60px",
            textAlign: "center",
            color: T.textMuted,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 16,
          }}>
            <BookOpen size={48} style={{ color: T.textDim, marginBottom: 16 }} />
            <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
              No Trainings Enrolled
            </h3>
            <p style={{ fontSize: 13 }}>
              You haven't been enrolled in any training programs yet
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
            {trainingsData?.trainings?.map((training) => (
              <div
                key={training.id}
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
                    <Layers size={20} style={{ color: T.accent }} />
                  </div>
                  <div>
                    <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{training.batch_name}</h3>
                    <p style={{ fontSize: 11.5, color: T.textDim }}>{training.program_title}</p>
                  </div>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: T.textMuted, marginBottom: 4 }}>
                    <span>Progress</span>
                    <span>{training.progress_pct ? `${training.progress_pct.toFixed(1)}%` : "0%"}</span>
                  </div>
                  <div style={{
                    height: 6,
                    borderRadius: 3,
                    background: "rgba(255,255,255,.1)",
                    overflow: "hidden",
                  }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${training.progress_pct || 0}%`,
                        background: "linear-gradient(90deg,#22c55e,#16a34a)",
                        borderRadius: 3,
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Clock size={14} />
                    {training.start_date ? new Date(training.start_date).toLocaleDateString() : "Not set"}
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
                    ...STATUS_BADGES[training.status] || STATUS_BADGES.enrolled,
                  }}>
                    {training.status}
                  </span>
                </div>

                <Button
                  icon={Play}
                  variant="primary"
                  size="sm"
                  onClick={() => handleViewTraining(training)}
                >
                  View Details
                </Button>
              </div>
            ))}
          </div>
        )
      )}

      {/* Certificates Tab */}
      {activeTab === "certificates" && (
        certificatesLoading ? (
          <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
            Loading certificates...
          </div>
        ) : certificatesData?.certificates?.length === 0 ? (
          <div style={{
            padding: "60px",
            textAlign: "center",
            color: T.textMuted,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 16,
          }}>
            <Award size={48} style={{ color: T.textDim, marginBottom: 16 }} />
            <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
              No Certificates Yet
            </h3>
            <p style={{ fontSize: 13 }}>
              Complete a training program to earn your certificate
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
            {certificatesData?.certificates?.map((cert) => (
              <div
                key={cert.id}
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
                    background: "rgba(251,191,36,.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    <Award size={20} style={{ color: "#fbbf24" }} />
                  </div>
                  <div>
                    <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{cert.program_title}</h3>
                    <p style={{ fontSize: 11.5, color: T.textDim }}>{cert.batch_name}</p>
                  </div>
                </div>

                <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 12 }}>
                  Issued: {new Date(cert.issued_at).toLocaleDateString()}
                </div>

                {cert.certificate_url && (
                  <Button
                    icon={Download}
                    variant="secondary"
                    size="sm"
                    onClick={() => window.open(cert.certificate_url, "_blank")}
                  >
                    Download
                  </Button>
                )}
              </div>
            ))}
          </div>
        )
      )}

      {/* Internships Tab */}
      {activeTab === "internships" && (
        internshipsLoading ? (
          <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
            Loading internships...
          </div>
        ) : internshipsData?.internships?.length === 0 ? (
          <div style={{
            padding: "60px",
            textAlign: "center",
            color: T.textMuted,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 16,
          }}>
            <Briefcase size={48} style={{ color: T.textDim, marginBottom: 16 }} />
            <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
              No Internships
            </h3>
            <p style={{ fontSize: 13 }}>
              Complete training to get assigned to an internship mentor
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
            {internshipsData?.internships?.map((internship) => (
              <div
                key={internship.id}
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
                    background: "rgba(139,92,226,.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    <Briefcase size={20} style={{ color: "#8b5cf6" }} />
                  </div>
                  <div>
                    <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{internship.company_name}</h3>
                    <p style={{ fontSize: 11.5, color: T.textDim }}>{internship.role_title}</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Calendar size={14} />
                    {internship.start_date ? new Date(internship.start_date).toLocaleDateString() : "Not set"}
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
                    background: internship.status === "active" ? "rgba(34,197,94,.12)" : "rgba(148,163,184,.12)",
                    color: internship.status === "active" ? "#22c55e" : "#94a3b8",
                  }}>
                    {internship.status}
                  </span>
                </div>

                <Button
                  icon={Plus}
                  variant="primary"
                  size="sm"
                  onClick={() => handleWorkLogClick(internship)}
                  disabled={internship.status !== "active"}
                >
                  Submit Work Log
                </Button>
              </div>
            ))}
          </div>
        )
      )}

      {/* Training Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        title={selectedTraining?.batch_name}
      >
        {detailLoading ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            Loading details...
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h4 style={{ color: T.text, fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Materials</h4>
              {trainingDetail?.materials?.length === 0 ? (
                <p style={{ fontSize: 12, color: T.textMuted }}>No materials available</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {trainingDetail?.materials?.map((material) => (
                    <div
                      key={material.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px",
                        background: T.bg,
                        borderRadius: 8,
                        border: `1px solid ${T.borderSoft}`,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <FileText size={16} style={{ color: T.textDim }} />
                        <span style={{ fontSize: 12, color: T.text }}>{material.title}</span>
                      </div>
                      {!material.completed && (
                        <Button
                          icon={CheckCircle}
                          variant="primary"
                          size="sm"
                          onClick={() => handleCompleteMaterial(material.id)}
                          disabled={isCompleting}
                        >
                          Complete
                        </Button>
                      )}
                      {material.completed && (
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
                          Done
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h4 style={{ color: T.text, fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Assignments</h4>
              {trainingDetail?.assignments?.length === 0 ? (
                <p style={{ fontSize: 12, color: T.textMuted }}>No assignments available</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {trainingDetail?.assignments?.map((assignment) => (
                    <div
                      key={assignment.id}
                      style={{
                        padding: "12px",
                        background: T.bg,
                        borderRadius: 8,
                        border: `1px solid ${T.borderSoft}`,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ fontSize: 12, color: T.text, fontWeight: 600 }}>{assignment.title}</span>
                        {assignment.submitted && (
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
                            Submitted
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: 11, color: T.textMuted, marginBottom: 8 }}>
                        {assignment.description}
                      </p>
                      {!assignment.submitted && (
                        <Button
                          icon={Plus}
                          variant="primary"
                          size="sm"
                          disabled={isSubmitting}
                        >
                          Submit
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Work Log Modal */}
      <Modal
        isOpen={showWorkLogModal}
        onClose={() => setShowWorkLogModal(false)}
        title="Submit Work Log"
      >
        <form onSubmit={handleSubmitWorkLog}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Date *
            </label>
            <input
              type="date"
              value={workLogData.date}
              onChange={(e) => setWorkLogData({ ...workLogData, date: e.target.value })}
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
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Hours Worked *
            </label>
            <input
              type="number"
              value={workLogData.hours_worked}
              onChange={(e) => setWorkLogData({ ...workLogData, hours_worked: e.target.value })}
              required
              min="0.5"
              step="0.5"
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
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Activities *
            </label>
            <textarea
              value={workLogData.activities}
              onChange={(e) => setWorkLogData({ ...workLogData, activities: e.target.value })}
              rows={3}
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
              placeholder="Describe your activities..."
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Challenges
            </label>
            <textarea
              value={workLogData.challenges}
              onChange={(e) => setWorkLogData({ ...workLogData, challenges: e.target.value })}
              rows={2}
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
              placeholder="Any challenges faced..."
            />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="secondary" onClick={() => setShowWorkLogModal(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmittingLog}>
              {isSubmittingLog ? "Submitting..." : "Submit Log"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
