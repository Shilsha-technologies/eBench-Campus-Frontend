// import { useState } from "react";
// import Card from "../../components/student/shared/Card";
// import Badge from "../../components/student/shared/Badge";
// import Button from "../../components/student/shared/Button";
// import Icon from "../../components/student/shared/Icon";
// import toast from "react-hot-toast";

// export default function StudentWorkLogs() {
//   const [showForm, setShowForm] = useState(false);
//   const [filter, setFilter] = useState("all");

//   const [formData, setFormData] = useState({
//     date: new Date().toISOString().split("T")[0],
//     workCompleted: "",
//     hoursWorked: "",
//     challenges: "",
//     learningOutcomes: "",
//     attachments: null,
//   });

//   const workLogs = [
//     {
//       id: 1,
//       date: "2026-04-17",
//       workCompleted: "Implemented user authentication module with JWT tokens",
//       hoursWorked: 8,
//       challenges: "Facing issues with token refresh mechanism",
//       learningOutcomes: "Learned about JWT best practices and security considerations",
//       status: "Approved",
//       mentorComment: "Good work. Address the token refresh issue in next log.",
//       submittedDate: "2026-04-17",
//     },
//     {
//       id: 2,
//       date: "2026-04-16",
//       workCompleted: "Fixed responsive design issues on dashboard",
//       hoursWorked: 6,
//       challenges: "CSS grid compatibility issues on older browsers",
//       learningOutcomes: "Learned CSS Grid fallback strategies",
//       status: "Approved",
//       mentorComment: "Responsive design looks great now!",
//       submittedDate: "2026-04-16",
//     },
//     {
//       id: 3,
//       date: "2026-04-15",
//       workCompleted: "Integrated backend APIs for user data",
//       hoursWorked: 7,
//       challenges: "API rate limiting causing delays",
//       learningOutcomes: "Understood API optimization techniques",
//       status: "Pending",
//       mentorComment: null,
//       submittedDate: "2026-04-15",
//     },
//     {
//       id: 4,
//       date: "2026-04-14",
//       workCompleted: "Created reusable UI components library",
//       hoursWorked: 8,
//       challenges: "Managing component state across the app",
//       learningOutcomes: "Learned React Context API for state management",
//       status: "Approved",
//       mentorComment: "Components are well structured. Keep it up!",
//       submittedDate: "2026-04-14",
//     },
//   ];

//   const filteredLogs = workLogs.filter((log) => {
//     if (filter === "all") return true;
//     return log.status.toLowerCase() === filter;
//   });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Validate form
//     if (!formData.workCompleted || !formData.hoursWorked) {
//       toast.error("Please fill in required fields");
//       return;
//     }
//     toast.success("Work log submitted successfully");
//     setShowForm(false);
//     setFormData({
//       date: new Date().toISOString().split("T")[0],
//       workCompleted: "",
//       hoursWorked: "",
//       challenges: "",
//       learningOutcomes: "",
//       attachments: null,
//     });
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Approved":
//         return "bg-emerald-100 text-emerald-700";
//       case "Pending":
//         return "bg-amber-100 text-amber-700";
//       case "Rejected":
//         return "bg-red-100 text-red-700";
//       default:
//         return "bg-slate-100 text-slate-700";
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-900">Work Logs</h1>
//           <p className="text-slate-500 mt-1">
//             Submit daily work logs and track your internship progress
//           </p>
//         </div>
//         <Button variant="primary" onClick={() => setShowForm(true)}>
//           <Icon name="plus" className="w-4 h-4" />
//           New Work Log
//         </Button>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
//               <Icon name="worklog" className="w-5 h-5 text-indigo-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">{workLogs.length}</p>
//               <p className="text-xs text-slate-500">Total Logs</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
//               <Icon name="check" className="w-5 h-5 text-emerald-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">
//                 {workLogs.filter((l) => l.status === "Approved").length}
//               </p>
//               <p className="text-xs text-slate-500">Approved</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
//               <Icon name="clock" className="w-5 h-5 text-amber-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">
//                 {workLogs.filter((l) => l.status === "Pending").length}
//               </p>
//               <p className="text-xs text-slate-500">Pending</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
//               <Icon name="clock" className="w-5 h-5 text-blue-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">
//                 {workLogs.reduce((acc, log) => acc + log.hoursWorked, 0)}h
//               </p>
//               <p className="text-xs text-slate-500">Total Hours</p>
//             </div>
//           </div>
//         </Card>
//       </div>

//       {/* New Work Log Form Modal */}
//       {showForm && (
//         <Card className="p-6 border-2 border-indigo-200">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="font-semibold text-slate-900">Submit New Work Log</h3>
//             <Button variant="ghost" size="sm" onClick={() => setShowForm(false)}>
//               <Icon name="close" className="w-4 h-4" />
//             </Button>
//           </div>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Date *
//                 </label>
//                 <input
//                   type="date"
//                   name="date"
//                   value={formData.date}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Hours Worked *
//                 </label>
//                 <input
//                   type="number"
//                   name="hoursWorked"
//                   value={formData.hoursWorked}
//                   onChange={handleInputChange}
//                   required
//                   min="1"
//                   max="12"
//                   placeholder="e.g., 8"
//                   className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Work Completed *
//               </label>
//               <textarea
//                 name="workCompleted"
//                 value={formData.workCompleted}
//                 onChange={handleInputChange}
//                 required
//                 rows={3}
//                 placeholder="Describe the work you completed today..."
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 resize-none"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Challenges Faced
//               </label>
//               <textarea
//                 name="challenges"
//                 value={formData.challenges}
//                 onChange={handleInputChange}
//                 rows={2}
//                 placeholder="Any challenges or blockers you encountered..."
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 resize-none"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Learning Outcomes
//               </label>
//               <textarea
//                 name="learningOutcomes"
//                 value={formData.learningOutcomes}
//                 onChange={handleInputChange}
//                 rows={2}
//                 placeholder="What did you learn today..."
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 resize-none"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Attachments (optional)
//               </label>
//               <input
//                 type="file"
//                 name="attachments"
//                 onChange={(e) => setFormData((prev) => ({ ...prev, attachments: e.target.files[0] }))}
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//               />
//             </div>
//             <div className="flex gap-3 justify-end">
//               <Button variant="secondary" onClick={() => setShowForm(false)}>
//                 Cancel
//               </Button>
//               <Button variant="primary" type="submit">
//                 Submit Log
//               </Button>
//             </div>
//           </form>
//         </Card>
//       )}

//       {/* Filter */}
//       <div className="flex gap-2">
//         {["all", "approved", "pending"].map((status) => (
//           <button
//             key={status}
//             onClick={() => setFilter(status)}
//             className={`px-4 py-2 rounded-lg text-sm font-medium ${
//               filter === status
//                 ? "bg-indigo-600 text-white"
//                 : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//             }`}
//           >
//             {status.charAt(0).toUpperCase() + status.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Work Logs List */}
//       <div className="space-y-4">
//         {filteredLogs.map((log) => (
//           <Card key={log.id} className="p-5 hover:shadow-md transition-shadow">
//             <div className="flex items-start justify-between gap-4 mb-3">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
//                   <Icon name="worklog" className="w-5 h-5 text-indigo-600" />
//                 </div>
//                 <div>
//                   <p className="font-medium text-slate-900">{log.date}</p>
//                   <p className="text-sm text-slate-500">{log.hoursWorked} hours worked</p>
//                 </div>
//               </div>
//               <Badge status={log.status} />
//             </div>

//             <div className="mb-3">
//               <p className="text-sm font-medium text-slate-700 mb-1">Work Completed</p>
//               <p className="text-sm text-slate-600">{log.workCompleted}</p>
//             </div>

//             {log.challenges && (
//               <div className="mb-3">
//                 <p className="text-sm font-medium text-slate-700 mb-1">Challenges</p>
//                 <p className="text-sm text-slate-600">{log.challenges}</p>
//               </div>
//             )}

//             {log.learningOutcomes && (
//               <div className="mb-3">
//                 <p className="text-sm font-medium text-slate-700 mb-1">Learning Outcomes</p>
//                 <p className="text-sm text-slate-600">{log.learningOutcomes}</p>
//               </div>
//             )}

//             {log.mentorComment && (
//               <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
//                 <p className="text-sm font-medium text-emerald-900 mb-1">Mentor Comment</p>
//                 <p className="text-sm text-emerald-700">{log.mentorComment}</p>
//               </div>
//             )}
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }


//================================================================


import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { Field, inputClass } from "../../components/student/shared/Field";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtDate, fmtDateTime, getErrorMessage, todayISO } from "../../components/student/shared/format";
import { useGetStudentInternshipsQuery, useSubmitInternshipWorkLogMutation } from "../../redux/services/studentApi";

const LOGGABLE = ["onboarded", "active"];
const MIN = 3;
const MAX = 4000;

export default function StudentWorkLogs() {
  const [params] = useSearchParams();
  const q = useGetStudentInternshipsQuery();
  const [submit, { isLoading: saving }] = useSubmitInternshipWorkLogMutation();

  const [form, setForm] = useState({ internship_id: params.get("internship") || "", content: "", period_type: "daily", hours: "", log_date: todayISO() });
  const [errors, setErrors] = useState({});
  const [filter, setFilter] = useState("all");

  const internships = q.data?.internships ?? [];
  const loggable = internships.filter((i) => LOGGABLE.includes(i.status));

  // Default the select to the only/first internship that accepts logs.
  const selectedId = form.internship_id || loggable[0]?.id || "";

  const logs = useMemo(
    () =>
      internships
        .flatMap((i) => (i.work_logs ?? []).map((l) => ({ ...l, company: i.company_name, role: i.role_title })))
        .filter((l) => filter === "all" || l.internship_id === filter)
        .sort((a, b) => String(b.log_date).localeCompare(String(a.log_date)) || String(b.created_at).localeCompare(String(a.created_at))),
    [internships, filter]
  );

  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const content = form.content.trim();
    if (!selectedId) errs.internship_id = "Choose an internship";
    if (content.length < MIN) errs.content = `Write at least ${MIN} characters`;
    if (content.length > MAX) errs.content = `Keep it under ${MAX} characters`;
    if (form.hours !== "") {
      const h = Number(form.hours);
      if (Number.isNaN(h) || h < 0 || h > 999) errs.hours = "Hours must be between 0 and 999";
    }
    if (form.log_date && form.log_date > todayISO()) errs.log_date = "Date can't be in the future";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const payload = { internship_id: selectedId, content, period_type: form.period_type };
    if (form.hours !== "") payload.hours = Number(form.hours);
    if (form.log_date) payload.log_date = form.log_date;

    try {
      await submit(payload).unwrap();
      toast.success("Work log submitted");
      setForm((f) => ({ ...f, content: "", hours: "" }));
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't submit your work log."));
    }
  };

  if (internships.length === 0) {
    return (
      <div>
        <PageHeader title="Work logs" />
        <EmptyState icon="worklog" title="No internship yet" description="Once you're matched to an internship, you can log your daily or weekly work here for your mentor to review." />
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Work logs" description="Record what you worked on. Your mentor reviews each entry." />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2 h-fit">
          <CardHeader title="New log" />
          {loggable.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">
              None of your internships are open for logging. Work logs can be added once an internship is onboarded or active.
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-5 space-y-4">
              {loggable.length > 1 && (
                <Field label="Internship" htmlFor="internship_id" required error={errors.internship_id}>
                  <select id="internship_id" className={inputClass(errors.internship_id)} value={selectedId} onChange={set("internship_id")}>
                    {loggable.map((i) => (
                      <option key={i.id} value={i.id}>{i.company_name} · {i.role_title}</option>
                    ))}
                  </select>
                </Field>
              )}
              {loggable.length === 1 && (
                <p className="text-sm text-slate-600">
                  <Icon name="building" className="w-4 h-4 inline mr-1.5 -mt-0.5 text-slate-400" />
                  {loggable[0].company_name} · {loggable[0].role_title}
                </p>
              )}

              <div className="grid grid-cols-2 gap-4">
                <Field label="Type" htmlFor="period_type">
                  <select id="period_type" className={inputClass()} value={form.period_type} onChange={set("period_type")}>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </Field>
                <Field label="Date" htmlFor="log_date" error={errors.log_date}>
                  <input id="log_date" type="date" max={todayISO()} className={inputClass(errors.log_date)} value={form.log_date} onChange={set("log_date")} />
                </Field>
              </div>

              <Field label="What did you work on?" htmlFor="content" required error={errors.content}>
                <textarea
                  id="content"
                  rows={6}
                  className={inputClass(errors.content)}
                  value={form.content}
                  onChange={set("content")}
                  placeholder="Built the login API tests and fixed two failing cases."
                />
                <p className={`text-xs mt-1 text-right tabular-nums ${form.content.length > MAX ? "text-rose-600" : "text-slate-400"}`}>
                  {form.content.length}/{MAX}
                </p>
              </Field>

              <Field label="Hours worked" htmlFor="hours" hint="Optional" error={errors.hours}>
                <input id="hours" type="number" min="0" max="999" step="0.5" className={inputClass(errors.hours)} value={form.hours} onChange={set("hours")} placeholder="6.5" />
              </Field>

              <Button type="submit" loading={saving} className="w-full">
                <Icon name="send" className="w-4 h-4" /> Submit log
              </Button>
            </form>
          )}
        </Card>

        <div className="lg:col-span-3">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h2 className="font-semibold text-[#0F2744]">History</h2>
            {internships.length > 1 && (
              <select aria-label="Filter by internship" className={`${inputClass()} max-w-[14rem]`} value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="all">All internships</option>
                {internships.map((i) => <option key={i.id} value={i.id}>{i.company_name}</option>)}
              </select>
            )}
          </div>

          {logs.length === 0 ? (
            <EmptyState icon="worklog" title="No logs yet" description="Your submitted logs will appear here with your mentor's feedback." />
          ) : (
            <ul className="space-y-3">
              {logs.map((l) => (
                <Card as="li" key={l.id} className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[#0F2744]">
                      {fmtDate(l.log_date)}
                      <span className="text-slate-500 font-normal"> · {l.period_type}{l.hours != null ? ` · ${l.hours} h` : ""}</span>
                    </p>
                    <Badge status={l.reviewed_at ? "reviewed" : "awaiting_review"} />
                  </div>
                  {internships.length > 1 && <p className="text-xs text-slate-500 mt-0.5">{l.company} · {l.role}</p>}
                  <p className="text-sm text-slate-700 mt-2 whitespace-pre-wrap">{l.content}</p>
                  {l.mentor_feedback && (
                    <div className="mt-3 text-sm bg-[#EAF3FF] rounded-lg px-3 py-2 text-slate-700">
                      <span className="font-medium text-[#0F2744]">Mentor feedback: </span>{l.mentor_feedback}
                      {l.reviewed_at && <span className="block text-xs text-slate-500 mt-1">Reviewed {fmtDateTime(l.reviewed_at)}</span>}
                    </div>
                  )}
                </Card>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
