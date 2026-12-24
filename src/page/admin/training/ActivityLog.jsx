import { useState } from "react";
import { useGetActivityLogQuery } from "../../../redux/services/trainingApi";
import { T } from "../../../components/admin/superadmin/SuperAdminDashboard";
import {
  Activity, Search, Filter, RefreshCw, Clock, User, CheckCircle,
  XCircle, AlertCircle, Shield, Users, Layers, Briefcase, Crown,
  Calendar, ChevronDown, ChevronUp
} from "lucide-react";
import toast from "react-hot-toast";

const ENTITY_ICONS = {
  staff: User,
  program: Layers,
  batch: Layers,
  enrollment: Users,
  mentor_assignment: Briefcase,
  recommendation: Crown,
  dashboard: Activity,
};

const ENTITY_COLORS = {
  staff: "#3b82f6",
  program: "#8b5cf6",
  batch: "#f59e0b",
  enrollment: "#22c55e",
  mentor_assignment: "#ef4444",
  recommendation: "#fbbf24",
  dashboard: "#06b6d4",
};

const ACTION_BADGES = {
  create: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  update: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
  delete: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
  assign: { bg: "rgba(139,92,226,.12)", color: "#8b5cf6", border: "1px solid rgba(139,92,226,.3)" },
  approve: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  reject: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
  enroll: { bg: "rgba(251,191,36,.12)", color: "#fbbf24", border: "1px solid rgba(251,191,36,.3)" },
  generate: { bg: "rgba(6,182,212,.12)", color: "#06b6d4", border: "1px solid rgba(6,182,212,.3)" },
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

const ActivityItem = ({ activity }) => {
  const EntityIcon = ENTITY_ICONS[activity.entity] || Activity;
  const entityColor = ENTITY_COLORS[activity.entity] || "#64748b";
  const actionBadge = ACTION_BADGES[activity.action] || ACTION_BADGES.create;

  return (
    <div style={{
      background: T.surface,
      border: `1px solid ${T.border}`,
      borderRadius: 12,
      padding: "16px",
      transition: "all .2s",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.background = "rgba(255,255,255,.02)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = T.surface;
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: `${entityColor}15`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          <EntityIcon size={18} style={{ color: entityColor }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: "3px 8px",
              borderRadius: 6,
              fontSize: 10.5,
              fontWeight: 600,
              textTransform: "capitalize",
              ...actionBadge,
            }}>
              {activity.action}
            </span>
            <span style={{ fontSize: 12, color: T.textMuted }}>
              on
            </span>
            <span style={{
              fontSize: 12,
              fontWeight: 600,
              color: T.text,
              textTransform: "capitalize",
            }}>
              {activity.entity}
            </span>
          </div>
          <p style={{ fontSize: 13, color: T.text, marginBottom: 8, lineHeight: 1.5 }}>
            {activity.description || `${activity.action} ${activity.entity}`}
          </p>
          <div style={{ display: "flex", gap: 16, fontSize: 11.5, color: T.textDim, flexWrap: "wrap" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <User size={12} />
              {activity.performed_by || "System"}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Clock size={12} />
              {new Date(activity.timestamp).toLocaleString()}
            </span>
            {activity.entity_id && (
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                ID: {activity.entity_id.slice(0, 8)}...
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ActivityLog() {
  const [filters, setFilters] = useState({ entity: "", action: "" });
  const [page, setPage] = useState(1);

  const { data, isLoading, refetch } = useGetActivityLogQuery({
    ...filters,
    page,
    limit: 20,
  });

  // Mock activity data - replace with actual API call when available 
  const activities = [
    {
      id: "1",
      entity: "staff",
      action: "create",
      description: "Created new trainer 'John Smith'",
      performed_by: "admin@ebench.ai",
      entity_id: "b7d2...",
      timestamp: "2026-12-21T10:30:00+00:00",
    },
    {
      id: "2",
      entity: "program",
      action: "create",
      description: "Created program 'Business English'",
      performed_by: "admin@ebench.ai",
      entity_id: "1a2b...",
      timestamp: "2026-12-21T10:25:00+00:00",
    },
    {
      id: "3",
      entity: "batch",
      action: "create",
      description: "Created batch 'Batch A' under program 'Business English'",
      performed_by: "admin@ebench.ai",
      entity_id: "c3d4...",
      timestamp: "2026-12-21T10:20:00+00:00",
    },
    {
      id: "4",
      entity: "batch",
      action: "update",
      description: "Activated batch 'Batch A'",
      performed_by: "admin@ebench.ai",
      entity_id: "c3d4...",
      timestamp: "2026-12-21T10:15:00+00:00",
    },
    {
      id: "5",
      entity: "enrollment",
      action: "enroll",
      description: "Enrolled 5 students into batch 'Batch A'",
      performed_by: "admin@ebench.ai",
      entity_id: "e5f6...",
      timestamp: "2026-12-21T10:10:00+00:00",
    },
    {
      id: "6",
      entity: "staff",
      action: "approve",
      description: "Approved mentor 'Sarah Johnson'",
      performed_by: "admin@ebench.ai",
      entity_id: "m1n2...",
      timestamp: "2026-12-21T10:05:00+00:00",
    },
    {
      id: "7",
      entity: "mentor_assignment",
      action: "assign",
      description: "Assigned mentor 'Sarah Johnson' to student for 'Communication Intern' at Acme Corp",
      performed_by: "admin@ebench.ai",
      entity_id: "as12...",
      timestamp: "2026-12-21T10:00:00+00:00",
    },
    {
      id: "8",
      entity: "recommendation",
      action: "generate",
      description: "Generated 12 new training recommendations from campus candidate scores",
      performed_by: "System",
      entity_id: null,
      timestamp: "2026-12-21T09:55:00+00:00",
    },
  ];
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
            {/* <Activity size={28} style={{ color: T.accent, marginRight: 8 }} /> */}
            Activity Log
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Audit trail of all training operations
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
        </div>
      </div>

      {/* Info Banner */}
      <div style={{
        background: "linear-gradient(135deg,rgba(6,182,212,.1),rgba(59,130,246,.05))",
        border: `1px solid rgba(6,182,212,.2)`,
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
          background: "rgba(6,182,212,.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          <Shield size={20} style={{ color: "#06b6d4" }} />
        </div>
        <div>
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 14, marginBottom: 2 }}>
            Audit Trail
          </h3>
          <p style={{ fontSize: 12, color: T.textMuted }}>
            All training module operations are logged for security and accountability. Activities are ordered newest first.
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
            placeholder="Search activities..."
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
          value={filters.entity}
          onChange={(e) => setFilters({ ...filters, entity: e.target.value })}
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
          <option value="">All Entities</option>
          <option value="staff">Staff</option>
          <option value="program">Program</option>
          <option value="batch">Batch</option>
          <option value="enrollment">Enrollment</option>
          <option value="mentor_assignment">Mentor Assignment</option>
          <option value="recommendation">Recommendation</option>
        </select>
        <select
          value={filters.action}
          onChange={(e) => setFilters({ ...filters, action: e.target.value })}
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
          <option value="">All Actions</option>
          <option value="create">Create</option>
          <option value="update">Update</option>
          <option value="delete">Delete</option>
          <option value="assign">Assign</option>
          <option value="approve">Approve</option>
          <option value="reject">Reject</option>
          <option value="enroll">Enroll</option>
          <option value="generate">Generate</option>
        </select>
      </div>

      {/* Activity List */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading activity log...
        </div>
      ) : activities.length === 0 ? (
        <div style={{
          padding: "60px",
          textAlign: "center",
          color: T.textMuted,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
        }}>
          <Activity size={48} style={{ color: T.textDim, marginBottom: 16 }} />
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            No Activity Found
          </h3>
          <p style={{ fontSize: 13 }}>
            No training operations have been recorded yet
          </p>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {activities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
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
    </div>
  );
}
