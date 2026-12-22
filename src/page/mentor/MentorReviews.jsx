// src/pages/mentor/MentorReviews.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import {
  useMentorInternsQuery,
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

const NEW_INTERN_REVIEW = {
  internship_id: "",
  review_type: "mid",
  rating: 5,
  feedback: "",
};

export default function MentorReviews() {
  const [internReview, setInternReview] = useState(null);
  const [errors, setErrors] = useState({});

  const interns = useMentorInternsQuery();
  const [submitInternReview, { isLoading: isSubmitting }] =
    useSubmitInternReviewMutation();

  const list = interns.data?.interns ?? [];

  const submitReview = async (e) => {
    e.preventDefault();
    if (!internReview.feedback.trim())
      return setErrors({ feedback: "Feedback is required" });
    setErrors({});
    try {
      await submitInternReview({
        ...internReview,
        feedback: internReview.feedback.trim(),
      }).unwrap();
      toast.success("Intern review submitted");
      setInternReview(null);
      interns.refetch();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to submit review"));
    }
  };

  const closeReview = () => {
    setInternReview(null);
    setErrors({});
  };

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Reviews"
          description="Submit mid-internship and final reviews for your active interns."
          actions={
            <Button
              variant="secondary"
              onClick={interns.refetch}
              loading={interns.isFetching && !interns.isLoading}
            >
              <Icon name="refresh" className="w-4 h-4" /> Refresh
            </Button>
          }
        />

        {interns.isLoading ? (
          <PageLoader rows={1} />
        ) : interns.isError ? (
          <ErrorState
            error={interns.error}
            onRetry={interns.refetch}
            title="Couldn't load your interns"
          />
        ) : list.length === 0 ? (
          <EmptyState
            icon="user"
            title="No interns assigned"
            description="You haven't been assigned any interns yet."
          />
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {list.map((intern) => {
              const active = intern.status === "active";
              return (
                <Card as="li" hover key={intern.id} className="p-5 flex flex-col">
                  <div className="flex items-start gap-3">
                    <span className="w-11 h-11 rounded-full bg-[#2B7FFF] text-white font-bold flex items-center justify-center shrink-0">
                      {initials(intern.student_name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-semibold text-[#0F2744] truncate">
                        {intern.student_name}
                      </h2>
                      <p className="text-xs text-slate-500 truncate">
                        {intern.student_email}
                      </p>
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
                      <dd>
                        {intern.start_date
                          ? `Started ${fmtDate(intern.start_date)}`
                          : "Start date not set"}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-auto pt-4">
                    <Button
                      size="sm"
                      disabled={!active}
                      onClick={() =>
                        setInternReview({
                          ...NEW_INTERN_REVIEW,
                          internship_id: intern.id,
                        })
                      }
                    >
                      <Icon name="star" className="w-4 h-4" /> Submit review
                    </Button>
                  </div>
                </Card>
              );
            })}
          </ul>
        )}
      </div>

      {/* ── Review modal ── */}
      <Modal open={Boolean(internReview)} onClose={closeReview} title="Submit intern review">
        {internReview && (
          <form onSubmit={submitReview} noValidate className="space-y-4">
            <Field label="Review type" htmlFor="review-type" required>
              <select
                id="review-type"
                className={inputClass()}
                value={internReview.review_type}
                onChange={(e) =>
                  setInternReview({ ...internReview, review_type: e.target.value })
                }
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
                      onClick={() =>
                        setInternReview({ ...internReview, rating: n })
                      }
                      className={`rounded-lg border py-2 text-sm font-semibold tabular-nums transition-colors ${
                        on
                          ? "border-[#2B7FFF] bg-[#EAF3FF] text-[#2B7FFF]"
                          : "border-[#D3E3F5] text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 mt-1.5">
                {internReview.rating} ·{" "}
                {RATINGS.find(([n]) => n === internReview.rating)?.[1]}
              </p>
            </Field>

            <Field
              label="Feedback"
              htmlFor="intern-feedback"
              required
              error={errors.feedback}
            >
              <textarea
                id="intern-feedback"
                rows={5}
                className={inputClass(errors.feedback)}
                value={internReview.feedback}
                onChange={(e) =>
                  setInternReview({ ...internReview, feedback: e.target.value })
                }
                placeholder="Detailed feedback…"
              />
            </Field>

            <div className="flex justify-end gap-2 pt-1">
              <Button variant="secondary" onClick={closeReview}>
                Cancel
              </Button>
              <Button type="submit" loading={isSubmitting}>
                Submit review
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}