import { useState } from "react";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState } from "../../components/student/shared/States";
import { initials } from "../../components/student/shared/format";

// Hardcoded data - will be replaced with API integration later
const MOCK_MATERIALS = [
  {
    id: 1,
    title: "React Fundamentals Guide",
    description: "Introduction to React components and state management",
    material_type: "document",
    batch_name: "Full Stack Development",
    file_url: "https://example.com/react-guide.pdf",
  },
  {
    id: 2,
    title: "Data Science Basics",
    description: "Introduction to Python for data analysis",
    material_type: "video",
    batch_name: "Data Science Fundamentals",
    file_url: "https://example.com/data-science-video.mp4",
  },
  {
    id: 3,
    title: "Mobile Development Slides",
    description: "Flutter and React Native comparison",
    material_type: "presentation",
    batch_name: "Mobile App Development",
    file_url: "https://example.com/mobile-slides.pptx",
  },
];

const MaterialCard = ({ material, onOpen, onDelete }) => {
  return (
    <li className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <span className="w-10 h-10 rounded-xl bg-[#2B7FFF]/10 flex items-center justify-center shrink-0">
          <Icon name="file" className="w-5 h-5 text-[#2B7FFF]" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-[#0F2744] truncate">{material.title}</h3>
          <p className="text-xs text-slate-500 capitalize">{material.material_type}</p>
        </div>
      </div>

      <p className="text-sm text-slate-600 mb-3 line-clamp-2">
        {material.description || "No description"}
      </p>

      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
        <Icon name="briefcase" className="w-3.5 h-3.5 shrink-0" />
        {material.batch_name || "Batch"}
      </div>

      <div className="flex gap-2 pt-3 border-t border-[#E2EDF8]">
        {material.file_url && (
          <Button variant="secondary" size="sm" onClick={() => onOpen(material.file_url)}>
            <Icon name="external-link" className="w-4 h-4 mr-1" />
            Open
          </Button>
        )}
        <Button variant="ghost" size="sm" onClick={() => onDelete(material.id)}>
          <Icon name="trash" className="w-4 h-4 mr-1" />
          Delete
        </Button>
      </div>
    </li>
  );
};

const AddMaterialModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    batch_id: "",
    title: "",
    description: "",
    material_type: "document",
    file_url: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      batch_id: "",
      title: "",
      description: "",
      material_type: "document",
      file_url: "",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2EDF8] flex items-center justify-between">
          <h3 className="font-semibold text-[#0F2744]">Add Material</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Batch *</label>
              <select
                value={formData.batch_id}
                onChange={(e) => setFormData({ ...formData, batch_id: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              >
                <option value="">Select a batch...</option>
                <option value="1">Full Stack Development</option>
                <option value="2">Data Science Fundamentals</option>
                <option value="3">Mobile App Development</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                placeholder="Material title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Type *</label>
              <select
                value={formData.material_type}
                onChange={(e) => setFormData({ ...formData, material_type: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              >
                <option value="document">Document</option>
                <option value="video">Video</option>
                <option value="presentation">Presentation</option>
                <option value="link">Link</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF] resize-vertical"
                placeholder="Material description"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">File URL *</label>
              <input
                type="url"
                value={formData.file_url}
                onChange={(e) => setFormData({ ...formData, file_url: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                placeholder="https://example.com/material.pdf"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" onClick={onClose}>Cancel</Button>
              <Button variant="primary" type="submit">Add Material</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function TrainerMaterials() {
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAddMaterial = (data) => {
    console.log("Add material:", data);
    // API call will be added later
  };

  const handleOpenMaterial = (fileUrl) => {
    window.open(fileUrl, "_blank");
  };

  const handleDeleteMaterial = (materialId) => {
    if (!confirm("Are you sure you want to delete this material?")) return;
    console.log("Delete material:", materialId);
    // API call will be added later
  };

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Training Materials"
          description="Upload and manage training materials"
          actions={
            <Button variant="primary" onClick={() => setShowAddModal(true)}>
              <Icon name="plus" className="w-4 h-4 mr-1" />
              Add Material
            </Button>
          }
        />

        <Card>
          <CardHeader
            title="All Materials"
            description={`${MOCK_MATERIALS.length} materials uploaded`}
          />
          <div className="p-5">
            {MOCK_MATERIALS.length === 0 ? (
              <EmptyState
                icon="file"
                title="No materials found"
                description="Upload your first training material to get started."
              />
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {MOCK_MATERIALS.map((material) => (
                  <MaterialCard
                    key={material.id}
                    material={material}
                    onOpen={handleOpenMaterial}
                    onDelete={handleDeleteMaterial}
                  />
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <AddMaterialModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddMaterial}
      />
    </div>
  );
}
