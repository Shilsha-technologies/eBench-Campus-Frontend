// import { useState } from "react";
// import Card from "../../components/student/shared/Card";
// import Badge from "../../components/student/shared/Badge";
// import Button from "../../components/student/shared/Button";
// import ProgressBar from "../../components/student/shared/ProgressBar";
// import Icon from "../../components/student/shared/Icon";

// export default function StudentTraining() {
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [selectedCourse, setSelectedCourse] = useState(null);

//   const categories = [
//     { id: "all", label: "All Courses" },
//     { id: "communication", label: "Communication" },
//     { id: "technical", label: "Technical Skills" },
//     { id: "soft", label: "Soft Skills" },
//     { id: "interview", label: "Interview Preparation" },
//   ];

//   const courses = [
//     {
//       id: 1,
//       title: "Effective Communication Skills",
//       category: "communication",
//       trainer: "Dr. Sarah Johnson",
//       thumbnail: null,
//       progress: 100,
//       modules: 8,
//       completedModules: 8,
//       duration: "4 weeks",
//       status: "Completed",
//       description: "Master verbal and written communication for professional success",
//       objectives: [
//         "Improve public speaking skills",
//         "Learn effective email writing",
//         "Enhance presentation abilities",
//         "Develop active listening techniques",
//       ],
//       liveClass: null,
//     },
//     {
//       id: 2,
//       title: "React.js Fundamentals",
//       category: "technical",
//       trainer: "John Smith",
//       thumbnail: null,
//       progress: 65,
//       modules: 12,
//       completedModules: 8,
//       duration: "6 weeks",
//       status: "InProgress",
//       description: "Build modern web applications with React.js",
//       objectives: [
//         "Understand React components and props",
//         "Master state management with hooks",
//         "Learn routing with React Router",
//         "Build real-world projects",
//       ],
//       liveClass: {
//         date: "Apr 18, 2026",
//         time: "3:00 PM IST",
//         topic: "Advanced Hooks",
//       },
//     },
//     {
//       id: 3,
//       title: "Data Structures & Algorithms",
//       category: "technical",
//       trainer: "Prof. Rajesh Kumar",
//       thumbnail: null,
//       progress: 40,
//       modules: 15,
//       completedModules: 6,
//       duration: "8 weeks",
//       status: "InProgress",
//       description: "Master fundamental data structures and algorithms",
//       objectives: [
//         "Learn arrays, linked lists, trees",
//         "Understand sorting and searching",
//         "Practice problem-solving",
//         "Prepare for technical interviews",
//       ],
//       liveClass: null,
//     },
//     {
//       id: 4,
//       title: "Interview Preparation",
//       category: "interview",
//       trainer: "Emily Davis",
//       thumbnail: null,
//       progress: 0,
//       modules: 6,
//       completedModules: 0,
//       duration: "3 weeks",
//       status: "Upcoming",
//       description: "Comprehensive preparation for job interviews",
//       objectives: [
//         "Resume building techniques",
//         "Mock interview practice",
//         "Common HR questions",
//         "Salary negotiation tips",
//       ],
//       liveClass: {
//         date: "Apr 25, 2026",
//         time: "2:00 PM IST",
//         topic: "Resume Workshop",
//       },
//     },
//     {
//       id: 5,
//       title: "Leadership & Teamwork",
//       category: "soft",
//       trainer: "Michael Brown",
//       thumbnail: null,
//       progress: 0,
//       modules: 5,
//       completedModules: 0,
//       duration: "3 weeks",
//       status: "Upcoming",
//       description: "Develop leadership skills and effective teamwork",
//       objectives: [
//         "Team dynamics and collaboration",
//         "Conflict resolution",
//         "Decision-making skills",
//         "Leading by example",
//       ],
//       liveClass: null,
//     },
//   ];

//   const filteredCourses = courses.filter((course) => {
//     if (activeCategory === "all") return true;
//     return course.category === activeCategory;
//   });

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Completed":
//         return "bg-emerald-100 text-emerald-700";
//       case "InProgress":
//         return "bg-blue-100 text-blue-700";
//       case "Upcoming":
//         return "bg-amber-100 text-amber-700";
//       default:
//         return "bg-slate-100 text-slate-700";
//     }
//   };

//   if (selectedCourse) {
//     return (
//       <div className="space-y-6">
//         <Button variant="ghost" onClick={() => setSelectedCourse(null)}>
//           <Icon name="chevronRight" className="w-4 h-4 rotate-180" />
//           Back to Courses
//         </Button>

//         <Card className="p-6">
//           <div className="flex items-start justify-between mb-6">
//             <div>
//               <Badge status={selectedCourse.status} className="mb-2" />
//               <h1 className="text-2xl font-bold text-slate-900">{selectedCourse.title}</h1>
//               <p className="text-slate-500 mt-1">
//                 {selectedCourse.trainer} · {selectedCourse.duration}
//               </p>
//             </div>
//             {selectedCourse.status === "InProgress" && (
//               <Button variant="primary">Continue Learning</Button>
//             )}
//           </div>

//           <p className="text-slate-700 mb-6">{selectedCourse.description}</p>

//           <div className="mb-6">
//             <h3 className="font-semibold text-slate-900 mb-3">Learning Objectives</h3>
//             <ul className="space-y-2">
//               {selectedCourse.objectives.map((objective, index) => (
//                 <li key={index} className="flex items-start gap-2 text-slate-600">
//                   <Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
//                   {objective}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {selectedCourse.liveClass && (
//             <Card className="p-4 bg-indigo-50 border-indigo-200 mb-6">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
//                   <Icon name="video" className="w-5 h-5 text-indigo-600" />
//                 </div>
//                 <div className="flex-1">
//                   <p className="font-medium text-slate-900">Upcoming Live Class</p>
//                   <p className="text-sm text-slate-600">
//                     {selectedCourse.liveClass.topic} · {selectedCourse.liveClass.date} at{" "}
//                     {selectedCourse.liveClass.time}
//                   </p>
//                 </div>
//                 <Button variant="primary" size="sm">
//                   Join Class
//                 </Button>
//               </div>
//             </Card>
//           )}

//           <div>
//             <h3 className="font-semibold text-slate-900 mb-4">Course Modules</h3>
//             <div className="space-y-3">
//               {Array.from({ length: selectedCourse.modules }).map((_, index) => (
//                 <div
//                   key={index}
//                   className={`p-4 rounded-lg border ${
//                     index < selectedCourse.completedModules
//                       ? "bg-emerald-50 border-emerald-200"
//                       : index === selectedCourse.completedModules
//                       ? "bg-indigo-50 border-indigo-200"
//                       : "bg-slate-50 border-slate-200"
//                   }`}
//                 >
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center gap-3">
//                       <div
//                         className={`w-8 h-8 rounded-full flex items-center justify-center ${
//                           index < selectedCourse.completedModules
//                             ? "bg-emerald-100 text-emerald-600"
//                             : index === selectedCourse.completedModules
//                             ? "bg-indigo-100 text-indigo-600"
//                             : "bg-slate-200 text-slate-400"
//                         }`}
//                       >
//                         {index < selectedCourse.completedModules ? (
//                           <Icon name="check" className="w-4 h-4" />
//                         ) : (
//                           <span className="text-sm font-medium">{index + 1}</span>
//                         )}
//                       </div>
//                       <div>
//                         <p className="font-medium text-slate-900">Module {index + 1}</p>
//                         <p className="text-sm text-slate-500">
//                           {index < selectedCourse.completedModules
//                             ? "Completed"
//                             : index === selectedCourse.completedModules
//                             ? "In Progress"
//                             : "Locked"}
//                         </p>
//                       </div>
//                     </div>
//                     {index <= selectedCourse.completedModules && (
//                       <Button variant="ghost" size="sm">
//                         {index < selectedCourse.completedModules ? "Review" : "Continue"}
//                       </Button>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-slate-900">My Training</h1>
//         <p className="text-slate-500 mt-1">
//           Access your assigned training programs and track your progress
//         </p>
//       </div>

//       {/* Category Filter */}
//       <div className="flex gap-2 overflow-x-auto pb-2">
//         {categories.map((category) => (
//           <button
//             key={category.id}
//             onClick={() => setActiveCategory(category.id)}
//             className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
//               activeCategory === category.id
//                 ? "bg-indigo-600 text-white"
//                 : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//             }`}
//           >
//             {category.label}
//           </button>
//         ))}
//       </div>

//       {/* Progress Summary */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <Card className="p-5">
//           <div className="flex items-center gap-4">
//             <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
//               <Icon name="check" className="w-6 h-6 text-emerald-600" />
//             </div>
//             <div>
//               <p className="text-2xl font-bold text-slate-900">
//                 {courses.filter((c) => c.status === "Completed").length}
//               </p>
//               <p className="text-sm text-slate-500">Completed</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-4">
//             <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
//               <Icon name="training" className="w-6 h-6 text-blue-600" />
//             </div>
//             <div>
//               <p className="text-2xl font-bold text-slate-900">
//                 {courses.filter((c) => c.status === "InProgress").length}
//               </p>
//               <p className="text-sm text-slate-500">In Progress</p>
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
//                 {courses.filter((c) => c.status === "Upcoming").length}
//               </p>
//               <p className="text-sm text-slate-500">Upcoming</p>
//             </div>
//           </div>
//         </Card>
//       </div>

//       {/* Course Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredCourses.map((course) => (
//           <Card key={course.id} className="overflow-hidden hover:shadow-md transition-shadow">
//             {/* Thumbnail */}
//             <div className="h-40 bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center">
//               <Icon name="training" className="w-16 h-16 text-indigo-300" />
//             </div>

//             <div className="p-5">
//               <div className="flex items-center justify-between mb-2">
//                 <Badge status={course.status} />
//                 <span className="text-xs text-slate-500">{course.duration}</span>
//               </div>

//               <h3 className="font-semibold text-slate-900 mb-1">{course.title}</h3>
//               <p className="text-sm text-slate-500 mb-3">{course.trainer}</p>

//               <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
//                 <span>{course.completedModules}/{course.modules} modules</span>
//               </div>

//               <ProgressBar value={course.progress} color="indigo" size="sm" showLabel />

//               {course.liveClass && (
//                 <div className="mt-3 p-2 bg-indigo-50 rounded-lg">
//                   <p className="text-xs text-indigo-700 font-medium">
//                     Live: {course.liveClass.topic}
//                   </p>
//                   <p className="text-xs text-indigo-600">
//                     {course.liveClass.date} at {course.liveClass.time}
//                   </p>
//                 </div>
//               )}

//               <Button
//                 variant={course.status === "Completed" ? "outline" : "primary"}
//                 size="sm"
//                 className="w-full mt-4"
//                 onClick={() => setSelectedCourse(course)}
//               >
//                 {course.status === "Completed" ? "Review Course" : "Continue Learning"}
//               </Button>
//             </div>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }


//==========================================


import { useState } from "react";
import Card from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Tabs from "../../components/student/shared/Tabs";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtDate } from "../../components/student/shared/format";
import { useGetStudentTrainingQuery } from "../../redux/services/studentApi";

export default function StudentTraining() {
  const q = useGetStudentTrainingQuery();
  const [filter, setFilter] = useState("all");

  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const items = q.data?.training ?? [];
  const count = (s) => items.filter((t) => t.status === s).length;
  const shown = filter === "all" ? items : items.filter((t) => t.status === filter);

  return (
    <div>
      <PageHeader
        title="Training"
        description="Programs assigned to you by your college or eBench. Progress is updated by your trainer."
      />

      {items.length === 0 ? (
        <EmptyState
          icon="training"
          title="No training assigned yet"
          description="Programs are assigned after your assessments. Check back once your results are in."
        />
      ) : (
        <>
          <Tabs
            className="mb-6"
            value={filter}
            onChange={setFilter}
            tabs={[
              { id: "all", label: "All", count: items.length },
              { id: "assigned", label: "Assigned", count: count("assigned") },
              { id: "in_progress", label: "In progress", count: count("in_progress") },
              { id: "completed", label: "Completed", count: count("completed") },
            ]}
          />
          {shown.length === 0 ? (
            <p className="text-sm text-slate-500">Nothing in this view.</p>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {shown.map((t) => (
                <Card as="li" key={t.id} className="p-5 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-semibold text-[#0F2744]">{t.program_title}</h2>
                      <p className="text-sm text-slate-500 mt-0.5">{[t.track, t.batch_ref].filter(Boolean).join(" · ")}</p>
                    </div>
                    <Badge status={t.status} />
                  </div>

                  <div className="mt-4 mb-4">
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-600">Progress</span>
                      <span className="font-semibold tabular-nums">{t.progress_pct ?? 0}%</span>
                    </div>
                    <ProgressBar value={t.progress_pct ?? 0} color={t.status === "completed" ? "emerald" : "brand"} label={`${t.program_title} progress`} />
                  </div>

                  <dl className="pt-4 border-t border-[#EEF3F9] grid grid-cols-2 gap-3 text-sm mt-auto">
                    <div>
                      <dt className="text-xs text-slate-500">Trainer</dt>
                      <dd className="text-[#0F2744]">{t.trainer_name || "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">{t.completed_at ? "Completed" : "Assigned"}</dt>
                      <dd className="text-[#0F2744]">{fmtDate(t.completed_at || t.assigned_at)}</dd>
                    </div>
                  </dl>
                </Card>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
