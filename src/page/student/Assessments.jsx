// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Card from "../../components/student/shared/Card";
// import Badge from "../../components/student/shared/Badge";
// import Button from "../../components/student/shared/Button";
// import Icon from "../../components/student/shared/Icon";

// export default function StudentAssessments() {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState("all");

//   // Mock assessment data
//   const assessments = [
//     {
//       id: 1,
//       title: "Communication Assessment",
//       level: "Level 1",
//       category: "Communication",
//       description: "Evaluate your verbal and written communication skills",
//       duration: "30 minutes",
//       questions: 25,
//       status: "Completed",
//       score: 85,
//       maxScore: 100,
//       completedDate: "Feb 20, 2026",
//       scheduledDate: null,
//     },
//     {
//       id: 2,
//       title: "Screening Assessment - Technical",
//       level: "Level 2",
//       category: "Technical",
//       description: "Assess your technical knowledge and problem-solving skills",
//       duration: "45 minutes",
//       questions: 40,
//       status: "Completed",
//       score: 78,
//       maxScore: 100,
//       completedDate: "Mar 5, 2026",
//       scheduledDate: null,
//     },
//     {
//       id: 3,
//       title: "Screening Assessment - Non-Technical",
//       level: "Level 2",
//       category: "Aptitude",
//       description: "Evaluate your aptitude and logical reasoning abilities",
//       duration: "30 minutes",
//       questions: 30,
//       status: "Completed",
//       score: 82,
//       maxScore: 100,
//       completedDate: "Mar 8, 2026",
//       scheduledDate: null,
//     },
//     {
//       id: 4,
//       title: "AI Video Interview",
//       level: "Level 3",
//       category: "Interview",
//       description: "Record your responses to interview questions using AI analysis",
//       duration: "20 minutes",
//       questions: 5,
//       status: "Pending",
//       score: null,
//       maxScore: 100,
//       completedDate: null,
//       scheduledDate: "Apr 15, 2026",
//     },
//     {
//       id: 5,
//       title: "Coding Assessment",
//       level: "Level 2",
//       category: "Technical",
//       description: "Solve coding problems to demonstrate programming skills",
//       duration: "60 minutes",
//       questions: 3,
//       status: "Upcoming",
//       score: null,
//       maxScore: 100,
//       completedDate: null,
//       scheduledDate: "Apr 20, 2026",
//     },
//   ];

//   const filteredAssessments = assessments.filter((assessment) => {
//     if (activeTab === "all") return true;
//     if (activeTab === "completed") return assessment.status === "Completed";
//     if (activeTab === "pending") return assessment.status === "Pending";
//     if (activeTab === "upcoming") return assessment.status === "Upcoming";
//     return true;
//   });

//   const getLevelColor = (level) => {
//     switch (level) {
//       case "Level 1":
//         return "bg-emerald-100 text-emerald-700";
//       case "Level 2":
//         return "bg-blue-100 text-blue-700";
//       case "Level 3":
//         return "bg-purple-100 text-purple-700";
//       default:
//         return "bg-slate-100 text-slate-700";
//     }
//   };

//   const handleStartAssessment = (assessmentId) => {
//     // Navigate to the existing assessment engine
//     navigate(`/candidate/start_test`);
//   };

//   const handleViewResults = (assessmentId) => {
//     // Navigate to results page
//     navigate(`/student/results`);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-slate-900">Assessments</h1>
//         <p className="text-slate-500 mt-1">
//           Complete assessments to evaluate your skills and improve your employability
//         </p>
//       </div>

//       {/* Assessment Progress Summary */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <Card className="p-5">
//           <div className="flex items-center gap-4">
//             <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
//               <Icon name="check" className="w-6 h-6 text-emerald-600" />
//             </div>
//             <div>
//               <p className="text-2xl font-bold text-slate-900">
//                 {assessments.filter((a) => a.status === "Completed").length}
//               </p>
//               <p className="text-sm text-slate-500">Completed</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-4">
//             <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
//               <Icon name="clock" className="w-6 h-6 text-amber-600" />
//             </div>
//             <div>
//               <p className="text-2xl font-bold text-slate-900">
//                 {assessments.filter((a) => a.status === "Pending" || a.status === "Upcoming").length}
//               </p>
//               <p className="text-sm text-slate-500">Pending</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-4">
//             <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
//               <Icon name="assessment" className="w-6 h-6 text-indigo-600" />
//             </div>
//             <div>
//               <p className="text-2xl font-bold text-slate-900">{assessments.length}</p>
//               <p className="text-sm text-slate-500">Total</p>
//             </div>
//           </div>
//         </Card>
//       </div>

//       {/* Level 1 - Communication Assessment */}
//       <Card className="overflow-hidden">
//         <div className="px-5 py-4 border-b border-slate-100 bg-emerald-50">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
//               <Icon name="message" className="w-5 h-5 text-emerald-600" />
//             </div>
//             <div>
//               <h3 className="font-semibold text-slate-900">Level 1 - Communication Assessment</h3>
//               <p className="text-sm text-slate-500">Foundation level assessment</p>
//             </div>
//           </div>
//         </div>
//         <div className="p-5">
//           {assessments
//             .filter((a) => a.level === "Level 1")
//             .map((assessment) => (
//               <div
//                 key={assessment.id}
//                 className="flex items-start justify-between gap-4 p-4 bg-slate-50 rounded-lg"
//               >
//                 <div className="flex-1">
//                   <div className="flex items-center gap-2 mb-2">
//                     <h4 className="font-medium text-slate-900">{assessment.title}</h4>
//                     <Badge status={assessment.status} />
//                   </div>
//                   <p className="text-sm text-slate-600 mb-2">{assessment.description}</p>
//                   <div className="flex items-center gap-4 text-xs text-slate-500">
//                     <span className="flex items-center gap-1">
//                       <Icon name="clock" className="w-3 h-3" />
//                       {assessment.duration}
//                     </span>
//                     <span>{assessment.questions} questions</span>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   {assessment.status === "Completed" ? (
//                     <div>
//                       <p className="text-2xl font-bold text-emerald-600">{assessment.score}%</p>
//                       <p className="text-xs text-slate-500 mb-2">{assessment.completedDate}</p>
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleViewResults(assessment.id)}
//                       >
//                         View Results
//                       </Button>
//                     </div>
//                   ) : (
//                     <Button
//                       variant="primary"
//                       size="sm"
//                       onClick={() => handleStartAssessment(assessment.id)}
//                     >
//                       Start Assessment
//                     </Button>
//                   )}
//                 </div>
//               </div>
//             ))}
//         </div>
//       </Card>

//       {/* Level 2 - Screening Assessment */}
//       <Card className="overflow-hidden">
//         <div className="px-5 py-4 border-b border-slate-100 bg-blue-50">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
//               <Icon name="assessment" className="w-5 h-5 text-blue-600" />
//             </div>
//             <div>
//               <h3 className="font-semibold text-slate-900">Level 2 - Screening Assessment</h3>
//               <p className="text-sm text-slate-500">Technical and aptitude evaluation</p>
//             </div>
//           </div>
//         </div>
//         <div className="p-5 space-y-4">
//           {assessments
//             .filter((a) => a.level === "Level 2")
//             .map((assessment) => (
//               <div
//                 key={assessment.id}
//                 className="flex items-start justify-between gap-4 p-4 bg-slate-50 rounded-lg"
//               >
//                 <div className="flex-1">
//                   <div className="flex items-center gap-2 mb-2">
//                     <h4 className="font-medium text-slate-900">{assessment.title}</h4>
//                     <Badge status={assessment.status} />
//                     <span className={`px-2 py-0.5 rounded text-xs font-medium ${getLevelColor(assessment.level)}`}>
//                       {assessment.category}
//                     </span>
//                   </div>
//                   <p className="text-sm text-slate-600 mb-2">{assessment.description}</p>
//                   <div className="flex items-center gap-4 text-xs text-slate-500">
//                     <span className="flex items-center gap-1">
//                       <Icon name="clock" className="w-3 h-3" />
//                       {assessment.duration}
//                     </span>
//                     <span>{assessment.questions} questions</span>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   {assessment.status === "Completed" ? (
//                     <div>
//                       <p className="text-2xl font-bold text-emerald-600">{assessment.score}%</p>
//                       <p className="text-xs text-slate-500 mb-2">{assessment.completedDate}</p>
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleViewResults(assessment.id)}
//                       >
//                         View Results
//                       </Button>
//                     </div>
//                   ) : assessment.status === "Pending" ? (
//                     <Button
//                       variant="primary"
//                       size="sm"
//                       onClick={() => handleStartAssessment(assessment.id)}
//                     >
//                       Start Assessment
//                     </Button>
//                   ) : (
//                     <div>
//                       <p className="text-sm text-slate-600 mb-2">
//                         Scheduled: {assessment.scheduledDate}
//                       </p>
//                       <Badge status="Upcoming" />
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//         </div>
//       </Card>

//       {/* Level 3 - AI Video Interview */}
//       <Card className="overflow-hidden">
//         <div className="px-5 py-4 border-b border-slate-100 bg-purple-50">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
//               <Icon name="video" className="w-5 h-5 text-purple-600" />
//             </div>
//             <div>
//               <h3 className="font-semibold text-slate-900">Level 3 - AI Video Interview</h3>
//               <p className="text-sm text-slate-500">Advanced interview with AI analysis</p>
//             </div>
//           </div>
//         </div>
//         <div className="p-5">
//           {assessments
//             .filter((a) => a.level === "Level 3")
//             .map((assessment) => (
//               <div
//                 key={assessment.id}
//                 className="flex items-start justify-between gap-4 p-4 bg-slate-50 rounded-lg"
//               >
//                 <div className="flex-1">
//                   <div className="flex items-center gap-2 mb-2">
//                     <h4 className="font-medium text-slate-900">{assessment.title}</h4>
//                     <Badge status={assessment.status} />
//                   </div>
//                   <p className="text-sm text-slate-600 mb-2">{assessment.description}</p>
//                   <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
//                     <span className="flex items-center gap-1">
//                       <Icon name="clock" className="w-3 h-3" />
//                       {assessment.duration}
//                     </span>
//                     <span>{assessment.questions} questions</span>
//                   </div>
//                   {assessment.status === "Pending" && (
//                     <div className="flex items-center gap-2 text-xs text-amber-600 bg-amber-50 p-2 rounded">
//                       <Icon name="warning" className="w-4 h-4" />
//                       <span>Requires camera and microphone access</span>
//                     </div>
//                   )}
//                 </div>
//                 <div className="text-right">
//                   {assessment.status === "Completed" ? (
//                     <div>
//                       <p className="text-2xl font-bold text-emerald-600">{assessment.score}%</p>
//                       <p className="text-xs text-slate-500 mb-2">{assessment.completedDate}</p>
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleViewResults(assessment.id)}
//                       >
//                         View Results
//                       </Button>
//                     </div>
//                   ) : (
//                     <div>
//                       <p className="text-sm text-slate-600 mb-2">
//                         Scheduled: {assessment.scheduledDate}
//                       </p>
//                       <Button
//                         variant="primary"
//                         size="sm"
//                         onClick={() => handleStartAssessment(assessment.id)}
//                       >
//                         Start Interview
//                       </Button>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//         </div>
//       </Card>

//       {/* Assessment History */}
//       <Card className="overflow-hidden">
//         <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
//           <h3 className="font-semibold text-slate-900">Assessment History</h3>
//           <div className="flex gap-2">
//             {["all", "completed", "pending", "upcoming"].map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize ${
//                   activeTab === tab
//                     ? "bg-indigo-100 text-indigo-700"
//                     : "text-slate-600 hover:bg-slate-100"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>
//         </div>
//         <div className="divide-y divide-slate-50">
//           {filteredAssessments.length === 0 ? (
//             <div className="p-8 text-center text-slate-500">
//               No assessments found for this filter
//             </div>
//           ) : (
//             filteredAssessments.map((assessment) => (
//               <div
//                 key={assessment.id}
//                 className="px-5 py-4 hover:bg-slate-50 transition-colors"
//               >
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-4">
//                     <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getLevelColor(assessment.level)}`}>
//                       <Icon name="assessment" className="w-5 h-5" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-slate-900">{assessment.title}</p>
//                       <p className="text-sm text-slate-500">
//                         {assessment.category} · {assessment.duration}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     {assessment.score !== null && (
//                       <span
//                         className={`text-lg font-bold ${
//                           assessment.score >= 60 ? "text-emerald-600" : "text-red-500"
//                         }`}
//                       >
//                         {assessment.score}%
//                       </span>
//                     )}
//                     <Badge status={assessment.status} />
//                     {assessment.status === "Completed" && (
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         onClick={() => handleViewResults(assessment.id)}
//                       >
//                         View Results
//                       </Button>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </Card>
//     </div>
//   );
// }

//==================================

import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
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
import { fmtDate, fmtDateTime, fmtScore, getErrorMessage, humanize } from "../../components/student/shared/format";
import {
  useGetStudentAssessmentsQuery,
  useGetStudentDashboardQuery,
  useGetTestRequestHistoryQuery,
  useRequestTestLinkMutation,
  useGetAssignedTestsQuery,
  useStartAssignedTestMutation,
} from "../../redux/services/studentApi";

/* ───────────── Results ───────────── */

function Summary({ s }) {
  const items = [
    ["Invited", s?.invited ?? 0],
    ["Completed", s?.completed ?? 0],
    ["Best score", fmtScore(s?.best_score)],
    ["Latest", fmtScore(s?.latest_score)],
  ];
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-5">
      {items.map(([k, v]) => (
        <div key={k} className="rounded-xl bg-[#F4F8FD] px-4 py-3">
          <dt className="text-xs text-slate-500">{k}</dt>
          <dd className="text-xl font-bold text-[#0F2744] tabular-nums mt-0.5">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Attempt({ a }) {
  const sections = a.section_scores ? Object.entries(a.section_scores) : [];
  const finished = a.status === "completed" || a.status === "auto_submitted";
  const sub = [a.role, a.difficulty && humanize(a.difficulty), a.test_type && humanize(a.test_type)].filter(Boolean);
  return (
    <li className="px-5 py-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-medium text-[#0F2744]">{a.name}</p>
            <Badge status={a.source} />
          </div>
          {sub.length > 0 && <p className="text-sm text-slate-500 mt-0.5">{sub.join(" · ")}</p>}
        </div>
        <div className="flex items-center gap-3">
          {a.score != null && <span className="text-xl font-bold text-[#0F2744] tabular-nums">{fmtScore(a.score)}</span>}
          <Badge status={a.status} />
        </div>
      </div>

      {a.score != null && <div className="mt-3"><ProgressBar value={a.score} size="sm" label={`${a.name} score`} /></div>}

      {sections.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {sections.map(([k, v]) => (
            <li key={k} className="px-2.5 py-1 rounded-lg bg-[#F4F8FD] text-xs text-slate-600">
              {humanize(k)} <span className="font-semibold text-[#0F2744] tabular-nums">{v ?? "—"}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs text-slate-500 mt-3">
        Invited {fmtDate(a.invited_at)}
        {finished && a.completed_at ? ` · Completed ${fmtDateTime(a.completed_at)}` : ""}
      </p>
      {a.feedback && (
        <p className="mt-3 text-sm text-slate-700 bg-[#EAF3FF] rounded-lg px-3 py-2">
          <span className="font-medium text-[#0F2744]">Feedback: </span>{a.feedback}
        </p>
      )}
    </li>
  );
}

function Level({ level }) {
  if (!level) return null;
  const unavailable = level.available === false;
  return (
    <Card>
      <CardHeader title={level.title} className="pb-0" />
      {unavailable ? (
        <p className="p-5 text-sm text-slate-500">This assessment isn't available yet. You'll be told when it opens.</p>
      ) : (
        <>
          <Summary s={level.summary} />
          {level.attempts?.length ? (
            <ul className="divide-y divide-[#EEF3F9] border-t border-[#EEF3F9]">
              {level.attempts.map((a) => <Attempt key={a.attempt_id} a={a} />)}
            </ul>
          ) : (
            <p className="px-5 pb-5 text-sm text-slate-500">No attempts yet.</p>
          )}
        </>
      )}
    </Card>
  );
}

function Results({ onRequest }) {
  const q = useGetStudentAssessmentsQuery();
  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;
  const { level_1, level_2, level_3 } = q.data ?? {};
  const none = !level_1?.attempts?.length && !level_2?.attempts?.length;
  return (
    <div className="space-y-6">
      {none && (
        <EmptyState
          icon="assessment"
          title="No assessments yet"
          description="Your campus can invite you to a test, or you can request a communication test yourself."
          action={<Button onClick={onRequest}>Request a test</Button>}
        />
      )}
      <Level level={level_1} />
      <Level level={level_2} />
      <Level level={level_3} />
    </div>
  );
}

/* ───────────── Request a test ───────────── */

const EMPTY = { role: "", category: "", difficulty: "", experience: "" };

function RequestForm({ pending, credits, onDone }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [request, { isLoading }] = useRequestTestLinkMutation();
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    Object.keys(EMPTY).forEach((k) => {
      if (!form[k].trim()) errs[k] = "Required";
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;

    try {
      const res = await request(Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]))).unwrap();
      toast.success(res?.message || "Request submitted");
      setForm(EMPTY);
      onDone();
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't submit your request."));
    }
  };

  const blocked = Boolean(pending);
  return (
    <Card className="max-w-2xl">
      <CardHeader
        title="Request a test link"
        description="An admin reviews your request and sends you a link. Each request uses one credit."
      />
      <form onSubmit={submit} noValidate className="p-5 space-y-4">
        {blocked && (
          <div className="flex gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
            <Icon name="clock" className="w-5 h-5 shrink-0 mt-0.5" />
            <p>
              You already have a pending request for <strong>{pending.role}</strong>. You can request another once it's processed.
            </p>
          </div>
        )}
        {!blocked && credits === 0 && (
          <div className="flex gap-3 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">
            <Icon name="credits" className="w-5 h-5 shrink-0 mt-0.5" />
            <p>You have no credits left, so a request will be rejected.</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Role" htmlFor="role" required error={errors.role}>
            <input id="role" className={inputClass(errors.role)} value={form.role} onChange={set("role")} placeholder="Backend Developer" disabled={blocked} />
          </Field>
          <Field label="Category" htmlFor="category" required error={errors.category}>
            <input id="category" list="category-options" className={inputClass(errors.category)} value={form.category} onChange={set("category")} placeholder="Technical" disabled={blocked} />
            <datalist id="category-options">
              {["Technical", "Communication", "Aptitude", "Domain"].map((c) => <option key={c} value={c} />)}
            </datalist>
          </Field>
          <Field label="Difficulty" htmlFor="difficulty" required error={errors.difficulty}>
            <select id="difficulty" className={inputClass(errors.difficulty)} value={form.difficulty} onChange={set("difficulty")} disabled={blocked}>
              <option value="">Select</option>
              {["Easy", "Medium", "Hard"].map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Experience" htmlFor="experience" required error={errors.experience}>
            <input id="experience" list="experience-options" className={inputClass(errors.experience)} value={form.experience} onChange={set("experience")} placeholder="0-1 years" disabled={blocked} />
            <datalist id="experience-options">
              {["0-1 years", "1-2 years", "2-3 years", "3+ years"].map((c) => <option key={c} value={c} />)}
            </datalist>
          </Field>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <p className="text-sm text-slate-500">
            Credits available: <span className="font-semibold text-[#0F2744] tabular-nums">{credits ?? "—"}</span>
          </p>
          <Button type="submit" loading={isLoading} disabled={blocked}>
            <Icon name="send" className="w-4 h-4" /> Send request
          </Button>
        </div>
      </form>
    </Card>
  );
}

/* ───────────── Request history ───────────── */

function History({ q, onRequest }) {
  if (q.isLoading) return <PageLoader rows={1} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;
  const list = q.data?.history ?? [];
  if (!list.length) {
    return (
      <EmptyState
        icon="send"
        title="No requests yet"
        description="When you request a test link, you can follow its status here."
        action={<Button onClick={onRequest}>Request a test</Button>}
      />
    );
  }
  return (
    <ul className="space-y-3">
      {list.map((r) => (
        <Card as="li" key={r.id} className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-[#0F2744]">{r.role}</p>
              <p className="text-sm text-slate-500 mt-0.5">
                {[r.category, r.difficulty, r.experience].filter(Boolean).join(" · ")}
              </p>
            </div>
            <Badge status={r.status} />
          </div>
          <p className="text-xs text-slate-500 mt-3">
            Requested {fmtDateTime(r.requested_at)}
            {r.processed_at ? ` · Processed ${fmtDateTime(r.processed_at)}` : ""}
          </p>
          {r.admin_notes && (
            <p className="mt-3 text-sm text-slate-700 bg-[#F4F8FD] rounded-lg px-3 py-2">
              <span className="font-medium text-[#0F2744]">Note from admin: </span>{r.admin_notes}
            </p>
          )}
          {r.test_link && (
            <a
              href={r.test_link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white bg-[#2B7FFF] hover:bg-[#1F6FEA] rounded-lg px-4 py-2 transition-colors"
            >
              Start test <Icon name="arrowRight" className="w-4 h-4" />
            </a>
          )}
        </Card>
      ))}
    </ul>
  );
}

/* ───────────── Campus Assigned Tests ───────────── */

function AssignedTestsCard() {
  const q = useGetAssignedTestsQuery();
  const navigate = useNavigate();
  const [startTest] = useStartAssignedTestMutation();

  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;
  
  const { pending = [], history = [] } = q.data ?? {};
  const hasTests = pending.length > 0 || history.length > 0;

  const getTestStateLabel = (state) => {
    const stateMap = {
      available: "Available",
      in_progress: "In Progress",
      submitted: "Submitted",
      completed: "Completed",
      expired: "Expired",
      inactive: "Inactive",
    };
    return stateMap[state] || state;
  };

  const handleStartTest = async (flow, sessionId) => {
    try {
      await startTest({ flow, sessionId }).unwrap();
      // Navigate to the candidate test interface
      navigate("/candidate/start_test");
    } catch (err) {
      toast.error(err?.data?.detail || "Failed to start test");
    }
  };

  return (
    <Card>
      <CardHeader
        title="Campus Assigned Tests"
        description="Tests assigned by your campus. Complete them to improve your profile."
      />
      {!hasTests ? (
        <p className="px-5 pb-5 text-sm text-slate-500">No tests assigned by your campus yet.</p>
      ) : (
        <div className="p-5 space-y-6">
          {/* Pending Tests */}
          {pending.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">Pending Tests</h3>
              <ul className="space-y-3">
                {pending.map((test) => (
                  <li key={test.session_id} className="px-4 py-3 bg-[#F4F8FD] rounded-lg">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-medium text-[#0F2744]">{test.name}</p>
                        <p className="text-sm text-slate-500 mt-0.5">
                          Assigned by {test.assigned_by}
                        </p>
                        {test.valid_until && (
                          <p className="text-xs text-slate-400 mt-1">
                            Valid until: {fmtDate(test.valid_until)}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge status={getTestStateLabel(test.state)} />
                        {test.can_start && (
                          <Button size="sm" onClick={() => handleStartTest(test.flow, test.session_id)}>
                            Start
                          </Button>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Test History */}
          {history.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">Test History</h3>
              <ul className="space-y-3">
                {history.map((test) => (
                  <li key={test.attempt_id} className="px-4 py-3 bg-[#F4F8FD] rounded-lg">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-medium text-[#0F2744]">{test.name}</p>
                        <p className="text-sm text-slate-500 mt-0.5">
                          Assigned by {test.assigned_by}
                        </p>
                        {test.completed_at && (
                          <p className="text-xs text-slate-400 mt-1">
                            Completed: {fmtDateTime(test.completed_at)}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {test.score != null && (
                          <span className="text-lg font-bold text-[#0F2744] tabular-nums">{fmtScore(test.score)}</span>
                        )}
                        <Badge status={getTestStateLabel(test.state)} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

/* ───────────── Page ───────────── */

export default function StudentAssessments() {
  const [params, setParams] = useSearchParams();
  const history = useGetTestRequestHistoryQuery();
  const dashboard = useGetStudentDashboardQuery();

  const ids = ["results", "assigned", "request", "requests"];
  const tab = ids.includes(params.get("tab")) ? params.get("tab") : "results";
  const setTab = (id) => setParams(id === "results" ? {} : { tab: id }, { replace: true });

  const pending = (history.data?.history ?? []).find((r) => r.status === "pending");
  const credits = dashboard.data?.data?.credits?.remaining;

  return (
    <div>
      <PageHeader
        title="Assessments"
        description="Your results across all levels, campus-assigned tests, and the tests you've requested."
        actions={tab !== "request" && <Button onClick={() => setTab("request")}><Icon name="plus" className="w-4 h-4" /> Request a test</Button>}
      />
      <Tabs
        className="mb-6"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "results", label: "Results" },
          { id: "assigned", label: "Campus Tests" },
          { id: "request", label: "Request a test" },
          { id: "requests", label: "Request history", count: pending ? 1 : 0 },
        ]}
      />
      {tab === "results" && <Results onRequest={() => setTab("request")} />}
      {tab === "assigned" && <AssignedTestsCard />}
      {tab === "request" && <RequestForm pending={pending} credits={credits} onDone={() => setTab("requests")} />}
      {tab === "requests" && <History q={history} onRequest={() => setTab("request")} />}
    </div>
  );
}
