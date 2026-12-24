import { useState, useEffect } from "react";
import { 
  useListStaffQuery, 
  useCreateStaffMutation, 
  useApproveStaffMutation,
  useGetStaffQuery,
  useUpdateStaffMutation,
  useUpdateStaffStatusMutation
} from "../../../redux/services/trainingApi";
import { T } from "../../../components/admin/superadmin/SuperAdminDashboard";
import {
  UserPlus, Search, Filter, CheckCircle, XCircle, Clock,
  Shield, User, Mail, Phone, BookOpen, RefreshCw, Crown,
  MoreVertical, Edit, Eye, Power, Lock
} from "lucide-react";
import toast from "react-hot-toast";

const STATUS_BADGES = {
  pending: { bg: "rgba(251,191,36,.12)", color: "#fbbf24", border: "1px solid rgba(251,191,36,.3)" },
  approved: { bg: "rgba(34,197,94,.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,.3)" },
  rejected: { bg: "rgba(239,68,68,.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,.3)" },
};

const STAFF_TYPE_BADGES = {
  trainer: { bg: "rgba(59,130,246,.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,.3)" },
  mentor: { bg: "rgba(139,92,226,.12)", color: "#8b5cf6", border: "1px solid rgba(139,92,226,.3)" },
};

const Button = ({ children, icon: Icon, onClick, variant = "primary", disabled = false }) => {
  const variants = {
    primary: { background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", border: "none" },
    secondary: { background: "rgba(34,197,94,.08)", color: T.accent, border: `1px solid ${T.accent}30` },
    danger: { background: "linear-gradient(135deg,#ef4444,#dc2626)", color: "#fff", border: "none" },
    success: { background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", border: "none" },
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

export default function StaffManagement() {
  const [filters, setFilters] = useState({ staff_type: "", approval_status: "", search: "" });
  const [page, setPage] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedStaffId, setSelectedStaffId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    staff_type: "trainer",
    phone: "",
    expertise: [],
  });

  const { data, isLoading, refetch } = useListStaffQuery({
    ...filters,
    page,
    limit: 20,
  });

  const [createStaff, { isLoading: isCreating }] = useCreateStaffMutation();
  const [approveStaff, { isLoading: isApproving }] = useApproveStaffMutation();
  const [updateStaff, { isLoading: isUpdating }] = useUpdateStaffMutation();
  const [updateStaffStatus, { isLoading: isUpdatingStatus }] = useUpdateStaffStatusMutation();
  const { data: staffDetail, isLoading: isLoadingDetail } = useGetStaffQuery(selectedStaffId, { skip: !selectedStaffId || !showEditModal });

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    try {
      await createStaff(formData).unwrap();
      toast.success("Staff account created successfully");
      setShowCreateModal(false);
      setFormData({ name: "", email: "", staff_type: "trainer", phone: "", expertise: [] });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to create staff");
    }
  };

  const handleApprove = async (staffId, action) => {
    try {
      await approveStaff({ staffId, action }).unwrap();
      toast.success(`Staff ${action}d successfully`);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || `Failed to ${action} staff`);
    }
  };

  const handleViewStaff = (staffId) => {
    setSelectedStaffId(staffId);
    setShowEditModal(true);
  };

  // Populate form when staff detail loads
  useEffect(() => {
    if (staffDetail?.staff && showEditModal) {
      setFormData({
        name: staffDetail.staff.name || "",
        email: staffDetail.staff.email || "",
        staff_type: staffDetail.staff.staff_type || "trainer",
        phone: staffDetail.staff.phone || "",
        expertise: staffDetail.staff.expertise || [],
      });
    }
  }, [staffDetail, showEditModal]);

  const handleUpdateStaff = async (e) => {
    e.preventDefault();
    if (!selectedStaffId) return;
    try {
      await updateStaff({ staffId: selectedStaffId, ...formData }).unwrap();
      toast.success("Staff updated successfully");
      setShowEditModal(false);
      setSelectedStaffId(null);
      setFormData({ name: "", email: "", staff_type: "trainer", phone: "", expertise: [] });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to update staff");
    }
  };

  const handleToggleStatus = async (staffId, currentStatus) => {
    try {
      await updateStaffStatus({ staffId, isDisabled: !currentStatus }).unwrap();
      toast.success(`Staff ${!currentStatus ? 'disabled' : 'enabled'} successfully`);
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to update staff status");
    }
  };

  const expertiseOptions = ["communication", "technical", "soft_skills", "interview_prep"];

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
            {/* <User size={28} style={{ color: T.accent, marginRight: 8 }} /> */}
            Staff Management
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Manage trainers and mentors for training programs
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
          <Button icon={UserPlus} onClick={() => setShowCreateModal(true)}>Create Staff</Button>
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
            placeholder="Search by name or email..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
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
          value={filters.staff_type}
          onChange={(e) => setFilters({ ...filters, staff_type: e.target.value })}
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
          <option value="">All Types</option>
          <option value="trainer">Trainer</option>
          <option value="mentor">Mentor</option>
        </select>
        <select
          value={filters.approval_status}
          onChange={(e) => setFilters({ ...filters, approval_status: e.target.value })}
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
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Staff List */}
      <div style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 16,
        overflow: "hidden",
      }}>
        {isLoading ? (
          <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
            Loading staff...
          </div>
        ) : data?.staff?.length === 0 ? (
          <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
            No staff found
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.borderSoft}`, background: "rgba(255,255,255,.02)" }}>
                <th style={{ textAlign: "left", padding: "14px 20px", fontSize: 11, fontWeight: 700, color: T.textDim, textTransform: "uppercase" }}>Staff</th>
                <th style={{ textAlign: "left", padding: "14px 20px", fontSize: 11, fontWeight: 700, color: T.textDim, textTransform: "uppercase" }}>Type</th>
                <th style={{ textAlign: "left", padding: "14px 20px", fontSize: 11, fontWeight: 700, color: T.textDim, textTransform: "uppercase" }}>Status</th>
                <th style={{ textAlign: "left", padding: "14px 20px", fontSize: 11, fontWeight: 700, color: T.textDim, textTransform: "uppercase" }}>Expertise</th>
                <th style={{ textAlign: "left", padding: "14px 20px", fontSize: 11, fontWeight: 700, color: T.textDim, textTransform: "uppercase" }}>Last Login</th>
                <th style={{ textAlign: "left", padding: "14px 20px", fontSize: 11, fontWeight: 700, color: T.textDim, textTransform: "uppercase" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.staff?.map((staff) => (
                <tr key={staff.id} style={{ borderBottom: `1px solid rgba(255,255,255,.04)` }}>
                  <td style={{ padding: "16px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg,#22c55e,#16a34a)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: 14,
                      }}>
                        {staff.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p style={{ color: T.text, fontWeight: 600, fontSize: 13 }}>{staff.name}</p>
                        <p style={{ fontSize: 11.5, color: T.textDim, display: "flex", alignItems: "center", gap: 4 }}>
                          <Mail size={12} />
                          {staff.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "16px 20px" }}>
                    <span style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "4px 10px",
                      borderRadius: 8,
                      fontSize: 11.5,
                      fontWeight: 600,
                      ...STAFF_TYPE_BADGES[staff.staff_type],
                    }}>
                      {staff.staff_type === "trainer" ? <BookOpen size={12} /> : <Crown size={12} />}
                      {staff.staff_type}
                    </span>
                  </td>
                  <td style={{ padding: "16px 20px" }}>
                    <span style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "4px 10px",
                      borderRadius: 8,
                      fontSize: 11.5,
                      fontWeight: 600,
                      ...STATUS_BADGES[staff.approval_status],
                    }}>
                      {staff.approval_status === "approved" && <CheckCircle size={12} />}
                      {staff.approval_status === "pending" && <Clock size={12} />}
                      {staff.approval_status === "rejected" && <XCircle size={12} />}
                      {staff.approval_status}
                    </span>
                  </td>
                  <td style={{ padding: "16px 20px" }}>
                    {staff.expertise?.length > 0 ? (
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                        {staff.expertise.slice(0, 2).map((exp, i) => (
                          <span key={i} style={{
                            padding: "2px 8px",
                            borderRadius: 6,
                            background: "rgba(34,197,94,.08)",
                            color: T.accent,
                            fontSize: 10.5,
                            fontWeight: 500,
                          }}>
                            {exp}
                          </span>
                        ))}
                        {staff.expertise.length > 2 && (
                          <span style={{ fontSize: 10.5, color: T.textDim }}>+{staff.expertise.length - 2}</span>
                        )}
                      </div>
                    ) : (
                      <span style={{ color: T.textDim, fontSize: 12 }}>-</span>
                    )}
                  </td>
                  <td style={{ padding: "16px 20px", fontSize: 12, color: T.textMuted }}>
                    {staff.last_login ? new Date(staff.last_login).toLocaleDateString() : "Never"}
                  </td>
                  <td style={{ padding: "16px 20px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      {staff.approval_status === "pending" && (
                        <>
                          <Button
                            icon={CheckCircle}
                            variant="success"
                            onClick={() => handleApprove(staff.id, "approve")}
                            disabled={isApproving}
                          >
                            Approve
                          </Button>
                          <Button
                            icon={XCircle}
                            variant="danger"
                            onClick={() => handleApprove(staff.id, "reject")}
                            disabled={isApproving}
                          >
                            Reject
                          </Button>
                        </>
                      )}
                      <Button icon={Eye} variant="secondary" onClick={() => handleViewStaff(staff.id)}>View</Button>
                      <Button 
                        icon={staff.is_disabled ? Power : Lock} 
                        variant="secondary" 
                        onClick={() => handleToggleStatus(staff.id, staff.is_disabled)}
                        disabled={isUpdatingStatus}
                      >
                        {staff.is_disabled ? "Enable" : "Disable"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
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

      {/* Create Staff Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Staff">
        <form onSubmit={handleCreateStaff}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Name *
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
                placeholder="Enter full name"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Staff Type *
              </label>
              <select
                value={formData.staff_type}
                onChange={(e) => setFormData({ ...formData, staff_type: e.target.value })}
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
                <option value="trainer">Trainer</option>
                <option value="mentor">Mentor</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Phone
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: T.bg,
                  fontSize: 13,
                  color: T.text,
                }}
                placeholder="+91XXXXXXXXXX"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                Expertise
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {expertiseOptions.map((exp) => (
                  <label key={exp} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.text }}>
                    <input
                      type="checkbox"
                      checked={formData.expertise.includes(exp)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({ ...formData, expertise: [...formData.expertise, exp] });
                        } else {
                          setFormData({ ...formData, expertise: formData.expertise.filter(e => e !== exp) });
                        }
                      }}
                    />
                    {exp}
                  </label>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={isCreating}>
                {isCreating ? "Creating..." : "Create Staff"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Edit/View Staff Modal */}
      <Modal isOpen={showEditModal} onClose={() => { setShowEditModal(false); setSelectedStaffId(null); }} title={selectedStaffId ? "Edit Staff" : "Staff Details"}>
        {isLoadingDetail ? (
          <div style={{ padding: "40px", textAlign: "center", color: T.textMuted }}>
            Loading staff details...
          </div>
        ) : (
          <form onSubmit={handleUpdateStaff}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Name *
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
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  disabled
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: `1px solid ${T.border}`,
                    background: "rgba(148,163,184,.08)",
                    fontSize: 13,
                    color: T.textDim,
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Staff Type
                </label>
                <select
                  value={formData.staff_type}
                  disabled
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: `1px solid ${T.border}`,
                    background: "rgba(148,163,184,.08)",
                    fontSize: 13,
                    color: T.textDim,
                  }}
                >
                  <option value="trainer">Trainer</option>
                  <option value="mentor">Mentor</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Phone
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: `1px solid ${T.border}`,
                    background: T.bg,
                    fontSize: 13,
                    color: T.text,
                  }}
                  placeholder="+91XXXXXXXXXX"
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
                  Expertise
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {expertiseOptions.map((exp) => (
                    <label key={exp} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.text }}>
                      <input
                        type="checkbox"
                        checked={formData.expertise.includes(exp)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({ ...formData, expertise: [...formData.expertise, exp] });
                          } else {
                            setFormData({ ...formData, expertise: formData.expertise.filter(e => e !== exp) });
                          }
                        }}
                      />
                      {exp}
                    </label>
                  ))}
                </div>
              </div>
              {staffDetail && (
                <div style={{
                  padding: "12px",
                  borderRadius: 10,
                  background: "rgba(34,197,94,.06)",
                  border: `1px solid ${T.border}`,
                }}>
                  <p style={{ fontSize: 11, color: T.textMuted, marginBottom: 4 }}>Staff Details</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12 }}>
                    <div><span style={{ color: T.textDim }}>ID:</span> {staffDetail.staff?.id?.slice(0, 8)}...</div>
                    <div><span style={{ color: T.textDim }}>Status:</span> {staffDetail.staff?.approval_status}</div>
                    <div><span style={{ color: T.textDim }}>Verified:</span> {staffDetail.staff?.is_verified ? "Yes" : "No"}</div>
                    <div><span style={{ color: T.textDim }}>Disabled:</span> {staffDetail.staff?.is_disabled ? "Yes" : "No"}</div>
                  </div>
                </div>
              )}
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <Button variant="secondary" onClick={() => { setShowEditModal(false); setSelectedStaffId(null); }}>Cancel</Button>
                <Button variant="primary" type="submit" disabled={isUpdating}>
                  {isUpdating ? "Updating..." : "Update Staff"}
                </Button>
              </div>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
