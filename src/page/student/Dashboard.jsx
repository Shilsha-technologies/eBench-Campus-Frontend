// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import toast from "react-hot-toast";
// import Card from "../../components/student/shared/Card";
// import Badge from "../../components/student/shared/Badge";
// import Button from "../../components/student/shared/Button";
// import StatCard from "../../components/student/shared/StatCard";
// import ProgressBar from "../../components/student/shared/ProgressBar";
// import Timeline from "../../components/student/shared/Timeline";
// import Icon from "../../components/student/shared/Icon";
// import { useGetStudentDashboardQuery, useGetStudentJourneyQuery } from "../../redux/services/studentApi";

// export default function StudentDashboard() {
//   const [loading, setLoading] = useState(true);
//   const [selectedReport, setSelectedReport] = useState(null);
//   const navigate = useNavigate();

//   // Get user data from Redux
//   const { user } = useSelector((state) => state.auth);

//   // API calls
//   const { data: dashboardData, isLoading: dashboardLoading, error: dashboardError, refetch: refetchDashboard } = useGetStudentDashboardQuery();
//   const { data: journeyData, isLoading: journeyLoading, refetch: refetchJourney } = useGetStudentJourneyQuery();

//   useEffect(() => {
//     if (!dashboardLoading && !journeyLoading) {
//       setLoading(false);
//     }
//   }, [dashboardLoading, journeyLoading]);

//   useEffect(() => {
//     if (dashboardError) {
//       toast.error("Failed to load dashboard data");
//     }
//   }, [dashboardError]);

//   // Use real data or fallback to user data
//   const student = dashboardData?.data?.student || {
//     name: user?.detail?.name || "Student",
//     studentId: user?.detail?.id || "STU000000",
//     department: user?.detail?.department || "Computer Science",
//     degree: user?.detail?.degree || "B.Tech",
//     year: user?.detail?.year || "3rd Year",
//     graduationYear: "2027",
//     profileCompletePercentage: user?.detail?.profile_complete_percentage || 0,
//   };

//   // Statistics from API
//   const credits = dashboardData?.data?.credits || { remaining: 0, totalPurchased: 0, used: 0 };
//   const statsData = dashboardData?.data?.stats || { totalTests: 0, passedTests: 0, failedTests: 0, passRate: 0 };
//   const recentTests = dashboardData?.data?.recentTests || [];
//   const activityTimeline = dashboardData?.data?.activityTimeline || [];

//   // Journey stages from API
//   const journeyStages = journeyData?.stages || [];
//   const journeyProgress = journeyData?.progress || {};

//   // Map journey stages to timeline format
//   const journeySteps = journeyStages.map(stage => ({
//     label: stage.label,
//     status: stage.state === 'done' ? 'completed' : stage.state === 'current' ? 'current' : 'upcoming',
//     date: stage.state === 'current' ? 'In Progress' : 'Pending'
//   }));

//   // Statistics cards mapped from API data
//   const stats = [
//     {
//       label: "Remaining Credits",
//       value: credits.remaining?.toString() || "0",
//       icon: <Icon name="credits" className="w-6 h-6 text-indigo-500" />,
//       color: "indigo",
//       sub: `${statsData.totalTests} tests taken`,
//     },
//     {
//       label: "Tests Passed",
//       value: `${statsData.passedTests}/${statsData.totalTests}`,
//       icon: <Icon name="check" className="w-6 h-6 text-emerald-500" />,
//       color: "emerald",
//       sub: `${statsData.passRate}% pass rate`,
//     },
//     {
//       label: "Tests Failed",
//       value: statsData.failedTests?.toString() || "0",
//       icon: <Icon name="close" className="w-6 h-6 text-red-500" />,
//       color: "red",
//       sub: "Need improvement",
//     },
//     {
//       label: "Profile Complete",
//       value: `${student.profileCompletePercentage}%`,
//       icon: <Icon name="profile" className="w-6 h-6 text-blue-500" />,
//       color: "blue",
//       sub: student.profileCompletePercentage === 100 ? "Complete" : "In Progress",
//     },
//   ];

//   // Assessment Overview (with report data) - using recent tests from API
//   const assessments = recentTests.map(test => ({
//     id: test.id,
//     title: test.role || "Assessment",
//     level: test.category || "General",
//     duration: "45 mins",
//     status: test.status === "Completed" ? "Completed" : test.status === "Pending" ? "Pending" : "Scheduled",
//     score: test.score,
//     date: test.date,
//     report: null, // Report data would come from assessments API
//   }));

//   // Training Overview - from journey progress or empty array
//   const trainings = journeyProgress?.training?.items || [];

//   // Internship Overview - from journey progress
//   const internship = journeyProgress?.internship?.current || null;

//   // Recent Activity - from activity timeline
//   const recentActivities = activityTimeline.map(activity => ({
//     icon: activity.type === "TEST_REQUEST" ? "assessment" : 
//           activity.type === "training" ? "training" :
//           activity.type === "internship" ? "internship" : "certificate",
//     color: "text-indigo-500 bg-indigo-50",
//     text: activity.title,
//     time: activity.time,
//   }));

//   const getGreeting = () => {
//     const hour = new Date().getHours();
//     if (hour < 12) return "Good morning";
//     if (hour < 17) return "Good afternoon";
//     return "Good evening";
//   };

//   const completedAssessments = assessments.filter((a) => a.report);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Welcome Banner */}
//       <Card className="relative overflow-hidden bg-linear-to-br from-indigo-600 via-indigo-500 to-blue-500 text-white border-0">
//         <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
//         <div className="absolute right-32 bottom-0 w-32 h-32 rounded-full bg-white/5" />
//         <div className="relative z-10 p-6">
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//             <div>
//               <p className="text-indigo-200 text-sm font-medium">
//                 {getGreeting()} 👋
//               </p>
//               <h1 className="text-2xl font-bold mt-1">{student.name}</h1>
//               <p className="text-indigo-200 text-sm mt-1">
//                 {student.studentId} · {student.department} · {student.degree} ·{" "}
//                 {student.year}
//               </p>
//             </div>
//             <div className="flex items-center gap-4">
//               <div className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/20">
//                 <p className="text-xs text-indigo-200">Profile Completion</p>
//                 <p className="text-xl font-bold">{student.profileCompletePercentage}%</p>
//               </div>
//             </div>
//           </div>
//           {student.profileCompletePercentage < 100 && (
//             <div className="mt-4 bg-white/15 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20 inline-flex items-center gap-3">
//               <Icon name="warning" className="w-5 h-5 text-yellow-300" />
//               <p className="text-sm">
//                 Complete your profile to increase your chances of being shortlisted
//               </p>
//               <Button
//                 variant="secondary"
//                 size="sm"
//                 className="bg-white text-indigo-600 border-white hover:bg-indigo-50"
//                 onClick={() => navigate("/student/profile")}
//               >
//                 Complete Now
//               </Button>
//             </div>
//           )}
//         </div>
//       </Card>

//       {/* Statistics Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         {stats.map((stat, index) => (
//           <StatCard key={index} {...stat} />
//         ))}
//       </div>

//       {/* Employability Journey */}
//       <div>
//         <h2 className="text-lg font-semibold text-slate-900 mb-4">
//           Employability Journey
//         </h2>
//         <Timeline items={journeySteps} variant="horizontal" />
//       </div>

//       {/* Main Content Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Assessment Overview */}
//         <Card className="lg:col-span-2 overflow-hidden">
//           <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
//             <h3 className="font-semibold text-slate-900">Assessment Overview</h3>
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => navigate("/student/assessments")}
//             >
//               View All
//             </Button>
//           </div>
//           <div className="divide-y divide-slate-50">
//             {assessments.map((assessment) => (
//               <div
//                 key={assessment.id}
//                 className="px-5 py-4 hover:bg-slate-50 transition-colors"
//               >
//                 <div className="flex items-start justify-between gap-4">
//                   <div className="flex-1">
//                     <div className="flex items-center gap-2">
//                       <p className="font-medium text-slate-900">
//                         {assessment.title}
//                       </p>
//                       <Badge status={assessment.level} variant="outline" />
//                     </div>
//                     <p className="text-sm text-slate-500 mt-1">
//                       {assessment.duration} · {assessment.date}
//                     </p>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     {assessment.score !== null && (
//                       <span
//                         className={`text-lg font-bold ${
//                           assessment.score >= 60
//                             ? "text-emerald-600"
//                             : "text-red-500"
//                         }`}
//                       >
//                         {assessment.score}%
//                       </span>
//                     )}
//                     <Badge status={assessment.status} />
//                   </div>
//                 </div>

//                 {/* Report action */}
//                 {assessment.report && (
//                   <div className="mt-3 flex items-center gap-2">
//                     <Button
//                       variant="secondary"
//                       size="sm"
//                       onClick={() => setSelectedReport(assessment)}
//                     >
//                       <Icon name="report" className="w-4 h-4 mr-1" />
//                       View Report
//                     </Button>
//                     <Button
//                       variant="ghost"
//                       size="sm"
//                       onClick={() =>
//                         navigate(`/student/assessments/${assessment.id}/report`)
//                       }
//                     >
//                       Open Full Report
//                     </Button>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </Card>

//         {/* Recent Activity */}
//         <Card className="p-5">
//           <h3 className="font-semibold text-slate-900 mb-4">Recent Activity</h3>
//           <div className="space-y-4">
//             {recentActivities.map((activity, index) => (
//               <div key={index} className="flex gap-3">
//                 <div
//                   className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${activity.color}`}
//                 >
//                   <Icon name={activity.icon} className="w-5 h-5" />
//                 </div>
//                 <div className="flex-1 pt-1">
//                   <p className="text-sm text-slate-700">{activity.text}</p>
//                   <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Card>
//       </div>

//       {/* ===== Assessment Report Section ===== */}
//       <div>
//         <h2 className="text-lg font-semibold text-slate-900 mb-4">
//           Assessment Reports
//         </h2>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {completedAssessments.map((assessment) => (
//             <Card key={assessment.id} className="p-5">
//               <div className="flex items-start justify-between gap-4 mb-4">
//                 <div>
//                   <p className="font-semibold text-slate-900">
//                     {assessment.title}
//                   </p>
//                   <p className="text-sm text-slate-500 mt-1">
//                     {assessment.level} · {assessment.date}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p
//                     className={`text-2xl font-bold ${
//                       assessment.report.overall >= 60
//                         ? "text-emerald-600"
//                         : "text-red-500"
//                     }`}
//                   >
//                     {assessment.report.overall}%
//                   </p>
//                   <Badge status={assessment.report.result} />
//                 </div>
//               </div>

//               {/* Section-wise breakdown */}
//               <div className="space-y-3 mb-4">
//                 {assessment.report.sections.map((section, idx) => (
//                   <div key={idx}>
//                     <div className="flex items-center justify-between text-sm mb-1">
//                       <span className="text-slate-700">{section.name}</span>
//                       <span className="font-medium text-slate-900">
//                         {section.score}%
//                       </span>
//                     </div>
//                     <ProgressBar
//                       value={section.score}
//                       color={section.score >= 60 ? "emerald" : "red"}
//                       size="sm"
//                     />
//                   </div>
//                 ))}
//               </div>

//               {/* Strengths & Improvements */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
//                 <div>
//                   <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">
//                     Strengths
//                   </p>
//                   <ul className="space-y-1">
//                     {assessment.report.strengths.map((s, i) => (
//                       <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
//                         <Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5" />
//                         {s}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-2">
//                     Areas to Improve
//                   </p>
//                   <ul className="space-y-1">
//                     {assessment.report.improvements.map((s, i) => (
//                       <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
//                         <Icon name="warning" className="w-4 h-4 text-amber-500 mt-0.5" />
//                         {s}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>

//               {/* Feedback */}
//               <div className="bg-slate-50 rounded-lg p-3 mb-4">
//                 <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
//                   Feedback
//                 </p>
//                 <p className="text-sm text-slate-700">{assessment.report.feedback}</p>
//               </div>

//               <Button
//                 variant="primary"
//                 size="sm"
//                 className="w-full"
//                 onClick={() =>
//                   navigate(`/student/assessments/${assessment.id}/report`)
//                 }
//               >
//                 View Detailed Report
//               </Button>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* Training & Internship Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Training Overview */}
//         <Card className="overflow-hidden">
//           <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
//             <h3 className="font-semibold text-slate-900">Training Overview</h3>
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => navigate("/student/training")}
//             >
//               View All
//             </Button>
//           </div>
//           <div className="divide-y divide-slate-50">
//             {trainings.map((training) => (
//               <div
//                 key={training.id}
//                 className="px-5 py-4 hover:bg-slate-50 transition-colors"
//               >
//                 <div className="flex items-start justify-between gap-4 mb-2">
//                   <div className="flex-1">
//                     <p className="font-medium text-slate-900">{training.title}</p>
//                     <p className="text-sm text-slate-500 mt-1">
//                       {training.category} · {training.trainer}
//                     </p>
//                   </div>
//                   <Badge status={training.status} />
//                 </div>
//                 <div className="flex items-center gap-4 text-xs text-slate-500 mb-2">
//                   <span>{training.completedModules}/{training.modules} modules</span>
//                   <span>·</span>
//                   <span>{training.duration}</span>
//                 </div>
//                 <ProgressBar value={training.progress} color="indigo" size="sm" />
//               </div>
//             ))}
//           </div>
//         </Card>

//         {/* Internship Overview */}
//         <Card className="p-5">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="font-semibold text-slate-900">Internship Overview</h3>
//             <Badge status={internship.status} />
//           </div>
//           <div className="space-y-3">
//             <div className="flex items-start gap-3">
//               <Icon name="briefcase" className="w-5 h-5 text-indigo-500 mt-0.5" />
//               <div>
//                 <p className="text-sm font-medium text-slate-900">
//                   {internship.company}
//                 </p>
//                 <p className="text-sm text-slate-600">{internship.role}</p>
//               </div>
//             </div>
//             <div className="flex items-start gap-3">
//               <Icon name="calendar" className="w-5 h-5 text-slate-400 mt-0.5" />
//               <div>
//                 <p className="text-sm text-slate-600">
//                   {internship.startDate} - {internship.endDate}
//                 </p>
//                 <p className="text-sm text-slate-500">{internship.duration}</p>
//               </div>
//             </div>
//             <div className="flex items-start gap-3">
//               <Icon name="user" className="w-5 h-5 text-slate-400 mt-0.5" />
//               <div>
//                 <p className="text-sm text-slate-600">Mentor: {internship.mentor}</p>
//                 <p className="text-sm text-slate-500">{internship.location}</p>
//               </div>
//             </div>
//             <div className="flex items-start gap-3">
//               <Icon name="credits" className="w-5 h-5 text-emerald-500 mt-0.5" />
//               <p className="text-sm text-slate-600">{internship.stipend}</p>
//             </div>
//           </div>
//           <Button
//             variant="primary"
//             size="sm"
//             className="w-full mt-4"
//             onClick={() => navigate("/student/internship")}
//           >
//             View Internship Details
//           </Button>
//         </Card>
//       </div>
//     </div>
//   );
// }

//=====================================================================

import { useNavigate } from "react-router-dom";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import StatCard from "../../components/student/shared/StatCard";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Timeline, { JourneyStepper } from "../../components/student/shared/Timeline";
import Icon from "../../components/student/shared/Icon";
import { ErrorState, PageLoader } from "../../components/student/shared/States";
import { eventMeta, fmtDate, fmtScore } from "../../components/student/shared/format";
import useStudentAuth from "../../components/student/shared/useStudentAuth";
import {
  useGetStudentDashboardQuery,
  useGetStudentJourneyQuery,
} from "../../redux/services/studentApi";

// next_steps[].key from /student/journey -> where the student fixes it
const NEXT_STEP_ROUTE = {
  consent: "/student/privacy",
  internship_consent: "/student/privacy",
  profile: "/student/profile",
  resume: "/student/profile",
};
const NEXT_STEP_CTA = {
  consent: "Review consent",
  internship_consent: "Give consent",
  profile: "Complete profile",
  resume: "Upload resume",
};

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

export default function StudentDashboard() {
  const navigate = useNavigate();
  const auth = useStudentAuth();
  const dashboard = useGetStudentDashboardQuery();
  const journey = useGetStudentJourneyQuery();

  if (dashboard.isLoading || journey.isLoading) return <PageLoader />;
  if (dashboard.isError && journey.isError) {
    return (
      <ErrorState
        error={dashboard.error}
        onRetry={() => {
          dashboard.refetch();
          journey.refetch();
        }}
      />
    );
  }

  // /student/dashboard is the only route that answers { success, data } instead of { status }
  const d = dashboard.data?.data ?? {};
  const student = d.student ?? {};
  const credits = d.credits ?? {};
  const stats = d.stats ?? {};
  const recentTests = d.recentTests ?? [];
  const activity = d.activityTimeline ?? [];

  const j = journey.data ?? {};
  const progress = j.progress ?? {};
  const stages = j.stages ?? [];
  const nextSteps = j.next_steps ?? [];
  const current = stages.find((s) => s.state === "current");
  const assessments = progress.assessments ?? {};
  const training = progress.training ?? {};
  const internship = progress.internship?.current;
  const certificates = progress.certificates ?? {};

  const name = student.name || j.student?.name || auth.name || "there";
  const profilePct = student.profileCompletion ?? progress.profile_completion ?? 0;
  const metaLine = [j.student?.student_id, student.college, student.degree, student.year]
    .filter(Boolean)
    .join("  ·  ");

  const levels = [
    { key: "level_1", title: "Level 1 · Communication", data: assessments.level_1 },
    { key: "level_2", title: "Level 2 · Screening", data: assessments.level_2 },
    { key: "level_3", title: "Level 3 · AI video interview", data: assessments.level_3, soon: true },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          {/* Left: greeting + name + meta */}
          <div className="relative min-w-0 pl-4">
            {/* Accent bar */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-gradient-to-b from-[#0F2744] to-[#1E4A7A]"
            />

            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {greeting()}
            </p>

            <h1 className="mt-1 truncate text-2xl font-bold tracking-tight text-[#0F2744] sm:text-3xl">
              {name}
            </h1>

            {metaLine && (
              <p className="mt-1.5 flex items-center gap-1.5 truncate text-sm text-slate-500">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300"
                />
                <span className="truncate">{metaLine}</span>
              </p>
            )}
          </div>

          {/* Right: profile completion */}
          <div className="w-full shrink-0 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 sm:w-72">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-slate-600">
                Profile completion
              </span>
              <span
                className={`text-sm font-semibold tabular-nums ${profilePct >= 100 ? "text-emerald-600" : "text-[#0F2744]"
                  }`}
              >
                {profilePct}%
              </span>
            </div>

            <ProgressBar
              value={profilePct}
              color={profilePct >= 100 ? "emerald" : "brand"}
              label="Profile completion"
            />
          </div>
        </div>
      </div>

      {/* Journey: the main thing on this screen */}
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-semibold text-[#0F2744]">Your journey</h2>
            <p className="text-sm text-slate-500">
              {current ? `You're at the ${current.label.toLowerCase()} stage.` : stages.length ? "You've completed every stage." : "Your journey will appear here once your campus adds you."}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("/student/progress")}>
            Full journey <Icon name="arrowRight" className="w-4 h-4" />
          </Button>
        </div>

        {stages.length > 0 && <JourneyStepper stages={stages} />}

        <div className="mt-6 pt-5 border-t border-[#EEF3F9]">
          <h3 className="text-sm font-semibold text-[#0F2744] mb-3">What to do next</h3>
          {nextSteps.length === 0 ? (
            <p className="text-sm text-slate-500 flex items-center gap-2">
              <Icon name="check" className="w-4 h-4 text-emerald-500" /> You're all caught up.
            </p>
          ) : (
            <ul className="space-y-2">
              {nextSteps.map((s) => (
                <li key={s.key} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-[#F4F8FD] px-4 py-3">
                  <p className="text-sm text-[#0F2744]">{s.message}</p>
                  <Button size="sm" variant="outline" onClick={() => navigate(NEXT_STEP_ROUTE[s.key] || "/student/profile")}>
                    {NEXT_STEP_CTA[s.key] || "Open"}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>

      {/* Numbers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Test credits"
          value={credits.remaining ?? 0}
          sub={credits.totalPurchased > 0 ? `${credits.totalPurchased} purchased` : "Trial credits"}
          icon="credits"
          onClick={() => navigate("/student/assessments?tab=request")}
        />
        <StatCard
          label="Tests taken"
          value={stats.totalTests ?? 0}
          sub={stats.unscoredTests ? `${stats.unscoredTests} awaiting a score` : "All scored"}
          icon="assessment"
          tone="slate"
          onClick={() => navigate("/student/assessments")}
        />
        <StatCard
          label="Passed"
          value={`${stats.passedTests ?? 0}/${stats.totalTests ?? 0}`}
          sub={stats.totalTests ? `${Math.round(stats.passRate ?? 0)}% pass rate` : "No tests yet"}
          icon="check"
          tone="emerald"
        />
        <StatCard
          label="Certificates"
          value={certificates.count ?? 0}
          sub={certificates.count ? "Issued to you" : "None issued yet"}
          icon="certificate"
          tone="amber"
          onClick={() => navigate("/student/certificates")}
        />
      </div>

      {/* Assessments + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader
              title="Assessment levels"
              action={
                <Button variant="ghost" size="sm" onClick={() => navigate("/student/assessments")}>
                  See results
                </Button>
              }
            />
            <ul className="p-5 space-y-4">
              {levels.map(({ key, title, data, soon }) => {
                const invited = data?.invited ?? 0;
                const done = data?.completed ?? 0;
                const best = data?.best_score;
                return (
                  <li key={key}>
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <p className="text-sm font-medium text-[#0F2744]">{title}</p>
                      <p className="text-sm text-slate-500 tabular-nums">
                        {soon && invited === 0 ? "Not available yet" : `${done} of ${invited} done · best ${fmtScore(best)}`}
                      </p>
                    </div>
                    <ProgressBar value={best ?? 0} size="sm" color={best == null ? "slate" : "brand"} label={title} />
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card>
            <CardHeader
              title="Recent test requests"
              action={
                <Button variant="ghost" size="sm" onClick={() => navigate("/student/assessments?tab=requests")}>
                  View all
                </Button>
              }
            />
            {recentTests.length === 0 ? (
              <div className="p-5 text-sm text-slate-500">
                You haven't requested a test yet.{" "}
                <button className="text-[#2B7FFF] font-medium hover:underline" onClick={() => navigate("/student/assessments?tab=request")}>
                  Request one
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-[#EEF3F9] mt-3">
                {recentTests.map((t) => (
                  <li key={t.id} className="px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0F2744] truncate">{t.role}</p>
                      <p className="text-xs text-slate-500">{[t.category, fmtDate(t.date)].filter(Boolean).join(" · ")}</p>
                    </div>
                    <Badge status={t.status} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <Card className="p-5 h-fit">
          <h2 className="text-[15px] font-semibold text-[#0F2744] mb-4">Recent activity</h2>
          {activity.length === 0 ? (
            <p className="text-sm text-slate-500">Nothing yet. Your actions will show up here.</p>
          ) : (
            <Timeline
              items={activity.map((a, i) => ({
                id: a.id ?? i,
                icon: eventMeta(a.type).icon,
                title: a.title,
                time: a.time, // already relative ("1 day ago") on this route
              }))}
            />
          )}
          <Button variant="ghost" size="sm" className="mt-4 -ml-3" onClick={() => navigate("/student/notifications")}>
            Full activity <Icon name="arrowRight" className="w-4 h-4" />
          </Button>
        </Card>
      </div>

      {/* Training + internship */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader
            title="Training"
            description={training.assigned ? `${training.completed ?? 0} of ${training.assigned} completed` : undefined}
            action={
              <Button variant="ghost" size="sm" onClick={() => navigate("/student/training")}>
                Open
              </Button>
            }
          />
          <div className="p-5">
            {(training.items ?? []).length === 0 ? (
              <p className="text-sm text-slate-500">No training assigned yet. Your college or eBench assigns programs after assessments.</p>
            ) : (
              <ul className="space-y-4">
                {training.items.map((t) => (
                  <li key={t.id}>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <p className="text-sm font-medium text-[#0F2744] truncate">{t.program_title}</p>
                      <Badge status={t.status} />
                    </div>
                    <ProgressBar value={t.progress_pct ?? 0} size="sm" label={t.program_title} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Internship"
            action={
              <Button variant="ghost" size="sm" onClick={() => navigate("/student/internship")}>
                Open
              </Button>
            }
          />
          <div className="p-5">
            {internship ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-[#0F2744]">{internship.role_title}</p>
                  <Badge status={internship.status} />
                </div>
                <p className="text-sm text-slate-600">{internship.company_name}</p>
                <p className="text-sm text-slate-500">
                  {internship.mentor_name ? `Mentor: ${internship.mentor_name} · ` : ""}
                  {fmtDate(internship.start_date)} – {fmtDate(internship.end_date)}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No internship matched yet. Internship matching needs your consent and a complete profile.
              </p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
