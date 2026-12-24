// src/pages/trainer/TrainerSessions.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import {
  useTrainerBatchesQuery,
  useTrainerSessionsQuery,
  useCreateSessionMutation,
  useUpdateSessionMutation,
  useDeleteSessionMutation,
  useGetSessionAttendanceQuery,
  useMarkAttendanceMutation,
  useTrainerBatchStudentsQuery,
} from "../../redux/services/trainingApi";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtDateTime, asArray, toIsoWithTz, toastApiError } from "./trainerHelpers";

/* ── Session card ── */
const SessionCard = ({ session, onEdit, onComplete, onCancel, onDelete, onAttendance }) => (
  <li className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors">
    <div className="flex items-start justify-between gap-3 mb-3">
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-[#0F2744] truncate">{session.title}</h3>
        <p className="text-xs text-slate-500 mt-1 line-clamp-2">
          {session.notes || "No notes"}
        </p>
      </div>
      <Badge status={session.status} />
    </div>

    <div className="flex items-center gap-4 text-xs text-slate-500 mb-2">
      <span className="flex items-center gap-1.5">
        <Icon name="calendar" className="w-3.5 h-3.5 shrink-0" />
        {fmtDateTime(session.starts_at)}
      </span>
    </div>

    {session.meeting_url && (
      <a
        href={session.meeting_url}
        target="_blank"
        rel="noreferrer"
        className="text-xs text-[#2B7FFF] hover:underline flex items-center gap-1 mb-3"
      >
        <Icon name="external-link" className="w-3.5 h-3.5" />
        Join meeting
      </a>
    )}

    <div className="flex flex-wrap gap-2 pt-3 border-t border-[#E2EDF8]">
      {session.status === "scheduled" && (
        <>
          <Button variant="primary" size="sm" onClick={() => onComplete(session)}>
            <Icon name="check" className="w-4 h-4 mr-1" /> Complete
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onCancel(session)}>
            Cancel
          </Button>
        </>
      )}
      <Button variant="secondary" size="sm" onClick={() => onAttendance(session)}>
        <Icon name="user" className="w-4 h-4 mr-1" /> Attendance
      </Button>
      <Button variant="ghost" size="sm" onClick={() => onDelete(session)}>
        <Icon name="trash" className="w-4 h-4 mr-1" /> Delete
      </Button>
    </div>
  </li>
);

/* ── Create / edit modal ── */
const SessionFormModal = ({ isOpen, onClose, batches, initial, onSubmit, saving }) => {
  const [form, setForm] = useState({
    batch_id: initial?.batch_id ?? "",
    title: initial?.title ?? "",
    starts_at: initial?.starts_at?.slice(0, 16) ?? "",
    ends_at: initial?.ends_at?.slice(0, 16) ?? "",
    meeting_url: initial?.meeting_url ?? "",
    notes: initial?.notes ?? "",
  });

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      batch_id: form.batch_id,
      title: form.title.trim(),
      starts_at: toIsoWithTz(form.starts_at),
      ends_at: form.ends_at ? toIsoWithTz(form.ends_at) : undefined,
      meeting_url: form.meeting_url.trim() || undefined,
      notes: form.notes.trim() || undefined,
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
            {initial ? "Edit Session" : "Create Session"}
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
                Starts at *
              </label>
              <input
                type="datetime-local"
                value={form.starts_at}
                onChange={(e) => setForm({ ...form, starts_at: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Ends at
              </label>
              <input
                type="datetime-local"
                value={form.ends_at}
                onChange={(e) => setForm({ ...form, ends_at: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Meeting URL
              </label>
              <input
                type="url"
                value={form.meeting_url}
                onChange={(e) => setForm({ ...form, meeting_url: e.target.value })}
                placeholder="https://meet.example.com/x"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Notes
              </label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" loading={saving}>
                {initial ? "Save changes" : "Create Session"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ── Attendance modal (Steps 9 & 10) ── */
const AttendanceModal = ({ isOpen, onClose, session }) => {
  const { data: attRes, isLoading } = useGetSessionAttendanceQuery(
    session?.id,
    { skip: !isOpen || !session?.id }
  );
  const { data: studentsRes } = useTrainerBatchStudentsQuery(
    session?.batch_id,
    { skip: !isOpen || !session?.batch_id }
  );
  const [markAttendance, { isLoading: saving }] = useMarkAttendanceMutation();

  const existing = asArray(attRes?.attendance);
  const students = asArray(studentsRes?.students);
  const [records, setRecords] = useState({});

  if (!isOpen) return null;

  // Merge existing attendance into local state on first load.
  if (
    Object.keys(records).length === 0 &&
    existing.length > 0 &&
    students.length > 0
  ) {
    const seeded = {};
    existing.forEach((a) => {
      seeded[a.enrollment_id] = a.attendance_status;
    });
    setRecords(seeded);
  }

  const setStatus = (enrollmentId, status) =>
    setRecords((r) => ({ ...r, [enrollmentId]: status }));

  const save = async () => {
    const payload = Object.entries(records)
      .filter(([, status]) => status)
      .map(([enrollment_id, status]) => ({ enrollment_id, status }));
    if (payload.length === 0) {
      toast.error("Mark at least one student first");
      return;
    }
    try {
      await markAttendance({
        sessionId: session.id,
        records: payload,
      }).unwrap();
      toast.success("Attendance saved");
      onClose();
    } catch (err) {
      toastApiError(err, "Failed to save attendance");
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2EDF8] flex items-center justify-between">
          <h3 className="font-semibold text-[#0F2744]">
            Attendance — {session?.title}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {isLoading ? (
            <PageLoader rows={4} />
          ) : students.length === 0 ? (
            <EmptyState
              icon="user"
              title="No students in this batch"
              description="Enroll students into the batch first."
            />
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2EDF8]">
                  <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">
                    Student
                  </th>
                  <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.enrollment_id} className="border-b border-[#E2EDF8]/50">
                    <td className="py-2 px-3">
                      <div className="font-medium text-[#0F2744]">
                        {s.student_name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {s.student_email}
                      </div>
                    </td>
                    <td className="py-2 px-3">
                      <select
                        value={records[s.enrollment_id] ?? ""}
                        onChange={(e) =>
                          setStatus(s.enrollment_id, e.target.value)
                        }
                        className="px-2 py-1 border border-slate-300 rounded text-sm"
                      >
                        <option value="">—</option>
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="late">Late</option>
                        <option value="excused">Excused</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#E2EDF8] flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={save} loading={saving}>
            Save attendance
          </Button>
        </div>
      </div>
    </div>
  );
};

/* ── Page ── */
export default function TrainerSessions() {
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [attSession, setAttSession] = useState(null);

  const { data: batchesRes } = useTrainerBatchesQuery();
  const batches = asArray(batchesRes?.batches);

  const {
    data: sessionsRes,
    isLoading,
    isError,
    error,
    refetch,
  } = useTrainerSessionsQuery(selectedBatchId, { skip: !selectedBatchId });

  const [createSession, { isLoading: creating }] = useCreateSessionMutation();
  const [updateSession, { isLoading: updating }] = useUpdateSessionMutation();
  const [deleteSession] = useDeleteSessionMutation();

  const sessions = asArray(sessionsRes?.sessions);

  const handleCreate = async (payload) => {
    try {
      await createSession(payload).unwrap();
      toast.success("Session scheduled");
      setShowForm(false);
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to create session");
    }
  };

  const handleUpdate = async (payload) => {
    try {
      await updateSession({ sessionId: editing.id, ...payload }).unwrap();
      toast.success("Session updated");
      setShowForm(false);
      setEditing(null);
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to update session");
    }
  };

  const handleComplete = async (session) => {
    try {
      await updateSession({ sessionId: session.id, status: "completed" }).unwrap();
      toast.success("Session marked complete");
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to complete session");
    }
  };

  const handleCancel = async (session) => {
    try {
      await updateSession({ sessionId: session.id, status: "cancelled" }).unwrap();
      toast.success("Session cancelled");
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to cancel session");
    }
  };

  const handleDelete = async (session) => {
    if (!confirm("Delete this session? This cannot be undone.")) return;
    try {
      await deleteSession(session.id).unwrap();
      toast.success("Session deleted");
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to delete session");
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
          title="Training Sessions"
          description="Schedule and manage training sessions"
          actions={
            <Button
              variant="primary"
              onClick={() => {
                setEditing(null);
                setShowForm(true);
              }}
              disabled={!selectedBatchId}
            >
              <Icon name="plus" className="w-4 h-4 mr-1" />
              Create Session
            </Button>
          }
        />

        <Card>
          <CardHeader
            title="Sessions"
            description={
              selectedBatchId
                ? `${sessions.length} sessions in selected batch`
                : "Pick a batch to view sessions"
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
                icon="calendar"
                title="Choose a batch"
                description="Select a batch above to see its sessions."
              />
            ) : isLoading ? (
              <PageLoader rows={3} />
            ) : isError ? (
              <ErrorState error={error} onRetry={refetch} title="Couldn't load sessions" />
            ) : sessions.length === 0 ? (
              <EmptyState
                icon="calendar"
                title="No sessions yet"
                description="Create your first session for this batch."
              />
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {sessions.map((s) => (
                  <SessionCard
                    key={s.id}
                    session={s}
                    onEdit={(sess) => {
                      setEditing(sess);
                      setShowForm(true);
                    }}
                    onComplete={handleComplete}
                    onCancel={handleCancel}
                    onDelete={handleDelete}
                    onAttendance={(sess) => setAttSession(sess)}
                  />
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <SessionFormModal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditing(null);
        }}
        batches={batches}
        initial={editing ? { ...editing, batch_id: selectedBatchId } : null}
        onSubmit={editing ? handleUpdate : handleCreate}
        saving={creating || updating}
      />

      <AttendanceModal
        isOpen={!!attSession}
        onClose={() => setAttSession(null)}
        session={attSession}
      />
    </div>
  );
}