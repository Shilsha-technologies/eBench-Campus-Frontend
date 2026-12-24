import { useState } from "react";
import {
  useListRecommendationsQuery,
  useGenerateRecommendationsMutation,
  useDismissRecommendationMutation,
  useAssignRecommendationMutation,
  useListBatchesQuery,
} from "../../../redux/services/trainingApi";
import { T } from "../../../components/admin/superadmin/SuperAdminDashboard";
import {
  TrendingUp, Search, Filter, RefreshCw, Brain, MessageSquare,
  Zap, Briefcase, CheckCircle, XCircle, Clock, AlertCircle,
  BarChart3, Target, Layers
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
  suggested: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  assigned: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
  dismissed: { bg: "rgba(148,163,184,.12)", color: "#94a3b8", border: "1px solid rgba(148,163,184,.3)" },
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

const RecommendationCard = ({ recommendation, onDismiss, onAssign }) => {
  const TrackIcon = TRACK_ICONS[recommendation.track] || Target;
  const trackColor = TRACK_COLORS[recommendation.track] || "#64748b";
  const statusBadge = STATUS_BADGES[recommendation.status] || STATUS_BADGES.suggested;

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
            background: `${trackColor}15`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <TrackIcon size={20} style={{ color: trackColor }} />
          </div>
          <div>
            <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{recommendation.student_name}</h3>
            <p style={{ fontSize: 11.5, color: T.textDim, marginTop: 2 }}>{recommendation.student_email}</p>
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
          {recommendation.status === "suggested" && <Target size={12} />}
          {recommendation.status === "assigned" && <CheckCircle size={12} />}
          {recommendation.status === "dismissed" && <XCircle size={12} />}
          {recommendation.status}
        </span>
      </div>

      <div style={{
        padding: "12px",
        borderRadius: 10,
        background: "rgba(239,68,68,.06)",
        border: "1px solid rgba(239,68,68,.15)",
        marginBottom: 12,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
          <AlertCircle size={14} style={{ color: "#ef4444" }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#ef4444" }}>
            {recommendation.reason}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: T.textMuted }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <BarChart3 size={12} />
            Score: {recommendation.source_score}%
          </span>
          <span>•</span>
          <span>Track: {recommendation.track}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Clock size={14} />
          {new Date(recommendation.created_at).toLocaleDateString()}
        </span>
      </div>

      <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
        <Button 
          variant="primary" 
          size="sm" 
          icon={Layers}
          onClick={() => onAssign(recommendation)}
          disabled={recommendation.status !== "suggested"}
        >
          Assign to Batch
        </Button>
        <Button 
          variant="secondary" 
          size="sm" 
          icon={XCircle}
          onClick={() => onDismiss(recommendation)}
          disabled={recommendation.status !== "suggested"}
        >
          Dismiss
        </Button>
      </div>
    </div>
  );
};

export default function TrainingRecommendations() {
  const [filters, setFilters] = useState({ status: "suggested", track: "", campus_vendor_id: "" });
  const [page, setPage] = useState(1);

  const { data, isLoading, refetch } = useListRecommendationsQuery({
    ...filters,
    page,
    limit: 20,
  });

  const [generateRecommendations, { isLoading: isGenerating }] = useGenerateRecommendationsMutation();
  const [dismissRecommendation, { isLoading: isDismissing }] = useDismissRecommendationMutation();
  const [assignRecommendation, { isLoading: isAssigning }] = useAssignRecommendationMutation();
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [assignBatchId, setAssignBatchId] = useState("");
  const { data: batchesData } = useListBatchesQuery({ status: "active" });

  const handleGenerate = async () => {
    try {
      const result = await generateRecommendations({}).unwrap();
      toast.success(result.message || `${result.created || 0} new recommendation(s) generated`);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to generate recommendations");
    }
  };

  const handleDismiss = async (recommendation) => {
    try {
      await dismissRecommendation(recommendation.id).unwrap();
      toast.success("Recommendation dismissed");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to dismiss recommendation");
    }
  };

  const handleAssignClick = (recommendation) => {
    setSelectedRecommendation(recommendation);
    setAssignBatchId("");
    setShowAssignModal(true);
  };

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!assignBatchId) {
      toast.error("Please select a batch");
      return;
    }
    try {
      await assignRecommendation({
        recommendationId: selectedRecommendation.id,
        batch_id: assignBatchId,
      }).unwrap();
      toast.success("Recommendation assigned to batch");
      setShowAssignModal(false);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to assign recommendation");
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
            {/* <TrendingUp size={28} style={{ color: T.accent, marginRight: 8 }} /> */}
            Training Recommendations
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Training Needs Analysis (TNA) - Analyze candidate scores for training needs
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
          <Button icon={Target} onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? "Generating..." : "Generate Recommendations"}
          </Button>
        </div>
      </div>

      {/* Info Banner */}
      <div style={{
        background: "linear-gradient(135deg,rgba(59,130,246,.1),rgba(139,92,226,.05))",
        border: `1px solid rgba(59,130,246,.2)`,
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
          background: "rgba(59,130,246,.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          <Brain size={20} style={{ color: "#3b82f6" }} />
        </div>
        <div>
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 14, marginBottom: 2 }}>
            How TNA Works
          </h3>
          <p style={{ fontSize: 12, color: T.textMuted }}>
            Scans campus candidates' latest scores. Candidates scoring below 60% receive training suggestions.
            Click "Generate Recommendations" to analyze recent assessment results.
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
            placeholder="Search by student name or email..."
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
          <option value="suggested">Suggested</option>
          <option value="assigned">Assigned</option>
          <option value="dismissed">Dismissed</option>
          <option value="">All Status</option>
        </select>
        <select
          value={filters.track}
          onChange={(e) => setFilters({ ...filters, track: e.target.value })}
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

      {/* Recommendations Grid */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading recommendations...
        </div>
      ) : data?.recommendations?.length === 0 ? (
        <div style={{
          padding: "60px",
          textAlign: "center",
          color: T.textMuted,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
        }}>
          <Target size={48} style={{ color: T.textDim, marginBottom: 16 }} />
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            No Recommendations Found
          </h3>
          <p style={{ fontSize: 13, marginBottom: 16 }}>
            Generate recommendations by analyzing candidate assessment scores
          </p>
          <Button icon={Target} onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? "Generating..." : "Generate Recommendations"}
          </Button>
        </div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
            {data?.recommendations?.map((recommendation) => (
              <RecommendationCard 
                key={recommendation.id} 
                recommendation={recommendation} 
                onDismiss={handleDismiss}
                onAssign={handleAssignClick}
              />
            ))}
          </div>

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
        </>
      )}

      {/* Assign to Batch Modal */}
      {showAssignModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,.6)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}>
          <div style={{
            background: T.bg,
            borderRadius: 20,
            width: "100%",
            maxWidth: 500,
            maxHeight: "90vh",
            overflowY: "auto",
            boxShadow: "0 20px 60px rgba(0,0,0,.3)",
          }}>
            <div style={{
              padding: "20px 24px",
              borderBottom: `1px solid ${T.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <h2 style={{ color: T.text, fontWeight: 700, fontSize: 18 }}>Assign to Batch</h2>
              <button
                onClick={() => setShowAssignModal(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: T.textDim,
                  cursor: "pointer",
                  padding: 4,
                }}
              >
                <XCircle size={20} />
              </button>
            </div>
            <form onSubmit={handleAssign} style={{ padding: "24px" }}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", color: T.text, fontWeight: 600, fontSize: 13, marginBottom: 8 }}>
                  Student
                </label>
                <input
                  type="text"
                  value={selectedRecommendation?.student_name || ""}
                  disabled
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: `1px solid ${T.border}`,
                    background: "rgba(255,255,255,.05)",
                    fontSize: 13,
                    color: T.text,
                  }}
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", color: T.text, fontWeight: 600, fontSize: 13, marginBottom: 8 }}>
                  Recommended Track
                </label>
                <input
                  type="text"
                  value={selectedRecommendation?.track || ""}
                  disabled
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: `1px solid ${T.border}`,
                    background: "rgba(255,255,255,.05)",
                    fontSize: 13,
                    color: T.text,
                  }}
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", color: T.text, fontWeight: 600, fontSize: 13, marginBottom: 8 }}>
                  Select Batch
                </label>
                <select
                  value={assignBatchId}
                  onChange={(e) => setAssignBatchId(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: `1px solid ${T.border}`,
                    background: T.surface,
                    fontSize: 13,
                    color: T.text,
                    cursor: "pointer",
                  }}
                >
                  <option value="">Select a batch...</option>
                  {batchesData?.batches?.map((batch) => (
                    <option key={batch.id} value={batch.id}>
                      {batch.name} - {batch.program_title || "Program"}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowAssignModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isAssigning}>
                  {isAssigning ? "Assigning..." : "Assign"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
