import { useState } from "react";
import {
  useTrainerBatchesQuery,
  useAddMaterialMutation,
  useTrainerMaterialsQuery,
  useUpdateMaterialMutation,
  useDeleteMaterialMutation,
} from "../../redux/services/trainingApi";
import { T } from "../../components/admin/superadmin/SuperAdminDashboard";
import {
  FileText, Plus, Search, RefreshCw, Edit, Trash2, Download,
  Layers, ExternalLink, XCircle
} from "lucide-react";
import toast from "react-hot-toast";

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

export default function TrainerMaterials() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [formData, setFormData] = useState({
    batch_id: "",
    title: "",
    description: "",
    material_type: "document",
    file_url: "",
  });

  const { data: batchesData } = useTrainerBatchesQuery();
  const { data: materialsData, isLoading, refetch } = useTrainerMaterialsQuery();
  const [addMaterial, { isLoading: isAdding }] = useAddMaterialMutation();
  const [updateMaterial, { isLoading: isUpdating }] = useUpdateMaterialMutation();
  const [deleteMaterial, { isLoading: isDeleting }] = useDeleteMaterialMutation();

  const handleAddMaterial = async (e) => {
    e.preventDefault();
    try {
      await addMaterial(formData).unwrap();
      toast.success("Material added successfully");
      setShowCreateModal(false);
      setFormData({
        batch_id: "",
        title: "",
        description: "",
        material_type: "document",
        file_url: "",
      });
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to add material");
    }
  };

  const handleDelete = async (materialId) => {
    if (!confirm("Are you sure you want to delete this material?")) return;
    try {
      await deleteMaterial(materialId).unwrap();
      toast.success("Material deleted successfully");
      refetch();
    } catch (error) {
      toast.error(error.data?.detail || "Failed to delete material");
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
            <FileText size={28} style={{ color: T.accent, marginRight: 8 }} />
            Training Materials
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            Upload and manage training materials
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={RefreshCw} variant="secondary" onClick={() => refetch()}>Refresh</Button>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Add Material</Button>
        </div>
      </div>

      {/* Materials List */}
      {isLoading ? (
        <div style={{ padding: "60px", textAlign: "center", color: T.textMuted }}>
          Loading materials...
        </div>
      ) : materialsData?.materials?.length === 0 ? (
        <div style={{
          padding: "60px",
          textAlign: "center",
          color: T.textMuted,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
        }}>
          <FileText size={48} style={{ color: T.textDim, marginBottom: 16 }} />
          <h3 style={{ color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            No Materials Found
          </h3>
          <p style={{ fontSize: 13, marginBottom: 16 }}>
            Upload your first training material
          </p>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Add Material</Button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16 }}>
          {materialsData?.materials?.map((material) => (
            <div
              key={material.id}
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
                  <FileText size={20} style={{ color: T.accent }} />
                </div>
                <div>
                  <h3 style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{material.title}</h3>
                  <p style={{ fontSize: 11.5, color: T.textDim }}>{material.material_type}</p>
                </div>
              </div>

              <p style={{ fontSize: 12, color: T.textMuted, marginBottom: 12 }}>
                {material.description || "No description"}
              </p>

              <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: T.textMuted }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Layers size={14} />
                  {material.batch_name || "Batch"}
                </span>
              </div>

              <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${T.borderSoft}` }}>
                {material.file_url && (
                  <Button
                    icon={ExternalLink}
                    variant="secondary"
                    size="sm"
                    onClick={() => window.open(material.file_url, "_blank")}
                  >
                    Open
                  </Button>
                )}
                <Button
                  icon={Trash2}
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(material.id)}
                  disabled={isDeleting}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Material Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Add Material">
        <form onSubmit={handleAddMaterial}>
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
              placeholder="Material title"
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              Type *
            </label>
            <select
              value={formData.material_type}
              onChange={(e) => setFormData({ ...formData, material_type: e.target.value })}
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
              <option value="document">Document</option>
              <option value="video">Video</option>
              <option value="presentation">Presentation</option>
              <option value="link">Link</option>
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
              placeholder="Material description"
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.text, marginBottom: 6 }}>
              File URL *
            </label>
            <input
              type="url"
              value={formData.file_url}
              onChange={(e) => setFormData({ ...formData, file_url: e.target.value })}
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
              placeholder="https://example.com/material.pdf"
            />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button type="submit" disabled={isAdding}>
              {isAdding ? "Adding..." : "Add Material"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
