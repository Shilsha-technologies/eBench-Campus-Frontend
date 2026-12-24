// src/pages/trainer/TrainerAssignments.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import {
  useTrainerBatchesQuery,
  useTrainerAssignmentsQuery,
  useCreateAssignmentMutation,
  useUpdateAssignmentMutation,
  useDeleteAssignmentMutation,
  useAssignmentSubmissionsQuery,
  useGradeSubmissionMutation,
  useCompleteEnrollmentMutation,
} from "../../redux/services/trainingApi";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { asArray, fmtDate, toastApiError } from "./trainerHelpers";

/* ── Card ── */
const AssignmentCard = ({ assignment, onSubmissions, onDelete }) => (
  <li className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors">
    <div className="flex items-start justify-between gap-3 mb-3">
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-[#0F2744] truncate">{assignment.title}</h3>
        <p className="text-xs text-slate-500 capitalize">
          {assignment.assignment_type || assignment.type || "assignment"}
        </p>
      </div>
      <Badge status={assignment.status || "active"} />
    </div>

    <p className="text-sm text-slate-600 mb-3 line-clamp-2">
      {assignment.description || "No description"}
    </p>

    <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
      <span className="flex items-center gap-1.5">
        <Icon name="award" className="w-3.5 h-3.5 shrink-0" />
        Max: {assignment.max_score ?? "—"}
      </span>
      {assignment.due_date && (
        <span className="flex items-center gap-1.5">
          <Icon name="calendar" className="w-3.5 h-3.5 shrink-0" />
          Due {fmtDate(assignment.due_date)}
        </span>
      )}
    </div>

    <div className="flex gap-2 pt-3 border-t border-[#E2EDF8]">
      <Button variant="secondary" size="sm" onClick={() => onSubmissions(assignment)}>
        <Icon name="award" className="w-4 h-4 mr-1" /> Submissions
      </Button>
      <Button variant="ghost" size="sm" onClick={() => onDelete(assignment.id)}>
        <Icon name="trash" className="w-4 h-4 mr-1" /> Delete
      </Button>
    </div>
  </li>
);

/* ── Submissions modal ── */
const SubmissionsModal = ({ isOpen, onClose, assignment }) => {
  const [grades, setGrades] = useState({});

  const {
    data: subRes,
    isLoading,
    isError,
    error,
    refetch,
  } = useAssignmentSubmissionsQuery(assignment?.id, {
    skip: !isOpen || !assignment?.id,
  });

  const [gradeSubmission, { isLoading: grading }] = useGradeSubmissionMutation();
  const [completeEnrollment] = useCompleteEnrollmentMutation();

  const submissions = asArray(subRes?.submissions);

  if (!isOpen) return null;

  const submitGrade = async (sub) => {
    const raw = grades[sub.id];
    if (raw === undefined || raw === "") {
      toast.error("Enter a score first");
      return;
    }
    const score = Number(raw);
    if (Number.isNaN(score) || score < 0 || score > (assignment.max_score ?? 100)) {
      toast.error(`Score must be 0–${assignment.max_score ?? 100}`);
      return;
    }
    try {
      await gradeSubmission({ submissionId: sub.id, score }).unwrap();
      toast.success("Submission graded");
      setGrades((g) => ({ ...g, [sub.id]: "" }));
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to grade submission");
    }
  };

  const completeStudent = async (sub) => {
    if (!sub.enrollment_id) {
      toast.error("No enrollment id available on this row");
      return;
    }
    if (!confirm("Mark this training as completed for the student?")) return;
    try {
      await completeEnrollment(sub.enrollment_id).unwrap();
      toast.success("Enrollment completed");
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to complete enrollment");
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
            Submissions — {assignment?.title}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
          {isLoading ? (
            <PageLoader rows={4} />
          ) : isError ? (
            <ErrorState error={error} onRetry={refetch} title="Couldn't load submissions" />
          ) : submissions.length === 0 ? (
            <EmptyState
              icon="file"
              title="No submissions yet"
              description="Students haven't submitted yet."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E2EDF8]">
                    {["Student", "Submitted", "Score", "Actions"].map((h) => (
                      <th
                        key={h}
                        className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((sub) => {
                    const graded = sub.score != null || sub.grade != null;
                    const score = sub.score ?? sub.grade;
                    return (
                      <tr key={sub.id} className="border-b border-[#E2EDF8]/50">
                        <td className="py-3 px-4 font-medium text-[#0F2744]">
                          {sub.student_name || "—"}
                          {sub.student_email && (
                            <div className="text-xs text-slate-500">
                              {sub.student_email}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-600">
                          {fmtDate(sub.submitted_at)}
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-600">
                          {graded ? `${score}/${assignment?.max_score ?? "—"}` : "Not graded"}
                        </td>
                        <td className="py-3 px-4">
                          {graded ? (
                            <div className="flex items-center gap-2">
                              <Badge status="completed" />
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => completeStudent(sub)}
                              >
                                Complete
                              </Button>
                            </div>
                          ) : (
                            <div className="flex gap-2 items-center">
                              <input
                                type="number"
                                min="0"
                                max={assignment?.max_score ?? 100}
                                placeholder="Score"
                                value={grades[sub.id] ?? ""}
                                onChange={(e) =>
                                  setGrades((g) => ({ ...g, [sub.id]: e.target.value }))
                                }
                                className="w-16 px-2 py-1 border border-slate-300 rounded text-sm"
                              />
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => submitGrade(sub)}
                                loading={grading}
                              >
                                Grade
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ── Create modal ── */
const CreateAssignmentModal = ({ isOpen, onClose, batches, onSubmit, saving }) => {
  const [form, setForm] = useState({
    batch_id: "",
    title: "",
    description: "",
    assignment_type: "assignment",
    due_date: "",
    max_score: 100,
  });

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      batch_id: form.batch_id,
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      assignment_type: form.assignment_type,
      due_date: form.due_date || undefined,
      max_score: Number(form.max_score) || 100,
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
          <h3 className="font-semibold text-[#0F2744]">Create Assignment</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
          <form onSubmit={submit} className="space-y-4">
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
                value={form.assignment_type}
                onChange={(e) =>
                  setForm({ ...form, assignment_type: e.target.value })
                }
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              >
                <option value="assignment">Assignment</option>
                <option value="quiz">Quiz</option>
                <option value="project">Project</option>
              </select>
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
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  value={form.due_date}
                  onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Max Score
                </label>
                <input
                  type="number"
                  value={form.max_score}
                  onChange={(e) =>
                    setForm({ ...form, max_score: e.target.value })
                  }
                  min="1"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" loading={saving}>
                Create Assignment
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ── Page ── */
export default function TrainerAssignments() {
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const { data: batchesRes } = useTrainerBatchesQuery();
  const batches = asArray(batchesRes?.batches);

  const {
    data: asgRes,
    isLoading,
    isError,
    error,
    refetch,
  } = useTrainerAssignmentsQuery(selectedBatchId, { skip: !selectedBatchId });

  const [createAssignment, { isLoading: creating }] = useCreateAssignmentMutation();
  const [deleteAssignment] = useDeleteAssignmentMutation();

  const assignments = asArray(asgRes?.assignments);

  const handleCreate = async (payload) => {
    try {
      await createAssignment(payload).unwrap();
      toast.success("Assignment created");
      setShowCreate(false);
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to create assignment");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this assignment?")) return;
    try {
      await deleteAssignment(id).unwrap();
      toast.success("Assignment deleted");
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to delete assignment");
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
          title="Assignments"
          description="Create and manage student assignments and quizzes"
          actions={
            <Button
              variant="primary"
              onClick={() => setShowCreate(true)}
              disabled={!selectedBatchId}
            >
              <Icon name="plus" className="w-4 h-4 mr-1" /> Create Assignment
            </Button>
          }
        />

        <Card>
          <CardHeader
            title="Assignments"
            description={
              selectedBatchId
                ? `${assignments.length} assignments in selected batch`
                : "Pick a batch to view assignments"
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
                description="Select a batch above to see its assignments."
              />
            ) : isLoading ? (
              <PageLoader rows={3} />
            ) : isError ? (
              <ErrorState error={error} onRetry={refetch} title="Couldn't load assignments" />
            ) : assignments.length === 0 ? (
              <EmptyState
                icon="file"
                title="No assignments yet"
                description="Create your first assignment for this batch."
              />
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {assignments.map((a) => (
                  <AssignmentCard
                    key={a.id}
                    assignment={a}
                    onSubmissions={setSelectedAssignment}
                    onDelete={handleDelete}
                  />
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <CreateAssignmentModal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        batches={batches}
        onSubmit={handleCreate}
        saving={creating}
      />

      <SubmissionsModal
        isOpen={!!selectedAssignment}
        onClose={() => setSelectedAssignment(null)}
        assignment={selectedAssignment}
      />
    </div>
  );
}