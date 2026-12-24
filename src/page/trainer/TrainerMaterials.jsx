// src/pages/trainer/TrainerMaterials.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import {
  useTrainerBatchesQuery,
  useTrainerMaterialsQuery,
  useAddMaterialMutation,
  useUpdateMaterialMutation,
  useDeleteMaterialMutation,
} from "../../redux/services/trainingApi";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { asArray, toastApiError } from "./trainerHelpers";

const MaterialCard = ({ material, onOpen, onEdit, onDelete }) => (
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

    <div className="flex gap-2 pt-3 border-t border-[#E2EDF8]">
      {material.url && (
        <Button variant="secondary" size="sm" onClick={() => onOpen(material.url)}>
          <Icon name="external-link" className="w-4 h-4 mr-1" /> Open
        </Button>
      )}
      <Button variant="ghost" size="sm" onClick={() => onEdit(material)}>
        <Icon name="check" className="w-4 h-4 mr-1" /> Edit
      </Button>
      <Button variant="ghost" size="sm" onClick={() => onDelete(material.id)}>
        <Icon name="trash" className="w-4 h-4 mr-1" /> Delete
      </Button>
    </div>
  </li>
);

const MaterialFormModal = ({ isOpen, onClose, batches, initial, onSubmit, saving }) => {
  const [form, setForm] = useState({
    batch_id: initial?.batch_id ?? "",
    title: initial?.title ?? "",
    material_type: initial?.material_type ?? "reading",
    url: initial?.url ?? "",
    description: initial?.description ?? "",
    position: initial?.position ?? 0,
  });

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      batch_id: form.batch_id,
      title: form.title.trim(),
      material_type: form.material_type,
      url: form.url.trim(),
      description: form.description.trim() || undefined,
      position: Number(form.position) || 0,
    });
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
          <h3 className="font-semibold text-[#0F2744]">
            {initial ? "Edit Material" : "Add Material"}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
          <form onSubmit={submit} className="space-y-4">
            {!initial && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Batch *
                </label>
                <select
                  value={form.batch_id}
                  onChange={(e) => setForm({ ...form, batch_id: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                >
                  <option value="">Select a batch…</option>
                  {batches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Type *
              </label>
              <select
                value={form.material_type}
                onChange={(e) => setForm({ ...form, material_type: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              >
                <option value="video">Video</option>
                <option value="reading">Reading</option>
                <option value="file">File</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                URL *
              </label>
              <input
                type="url"
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Position
              </label>
              <input
                type="number"
                value={form.position}
                onChange={(e) => setForm({ ...form, position: e.target.value })}
                min="0"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" loading={saving}>
                {initial ? "Save changes" : "Add Material"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function TrainerMaterials() {
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const { data: batchesRes } = useTrainerBatchesQuery();
  const batches = asArray(batchesRes?.batches);

  const {
    data: matsRes,
    isLoading,
    isError,
    error,
    refetch,
  } = useTrainerMaterialsQuery(selectedBatchId, { skip: !selectedBatchId });

  const [addMaterial, { isLoading: adding }] = useAddMaterialMutation();
  const [updateMaterial, { isLoading: updating }] = useUpdateMaterialMutation();
  const [deleteMaterial] = useDeleteMaterialMutation();

  const materials = asArray(matsRes?.materials);

  const handleCreate = async (payload) => {
    try {
      await addMaterial(payload).unwrap();
      toast.success("Material added");
      setShowForm(false);
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to add material");
    }
  };

  const handleUpdate = async (payload) => {
    try {
      await updateMaterial({ materialId: editing.id, ...payload }).unwrap();
      toast.success("Material updated");
      setShowForm(false);
      setEditing(null);
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to update material");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this material?")) return;
    try {
      await deleteMaterial(id).unwrap();
      toast.success("Material deleted");
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to delete material");
    }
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
            <Button
              variant="primary"
              onClick={() => {
                setEditing(null);
                setShowForm(true);
              }}
              disabled={!selectedBatchId}
            >
              <Icon name="plus" className="w-4 h-4 mr-1" /> Add Material
            </Button>
          }
        />

        <Card>
          <CardHeader
            title="Materials"
            description={
              selectedBatchId
                ? `${materials.length} materials in selected batch`
                : "Pick a batch to view materials"
            }
          />
          <div className="p-5">
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Batch
              </label>
              <select
                value={selectedBatchId}
                onChange={(e) => setSelectedBatchId(e.target.value)}
                className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              >
                <option value="">Select a batch…</option>
                {batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {!selectedBatchId ? (
              <EmptyState
                icon="file"
                title="Choose a batch"
                description="Select a batch above to see its materials."
              />
            ) : isLoading ? (
              <PageLoader rows={3} />
            ) : isError ? (
              <ErrorState error={error} onRetry={refetch} title="Couldn't load materials" />
            ) : materials.length === 0 ? (
              <EmptyState
                icon="file"
                title="No materials yet"
                description="Add your first material to this batch."
              />
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {materials.map((m) => (
                  <MaterialCard
                    key={m.id}
                    material={m}
                    onOpen={(u) => window.open(u, "_blank")}
                    onEdit={(mat) => {
                      setEditing({ ...mat, batch_id: selectedBatchId });
                      setShowForm(true);
                    }}
                    onDelete={handleDelete}
                  />
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <MaterialFormModal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditing(null);
        }}
        batches={batches}
        initial={editing}
        onSubmit={editing ? handleUpdate : handleCreate}
        saving={adding || updating}
      />
    </div>
  );
}