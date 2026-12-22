import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Icon from "../../components/student/shared/Icon";
import Tabs from "../../components/student/shared/Tabs";
import PageHeader from "../../components/student/shared/PageHeader";
import { Field, inputClass } from "../../components/student/shared/Field";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtDate, fmtDateTime, getErrorMessage } from "../../components/student/shared/format";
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

/* ───────────── Modal ───────────── */

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EEF3F9] bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#0F2744]">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-[#F4F8FD] hover:text-slate-600"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ───────────── Training card ───────────── */

function TrainingCard({ training, onView }) {
  const pct = training.progress_pct || 0;
  return (
    <Card className="p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FD]">
          <Icon name="book" className="w-5 h-5 text-[#2B7FFF]" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-[#0F2744] truncate">{training.batch_name}</p>
          <p className="text-sm text-slate-500 truncate">{training.program_title}</p>
        </div>
        <Badge status={training.status} />
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
          <span>Progress</span>
          <span className="font-semibold text-[#0F2744] tabular-nums">{pct.toFixed(1)}%</span>
        </div>
        <ProgressBar value={pct} size="sm" label={`${training.batch_name} progress`} />
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
        <Icon name="clock" className="w-3.5 h-3.5" />
        {training.start_date ? fmtDate(training.start_date) : "Not set"}
      </p>

      <div className="mt-4">
        <Button size="sm" onClick={() => onView(training)}>
          <Icon name="play" className="w-4 h-4" /> View details
        </Button>
      </div>
    </Card>
  );
}

/* ───────────── Materials & Assignments (inside detail modal) ───────────── */

function MaterialRow({ material, onComplete, completing }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border border-[#EEF3F9] bg-[#F4F8FD] px-4 py-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <Icon name="file" className="w-4 h-4 shrink-0 text-slate-400" />
        <span className="truncate text-sm text-slate-700">{material.title}</span>
      </div>
      {material.completed ? (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-600">
          <Icon name="check" className="w-3 h-3" /> Done
        </span>
      ) : (
        <Button size="sm" loading={completing} onClick={() => onComplete(material.id)}>
          Complete
        </Button>
      )}
    </li>
  );
}

function AssignmentRow({ assignment, submitting }) {
  return (
    <li className="rounded-xl border border-[#EEF3F9] bg-[#F4F8FD] p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[#0F2744]">{assignment.title}</span>
        {assignment.submitted && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-600">
            <Icon name="check" className="w-3 h-3" /> Submitted
          </span>
        )}
      </div>
      <p className="mb-3 text-xs leading-relaxed text-slate-500">{assignment.description}</p>
      {!assignment.submitted && (
        <Button size="sm" loading={submitting}>
          Submit
        </Button>
      )}
    </li>
  );
}

/* ───────────── Trainings tab ───────────── */

function Trainings() {
  const q = useStudentTrainingsQuery();
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const detail = useStudentTrainingDetailQuery(selected?.id, { skip: !selected?.id });
  const [completeMaterial, { isLoading: completing }] = useCompleteMaterialMutation();
  const [submitAssignment, { isLoading: submitting }] = useSubmitAssignmentMutation();

  if (q.isLoading) return <PageLoader rows={3} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const list = q.data?.trainings ?? [];

  const handleComplete = async (materialId) => {
    try {
      await completeMaterial({ enrollmentId: selected.enrollment_id, materialId }).unwrap();
      toast.success("Material marked as complete");
      q.refetch();
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't complete material."));
    }
  };

  return (
    <>
      {list.length === 0 ? (
        <EmptyState
          icon="book"
          title="No trainings enrolled"
          description="You haven't been enrolled in any training programs yet."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((t) => (
            <TrainingCard
              key={t.id}
              training={t}
              onView={(training) => {
                setSelected(training);
                setOpen(true);
              }}
            />
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={selected?.batch_name}>
        {detail.isLoading ? (
          <PageLoader rows={2} />
        ) : detail.isError ? (
          <ErrorState error={detail.error} onRetry={detail.refetch} />
        ) : (
          <div className="space-y-6">
            <div>
              <h4 className="mb-3 text-sm font-bold text-[#0F2744]">Materials</h4>
              {detail.data?.materials?.length ? (
                <ul className="space-y-2">
                  {detail.data.materials.map((m) => (
                    <MaterialRow key={m.id} material={m} onComplete={handleComplete} completing={completing} />
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">No materials available</p>
              )}
            </div>

            <div>
              <h4 className="mb-3 text-sm font-bold text-[#0F2744]">Assignments</h4>
              {detail.data?.assignments?.length ? (
                <ul className="space-y-2">
                  {detail.data.assignments.map((a) => (
                    <AssignmentRow key={a.id} assignment={a} submitting={submitting} />
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">No assignments available</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

/* ───────────── Certificates tab ───────────── */

function Certificates() {
  const q = useStudentCertificatesQuery();
  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const list = q.data?.certificates ?? [];
  if (!list.length) {
    return (
      <EmptyState
        icon="award"
        title="No certificates yet"
        description="Complete a training program to earn your certificate."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {list.map((cert) => (
        <Card key={cert.id} className="p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50">
              <Icon name="award" className="w-5 h-5 text-amber-500" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[#0F2744] truncate">{cert.program_title}</p>
              <p className="text-sm text-slate-500 truncate">{cert.batch_name}</p>
            </div>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
            <Icon name="calendar" className="w-3.5 h-3.5" />
            Issued {fmtDate(cert.issued_at)}
          </p>

          {cert.certificate_url && (
            <div className="mt-4">
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(cert.certificate_url, "_blank")}
              >
                <Icon name="download" className="w-4 h-4" /> Download
              </Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}

/* ───────────── Internships tab ───────────── */

function Internships() {
  const q = useStudentInternshipsQuery();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ internship_id: "", date: "", hours_worked: "", activities: "", challenges: "" });
  const [errors, setErrors] = useState({});
  const [submitWorkLog, { isLoading: submitting }] = useSubmitTrainingWorkLogMutation();

  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const list = q.data?.internships ?? [];
  if (!list.length) {
    return (
      <EmptyState
        icon="briefcase"
        title="No internships"
        description="Complete training to get assigned to an internship mentor."
      />
    );
  }

  const openLog = (internship) => {
    setSelected(internship);
    setForm({ internship_id: internship.id, date: "", hours_worked: "", activities: "", challenges: "" });
    setErrors({});
    setOpen(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    ["date", "hours_worked", "activities"].forEach((k) => {
      if (!String(form[k]).trim()) errs[k] = "Required";
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;

    try {
      await submitWorkLog(form).unwrap();
      toast.success("Work log submitted successfully");
      setOpen(false);
      q.refetch();
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't submit work log."));
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((internship) => (
          <Card key={internship.id} className="p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50">
                <Icon name="briefcase" className="w-5 h-5 text-violet-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#0F2744] truncate">{internship.company_name}</p>
                <p className="text-sm text-slate-500 truncate">{internship.role_title}</p>
              </div>
              <Badge status={internship.status} />
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
              <Icon name="calendar" className="w-3.5 h-3.5" />
              {internship.start_date ? fmtDate(internship.start_date) : "Not set"}
            </p>

            <div className="mt-4">
              <Button
                size="sm"
                onClick={() => openLog(internship)}
                disabled={internship.status !== "active"}
              >
                <Icon name="plus" className="w-4 h-4" /> Submit work log
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Submit work log">
        <form onSubmit={submit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Date" htmlFor="date" required error={errors.date}>
              <input
                id="date"
                type="date"
                className={inputClass(errors.date)}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </Field>
            <Field label="Hours worked" htmlFor="hours" required error={errors.hours_worked}>
              <input
                id="hours"
                type="number"
                min="0.5"
                step="0.5"
                className={inputClass(errors.hours_worked)}
                value={form.hours_worked}
                onChange={(e) => setForm({ ...form, hours_worked: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Activities" htmlFor="activities" required error={errors.activities}>
            <textarea
              id="activities"
              rows={3}
              className={inputClass(errors.activities)}
              value={form.activities}
              onChange={(e) => setForm({ ...form, activities: e.target.value })}
              placeholder="Describe your activities..."
            />
          </Field>
          <Field label="Challenges" htmlFor="challenges">
            <textarea
              id="challenges"
              rows={2}
              className={inputClass()}
              value={form.challenges}
              onChange={(e) => setForm({ ...form, challenges: e.target.value })}
              placeholder="Any challenges faced..."
            />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              Submit log
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}

/* ───────────── Page ───────────── */

export default function StudentTraining() {
  const [params, setParams] = useSearchParams();
  const ids = ["trainings", "certificates", "internships"];
  const tab = ids.includes(params.get("tab")) ? params.get("tab") : "trainings";
  const setTab = (id) => setParams(id === "trainings" ? {} : { tab: id }, { replace: true });

  return (
    <div>
      <PageHeader
        title="My Training"
        description="View your enrolled training programs and progress."
        actions={
          <Button variant="outline" onClick={() => window.location.reload()}>
            <Icon name="refresh" className="w-4 h-4" /> Refresh
          </Button>
        }
      />
      <Tabs
        className="mb-6"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "trainings", label: "Trainings" },
          { id: "certificates", label: "Certificates" },
          { id: "internships", label: "Internships" },
        ]}
      />
      {tab === "trainings" && <Trainings />}
      {tab === "certificates" && <Certificates />}
      {tab === "internships" && <Internships />}
    </div>
  );
}