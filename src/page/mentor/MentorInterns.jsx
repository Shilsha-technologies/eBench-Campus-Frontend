import { useState } from "react";
import toast from "react-hot-toast";
import {
  useMentorInternsQuery,
  useMentorInternLogsQuery,
  useReviewWorkLogMutation,
  useSubmitInternReviewMutation,
} from "../../redux/services/trainingApi";
import Card from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import Modal from "../../components/student/shared/Modal";
import PageHeader from "../../components/student/shared/PageHeader";
import { Field, inputClass } from "../../components/student/shared/Field";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtDate, getErrorMessage, initials } from "../../components/student/shared/format";

const RATINGS = [
  [5, "Excellent"],
  [4, "Good"],
  [3, "Satisfactory"],
  [2, "Needs improvement"],
  [1, "Poor"],
];

const NEW_LOG_REVIEW = { log_id: "", status: "", feedback: "" };
const NEW_INTERN_REVIEW = { internship_id: "", review_type: "mid", rating: 5, feedback: "" };

export default function MentorInterns() {
  const [selectedIntern, setSelectedIntern] = useState(null); // opens the work-logs modal
  const [logReview, setLogReview] = useState(null); // { log_id, status, feedback } -> review-a-log modal
  const [internReview, setInternReview] = useState(null); // { internship_id, ... } -> review-an-intern modal
  const [errors, setErrors] = useState({});

  const interns = useMentorInternsQuery();
  const logs = useMentorInternLogsQuery(selectedIntern?.id, { skip: !selectedIntern?.id });
  const [reviewWorkLog, { isLoading: isReviewing }] = useReviewWorkLogMutation();
  const [submitInternReview, { isLoading: isSubmittingReview }] = useSubmitInternReviewMutation();

  const list = interns.data?.interns ?? [];

  const submitLogReview = async (e) => {
    e.preventDefault();
    if (!logReview.status) return setErrors({ status: "Choose approve or reject" });
    setErrors({});
    try {
      await reviewWorkLog(logReview).unwrap();
      toast.success("Work log reviewed");
      setLogReview(null);
      logs.refetch(); // the logs list is a separate query, so refresh it too
      interns.refetch();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to review work log"));
    }
  };

  const submitInternReviewForm = async (e) => {
    e.preventDefault();
    if (!internReview.feedback.trim()) return setErrors({ feedback: "Feedback is required" });
    setErrors({});
    try {
      await submitInternReview({ ...internReview, feedback: internReview.feedback.trim() }).unwrap();
      toast.success("Intern review submitted");
      setInternReview(null);
      interns.refetch();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to submit review"));
    }
  };

  const closeLogReview = () => { setLogReview(null); setErrors({}); };
  const closeInternReview = () => { setInternReview(null); setErrors({}); };

  const pendingInLogs = (logs.data?.logs ?? []).filter((l) => l.review_status === "pending").length;

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="My interns"
          description="Review work logs and submit mid or final reviews for the interns assigned to you."
          actions={
            <Button variant="secondary" onClick={interns.refetch} loading={interns.isFetching && !interns.isLoading}>
              <Icon name="refresh" className="w-4 h-4" /> Refresh
            </Button>
          }
        />

        {interns.isLoading ? (
          <PageLoader rows={1} />
        ) : interns.isError ? (
          <ErrorState error={interns.error} onRetry={interns.refetch} title="Couldn't load your interns" />
        ) : list.length === 0 ? (
          <EmptyState icon="user" title="No interns assigned" description="You haven't been assigned any interns yet." />
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {list.map((intern) => (
              <Card as="li" hover key={intern.id} className="p-5 flex flex-col">
                <div className="flex items-start gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#2B7FFF] text-white font-bold flex items-center justify-center shrink-0">
                    {initials(intern.student_name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-semibold text-[#0F2744] truncate">{intern.student_name}</h2>
                    <p className="text-xs text-slate-500 truncate">{intern.student_email}</p>
                  </div>
                  <Badge status={intern.status} />
                </div>

                <dl className="mt-4 space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Icon name="building" className="w-4 h-4 text-slate-400 shrink-0" />
                    <dd className="truncate">{intern.company_name}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="briefcase" className="w-4 h-4 text-slate-400 shrink-0" />
                    <dd className="truncate">{intern.role_title}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="calendar" className="w-4 h-4 text-slate-400 shrink-0" />
                    <dd>{intern.start_date ? `Started ${fmtDate(intern.start_date)}` : "Start date not set"}</dd>
                  </div>
                </dl>

                <div className="mt-auto pt-4 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedIntern(intern)}>
                    <Icon name="eye" className="w-4 h-4" /> Work logs
                  </Button>
                  {intern.status === "active" && (
                    <Button size="sm" onClick={() => setInternReview({ ...NEW_INTERN_REVIEW, internship_id: intern.id })}>
                      <Icon name="star" className="w-4 h-4" /> Submit review
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </ul>
        )}
      </div>

      {/* ── Work logs ── */}
      <Modal
        open={Boolean(selectedIntern)}
        onClose={() => setSelectedIntern(null)}
        size="lg"
        title={`Work logs · ${selectedIntern?.student_name ?? ""}`}
      >
        {logs.isLoading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading work logs…</p>
        ) : logs.isError ? (
          <ErrorState error={logs.error} onRetry={logs.refetch} title="Couldn't load work logs" />
        ) : (logs.data?.logs ?? []).length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">No work logs submitted yet.</p>
        ) : (
          <>
            {pendingInLogs > 0 && (
              <p className="mb-3 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                {pendingInLogs} {pendingInLogs === 1 ? "log needs" : "logs need"} your review.
              </p>
            )}
            <ul className="space-y-3">
              {logs.data.logs.map((log) => (
                <li key={log.id} className="rounded-xl border border-[#E2EDF8] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[#0F2744]">
                      {fmtDate(log.date)}
                      <span className="font-normal text-slate-500"> · {log.hours_worked}h</span>
                    </p>
                    <Badge status={log.review_status} />
                  </div>
                  <p className="text-sm text-slate-700 mt-2 whitespace-pre-wrap">{log.activities}</p>
                  {log.review_status === "pending" && (
                    <Button
                      size="sm"
                      className="mt-3"
                      disabled={isReviewing}
                      onClick={() => setLogReview({ ...NEW_LOG_REVIEW, log_id: log.id })}
                    >
                      Review
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </Modal>

      {/* ── Review one work log (rendered after the logs modal so it stacks on top) ── */}
      <Modal open={Boolean(logReview)} onClose={closeLogReview} title="Review work log">
        {logReview && (
          <form onSubmit={submitLogReview} noValidate className="space-y-4">
            <Field label="Decision" required error={errors.status}>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Decision">
                {[["approved", "Approve", "check"], ["rejected", "Reject", "close"]].map(([v, label, icon]) => {
                  const on = logReview.status === v;
                  const tone = v === "approved" ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-rose-500 bg-rose-50 text-rose-700";
                  return (
                    <button
                      key={v}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setLogReview({ ...logReview, status: v })}
                      className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                        on ? tone : "border-[#D3E3F5] text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon name={icon} className="w-4 h-4" /> {label}
                    </button>
                  );
                })}
              </div>
            </Field>
            <Field label="Feedback" htmlFor="log-feedback" hint="Optional. The intern can see this.">
              <textarea
                id="log-feedback"
                rows={4}
                className={inputClass()}
                value={logReview.feedback}
                onChange={(e) => setLogReview({ ...logReview, feedback: e.target.value })}
                placeholder="Your feedback…"
              />
            </Field>
            <div className="flex justify-end gap-2 pt-1">
              <Button variant="secondary" onClick={closeLogReview}>Cancel</Button>
              <Button type="submit" loading={isReviewing}>Submit review</Button>
            </div>
          </form>
        )}
      </Modal>

      {/* ── Review the intern (mid / final) ── */}
      <Modal open={Boolean(internReview)} onClose={closeInternReview} title="Submit intern review">
        {internReview && (
          <form onSubmit={submitInternReviewForm} noValidate className="space-y-4">
            <Field label="Review type" htmlFor="review-type" required>
              <select
                id="review-type"
                className={inputClass()}
                value={internReview.review_type}
                onChange={(e) => setInternReview({ ...internReview, review_type: e.target.value })}
              >
                <option value="mid">Mid-internship review</option>
                <option value="final">Final review</option>
              </select>
            </Field>

            <Field label="Rating" required>
              <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Rating">
                {RATINGS.map(([n, label]) => {
                  const on = internReview.rating === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      title={label}
                      onClick={() => setInternReview({ ...internReview, rating: n })}
                      className={`rounded-lg border py-2 text-sm font-semibold tabular-nums transition-colors ${
                        on ? "border-[#2B7FFF] bg-[#EAF3FF] text-[#2B7FFF]" : "border-[#D3E3F5] text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 mt-1.5">
                {internReview.rating} · {RATINGS.find(([n]) => n === internReview.rating)?.[1]}
              </p>
            </Field>

            <Field label="Feedback" htmlFor="intern-feedback" required error={errors.feedback}>
              <textarea
                id="intern-feedback"
                rows={5}
                className={inputClass(errors.feedback)}
                value={internReview.feedback}
                onChange={(e) => setInternReview({ ...internReview, feedback: e.target.value })}
                placeholder="Detailed feedback…"
              />
            </Field>

            <div className="flex justify-end gap-2 pt-1">
              <Button variant="secondary" onClick={closeInternReview}>Cancel</Button>
              <Button type="submit" loading={isSubmittingReview}>Submit review</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}