// import { useState } from "react";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   PieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import Card from "../../components/student/shared/Card";
// import Badge from "../../components/student/shared/Badge";
// import Button from "../../components/student/shared/Button";
// import ProgressBar from "../../components/student/shared/ProgressBar";
// import Icon from "../../components/student/shared/Icon";

// export default function StudentProgress() {
//   const [activeTab, setActiveTab] = useState("overview");

//   // Mock data for charts
//   const assessmentPerformance = [
//     { name: "Communication", score: 85, max: 100 },
//     { name: "Technical", score: 78, max: 100 },
//     { name: "Aptitude", score: 82, max: 100 },
//     { name: "Video Interview", score: 0, max: 100 },
//   ];

//   const trainingProgress = [
//     { name: "Week 1", completed: 2, assigned: 3 },
//     { name: "Week 2", completed: 3, assigned: 3 },
//     { name: "Week 3", completed: 2, assigned: 3 },
//     { name: "Week 4", completed: 3, assigned: 3 },
//     { name: "Week 5", completed: 1, assigned: 3 },
//     { name: "Week 6", completed: 0, assigned: 3 },
//   ];

//   const skillsData = [
//     { name: "React", value: 85 },
//     { name: "Node.js", value: 70 },
//     { name: "Python", value: 75 },
//     { name: "Communication", value: 90 },
//     { name: "Problem Solving", value: 80 },
//   ];

//   const internshipProgress = [
//     { name: "Month 1", progress: 20 },
//     { name: "Month 2", progress: 35 },
//     { name: "Month 3", progress: 50 },
//     { name: "Month 4", progress: 65 },
//     { name: "Month 5", progress: 80 },
//     { name: "Month 6", progress: 100 },
//   ];

//   const activityTimeline = [
//     { date: "Jan 15", activity: "Profile Created", type: "profile" },
//     { date: "Feb 20", activity: "Communication Assessment Completed", type: "assessment" },
//     { date: "Mar 1", activity: "Training Assigned", type: "training" },
//     { date: "Mar 15", activity: "Certificate Earned", type: "certificate" },
//     { date: "Apr 1", activity: "Internship Started", type: "internship" },
//     { date: "Apr 17", activity: "Work Log Submitted", type: "worklog" },
//   ];

//   const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f97316"];

//   const getActivityColor = (type) => {
//     switch (type) {
//       case "profile":
//         return "bg-blue-100 text-blue-600";
//       case "assessment":
//         return "bg-indigo-100 text-indigo-600";
//       case "training":
//         return "bg-emerald-100 text-emerald-600";
//       case "certificate":
//         return "bg-amber-100 text-amber-600";
//       case "internship":
//         return "bg-purple-100 text-purple-600";
//       case "worklog":
//         return "bg-slate-100 text-slate-600";
//       default:
//         return "bg-slate-100 text-slate-600";
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-slate-900">My Progress</h1>
//         <p className="text-slate-500 mt-1">
//           Track your overall employability progress and performance analytics
//         </p>
//       </div>

//       {/* Overall Progress Summary */}
//       <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
//               <Icon name="progress" className="w-5 h-5 text-indigo-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">65%</p>
//               <p className="text-xs text-slate-500">Overall Progress</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
//               <Icon name="assessment" className="w-5 h-5 text-emerald-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">82%</p>
//               <p className="text-xs text-slate-500">Avg Assessment Score</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
//               <Icon name="training" className="w-5 h-5 text-blue-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">45%</p>
//               <p className="text-xs text-slate-500">Training Completion</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
//               <Icon name="internship" className="w-5 h-5 text-amber-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">35%</p>
//               <p className="text-xs text-slate-500">Internship Progress</p>
//             </div>
//           </div>
//         </Card>
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-2 border-b border-slate-200">
//         {["overview", "assessments", "training", "skills", "timeline"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
//               activeTab === tab
//                 ? "border-indigo-600 text-indigo-600"
//                 : "border-transparent text-slate-500 hover:text-slate-700"
//             }`}
//           >
//             {tab.charAt(0).toUpperCase() + tab.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Tab Content */}
//       {activeTab === "overview" && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Assessment Performance</h3>
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={assessmentPerformance}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Bar dataKey="score" fill="#6366f1" name="Score" />
//               </BarChart>
//             </ResponsiveContainer>
//           </Card>

//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Internship Progress</h3>
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={internshipProgress}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Line
//                   type="monotone"
//                   dataKey="progress"
//                   stroke="#6366f1"
//                   strokeWidth={2}
//                   name="Progress %"
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </Card>
//         </div>
//       )}

//       {activeTab === "assessments" && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Assessment Scores by Category</h3>
//             <ResponsiveContainer width="100%" height={300}>
//               <BarChart data={assessmentPerformance}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Bar dataKey="score" fill="#6366f1" name="Score" />
//                 <Bar dataKey="max" fill="#e2e8f0" name="Max Score" />
//               </BarChart>
//             </ResponsiveContainer>
//           </Card>

//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Assessment Completion</h3>
//             <div className="space-y-4">
//               {[
//                 { name: "Communication Assessment", completed: true, score: 85 },
//                 { name: "Technical Assessment", completed: true, score: 78 },
//                 { name: "Aptitude Assessment", completed: true, score: 82 },
//                 { name: "AI Video Interview", completed: false, score: null },
//               ].map((item, index) => (
//                 <div key={index}>
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm font-medium text-slate-900">{item.name}</span>
//                     {item.completed ? (
//                       <span className="text-sm font-bold text-emerald-600">{item.score}%</span>
//                     ) : (
//                       <Badge status="Pending" />
//                     )}
//                   </div>
//                   <ProgressBar
//                     value={item.completed ? item.score : 0}
//                     color={item.completed ? "emerald" : "slate"}
//                     size="sm"
//                   />
//                 </div>
//               ))}
//             </div>
//           </Card>
//         </div>
//       )}

//       {activeTab === "training" && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Weekly Training Progress</h3>
//             <ResponsiveContainer width="100%" height={300}>
//               <BarChart data={trainingProgress}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Bar dataKey="completed" fill="#6366f1" name="Completed" />
//                 <Bar dataKey="assigned" fill="#e2e8f0" name="Assigned" />
//               </BarChart>
//             </ResponsiveContainer>
//           </Card>

//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Training Courses Status</h3>
//             <div className="space-y-4">
//               {[
//                 { name: "Effective Communication", progress: 100, status: "Completed" },
//                 { name: "React.js Fundamentals", progress: 65, status: "InProgress" },
//                 { name: "Data Structures", progress: 40, status: "InProgress" },
//                 { name: "Interview Preparation", progress: 0, status: "Upcoming" },
//               ].map((course, index) => (
//                 <div key={index}>
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm font-medium text-slate-900">{course.name}</span>
//                     <Badge status={course.status} />
//                   </div>
//                   <ProgressBar value={course.progress} color="indigo" size="sm" showLabel />
//                 </div>
//               ))}
//             </div>
//           </Card>
//         </div>
//       )}

//       {activeTab === "skills" && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Skills Distribution</h3>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie
//                   data={skillsData}
//                   cx="50%"
//                   cy="50%"
//                   labelLine={false}
//                   label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
//                   outerRadius={80}
//                   fill="#8884d8"
//                   dataKey="value"
//                 >
//                   {skillsData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </Card>

//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Skills Breakdown</h3>
//             <div className="space-y-4">
//               {skillsData.map((skill, index) => (
//                 <div key={index}>
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm font-medium text-slate-900">{skill.name}</span>
//                     <span className="text-sm font-bold text-indigo-600">{skill.value}%</span>
//                   </div>
//                   <ProgressBar value={skill.value} color="indigo" size="sm" />
//                 </div>
//               ))}
//             </div>
//           </Card>
//         </div>
//       )}

//       {activeTab === "timeline" && (
//         <Card className="p-5">
//           <h3 className="font-semibold text-slate-900 mb-4">Activity Timeline</h3>
//           <div className="space-y-4">
//             {activityTimeline.map((activity, index) => (
//               <div key={index} className="flex gap-4">
//                 <div className="flex flex-col items-center">
//                   <div
//                     className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getActivityColor(activity.type)}`}
//                   >
//                     <Icon name={activity.type} className="w-5 h-5" />
//                   </div>
//                   {index < activityTimeline.length - 1 && (
//                     <div className="w-0.5 h-full mt-2 bg-slate-200" />
//                   )}
//                 </div>
//                 <div className="flex-1 pb-4">
//                   <div className="flex items-center gap-2">
//                     <p className="text-sm font-medium text-slate-900">{activity.activity}</p>
//                   </div>
//                   <p className="text-xs text-slate-400 mt-1">{activity.date}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Card>
//       )}
//     </div>
//   );
// }

//==============================


import { useNavigate } from "react-router-dom";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtScore } from "../../components/student/shared/format";
import { useGetStudentJourneyQuery } from "../../redux/services/studentApi";

const ROUTE = {
  consent: "/student/privacy",
  internship_consent: "/student/privacy",
  profile: "/student/profile",
  resume: "/student/profile",
};

export default function StudentProgress() {
  const navigate = useNavigate();
  const q = useGetStudentJourneyQuery();

  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const j = q.data ?? {};
  const p = j.progress ?? {};
  const a = p.assessments ?? {};
  const t = p.training ?? {};
  const intern = p.internship ?? {};
  const certs = p.certificates ?? {};

  // One line of real evidence per stage, taken straight from /student/journey.
  const evidence = {
    uploaded: `Profile ${p.profile_completion ?? 0}% complete · Resume ${p.has_resume ? "uploaded" : "missing"}`,
    assessed: a.taken ? `${a.taken} assessment${a.taken === 1 ? "" : "s"} taken` : "No assessments taken yet",
    trained: t.assigned ? `${t.completed ?? 0} of ${t.assigned} programs completed` : "No training assigned yet",
    interned: intern.current ? `${intern.current.role_title} at ${intern.current.company_name}` : "Not matched to an internship yet",
    completed: certs.count ? `${certs.count} certificate${certs.count === 1 ? "" : "s"} earned` : "No certificates yet",
  };
  const STAGE_ROUTE = { uploaded: "/student/profile", assessed: "/student/assessments", trained: "/student/training", interned: "/student/internship", completed: "/student/certificates" };

  return (
    <div>
      <PageHeader
        title="My journey"
        description={j.student?.journey_status_label ? `Current status: ${j.student.journey_status_label}` : "From joining to certification."}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-5 sm:p-6">
          <ol>
            {(j.stages ?? []).map((s, i, arr) => {
              const done = s.state === "done";
              const current = s.state === "current";
              return (
                <li key={s.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                        done ? "bg-[#2B7FFF] text-white" : current ? "bg-white text-[#2B7FFF] ring-2 ring-[#2B7FFF] ring-offset-2" : "bg-[#EEF3F9] text-slate-400"
                      }`}
                    >
                      {done ? <Icon name="check" className="w-4 h-4" /> : i + 1}
                    </span>
                    {i < arr.length - 1 && <span className={`w-0.5 flex-1 my-1 ${done ? "bg-[#2B7FFF]" : "bg-[#D9E6F5]"}`} />}
                  </div>
                  <div className={`flex-1 min-w-0 ${i < arr.length - 1 ? "pb-7" : ""}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className={`font-semibold ${done || current ? "text-[#0F2744]" : "text-slate-400"}`}>{s.label}</h2>
                      {current && <Badge tone="blue" label="You are here" />}
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">{evidence[s.key]}</p>
                    {(current || done) && STAGE_ROUTE[s.key] && (
                      <button onClick={() => navigate(STAGE_ROUTE[s.key])} className="text-sm font-medium text-[#2B7FFF] hover:underline mt-1.5">
                        Open {s.label.toLowerCase()}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Scores" />
            <ul className="p-5 space-y-4">
              {[
                ["Level 1 · Communication", a.level_1],
                ["Level 2 · Screening", a.level_2],
                ["Level 3 · AI video interview", a.level_3],
              ].map(([label, d]) => (
                <li key={label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-600">{label}</span>
                    <span className="font-semibold tabular-nums text-[#0F2744]">{fmtScore(d?.best_score)}</span>
                  </div>
                  <ProgressBar value={d?.best_score ?? 0} size="sm" color={d?.best_score == null ? "slate" : "brand"} label={label} />
                  <p className="text-xs text-slate-500 mt-1">{d?.completed ?? 0} of {d?.invited ?? 0} completed · latest {fmtScore(d?.latest_score)}</p>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Next steps" />
            <div className="p-5">
              {(j.next_steps ?? []).length === 0 ? (
                <p className="text-sm text-slate-500 flex items-center gap-2">
                  <Icon name="check" className="w-4 h-4 text-emerald-500" /> Nothing pending.
                </p>
              ) : (
                <ul className="space-y-3">
                  {j.next_steps.map((n) => (
                    <li key={n.key}>
                      <p className="text-sm text-[#0F2744]">{n.message}</p>
                      <Button variant="outline" size="sm" className="mt-2" onClick={() => navigate(ROUTE[n.key] || "/student/profile")}>
                        Take me there
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
