// import { useState } from "react";
// import Card from "../../components/student/shared/Card";
// import Badge from "../../components/student/shared/Badge";
// import Button from "../../components/student/shared/Button";
// import Icon from "../../components/student/shared/Icon";

// export default function StudentAssignments() {
//   const [activeTab, setActiveTab] = useState("pending");
//   const [selectedAssignment, setSelectedAssignment] = useState(null);

//   const assignments = [
//     {
//       id: 1,
//       title: "React Component Assignment",
//       type: "Assignment",
//       course: "React.js Fundamentals",
//       description: "Create a reusable card component with props",
//       dueDate: "Apr 20, 2026",
//       status: "Pending",
//       submittedDate: null,
//       score: null,
//       maxScore: 100,
//       instructions: "Build a card component that accepts title, description, and image as props. Use proper TypeScript types.",
//       attachments: [],
//     },
//     {
//       id: 2,
//       title: "Communication Quiz - Module 3",
//       type: "Quiz",
//       course: "Effective Communication Skills",
//       description: "Test your knowledge on active listening techniques",
//       dueDate: "Apr 18, 2026",
//       status: "Submitted",
//       submittedDate: "Apr 17, 2026",
//       score: 85,
//       maxScore: 100,
//       instructions: "Answer 10 multiple choice questions about communication techniques.",
//       attachments: [],
//     },
//     {
//       id: 3,
//       title: "DSA Problem Set - Arrays",
//       type: "Assignment",
//       course: "Data Structures & Algorithms",
//       description: "Solve 5 array manipulation problems",
//       dueDate: "Apr 15, 2026",
//       status: "Evaluated",
//       submittedDate: "Apr 14, 2026",
//       score: 78,
//       maxScore: 100,
//       instructions: "Implement solutions for given array problems. Submit code with comments.",
//       attachments: ["problem_set.pdf"],
//       feedback: "Good implementation. Consider optimizing time complexity for problem 3.",
//     },
//     {
//       id: 4,
//       title: "Leadership Case Study",
//       type: "Assignment",
//       course: "Leadership & Teamwork",
//       description: "Analyze a leadership scenario and provide solutions",
//       dueDate: "Apr 25, 2026",
//       status: "Pending",
//       submittedDate: null,
//       score: null,
//       maxScore: 100,
//       instructions: "Read the case study and write a 500-word analysis with recommendations.",
//       attachments: ["case_study.pdf"],
//     },
//     {
//       id: 5,
//       title: "JavaScript Fundamentals Quiz",
//       type: "Quiz",
//       course: "React.js Fundamentals",
//       description: "Test your JavaScript basics knowledge",
//       dueDate: "Apr 10, 2026",
//       status: "Evaluated",
//       submittedDate: "Apr 9, 2026",
//       score: 92,
//       maxScore: 100,
//       instructions: "Answer 15 questions covering JavaScript fundamentals.",
//       attachments: [],
//     },
//   ];

//   const filteredAssignments = assignments.filter((assignment) => {
//     if (activeTab === "all") return true;
//     return assignment.status.toLowerCase() === activeTab;
//   });

//   const getDeadlineStatus = (dueDate) => {
//     const today = new Date();
//     const due = new Date(dueDate);
//     const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

//     if (diffDays < 0) return { text: "Overdue", color: "text-red-600 bg-red-50" };
//     if (diffDays === 0) return { text: "Due Today", color: "text-amber-600 bg-amber-50" };
//     if (diffDays <= 2) return { text: `${diffDays} days left`, color: "text-amber-600 bg-amber-50" };
//     return { text: `${diffDays} days left`, color: "text-slate-600 bg-slate-50" };
//   };

//   if (selectedAssignment) {
//     return (
//       <div className="space-y-6">
//         <Button variant="ghost" onClick={() => setSelectedAssignment(null)}>
//           <Icon name="chevronRight" className="w-4 h-4 rotate-180" />
//           Back to Assignments
//         </Button>

//         <Card className="p-6">
//           <div className="flex items-start justify-between mb-6">
//             <div>
//               <div className="flex items-center gap-2 mb-2">
//                 <Badge status={selectedAssignment.status} />
//                 <span className="text-sm text-slate-500">{selectedAssignment.type}</span>
//               </div>
//               <h1 className="text-2xl font-bold text-slate-900">{selectedAssignment.title}</h1>
//               <p className="text-slate-500 mt-1">{selectedAssignment.course}</p>
//             </div>
//             {selectedAssignment.status === "Pending" && (
//               <Button variant="primary">Submit Assignment</Button>
//             )}
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//             <div className="p-4 bg-slate-50 rounded-lg">
//               <p className="text-sm text-slate-500">Due Date</p>
//               <p className="font-medium text-slate-900">{selectedAssignment.dueDate}</p>
//             </div>
//             {selectedAssignment.submittedDate && (
//               <div className="p-4 bg-slate-50 rounded-lg">
//                 <p className="text-sm text-slate-500">Submitted On</p>
//                 <p className="font-medium text-slate-900">{selectedAssignment.submittedDate}</p>
//               </div>
//             )}
//             {selectedAssignment.score !== null && (
//               <div className="p-4 bg-slate-50 rounded-lg">
//                 <p className="text-sm text-slate-500">Score</p>
//                 <p className="font-medium text-slate-900">
//                   {selectedAssignment.score}/{selectedAssignment.maxScore}
//                 </p>
//               </div>
//             )}
//           </div>

//           <div className="mb-6">
//             <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
//             <p className="text-slate-700">{selectedAssignment.description}</p>
//           </div>

//           <div className="mb-6">
//             <h3 className="font-semibold text-slate-900 mb-2">Instructions</h3>
//             <p className="text-slate-700">{selectedAssignment.instructions}</p>
//           </div>

//           {selectedAssignment.attachments.length > 0 && (
//             <div className="mb-6">
//               <h3 className="font-semibold text-slate-900 mb-2">Attachments</h3>
//               <div className="space-y-2">
//                 {selectedAssignment.attachments.map((file, index) => (
//                   <div
//                     key={index}
//                     className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
//                   >
//                     <Icon name="file" className="w-5 h-5 text-indigo-500" />
//                     <span className="text-sm text-slate-700">{file}</span>
//                     <Button variant="ghost" size="sm">
//                       <Icon name="download" className="w-4 h-4" />
//                     </Button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {selectedAssignment.feedback && (
//             <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
//               <h3 className="font-semibold text-emerald-900 mb-2">Trainer Feedback</h3>
//               <p className="text-emerald-700">{selectedAssignment.feedback}</p>
//             </div>
//           )}
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-slate-900">Assignments & Quizzes</h1>
//         <p className="text-slate-500 mt-1">
//           View and submit your assignments and quizzes
//         </p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
//               <Icon name="clock" className="w-5 h-5 text-amber-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">
//                 {assignments.filter((a) => a.status === "Pending").length}
//               </p>
//               <p className="text-xs text-slate-500">Pending</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
//               <Icon name="assignment" className="w-5 h-5 text-blue-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">
//                 {assignments.filter((a) => a.status === "Submitted").length}
//               </p>
//               <p className="text-xs text-slate-500">Submitted</p>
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
//                 {assignments.filter((a) => a.status === "Evaluated").length}
//               </p>
//               <p className="text-xs text-slate-500">Evaluated</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
//               <Icon name="assessment" className="w-5 h-5 text-indigo-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">{assignments.length}</p>
//               <p className="text-xs text-slate-500">Total</p>
//             </div>
//           </div>
//         </Card>
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-2 border-b border-slate-200">
//         {["pending", "submitted", "evaluated", "all"].map((tab) => (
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

//       {/* Assignment List */}
//       <div className="space-y-4">
//         {filteredAssignments.length === 0 ? (
//           <Card className="p-8 text-center text-slate-500">
//             No assignments found for this filter
//           </Card>
//         ) : (
//           filteredAssignments.map((assignment) => {
//             const deadline = getDeadlineStatus(assignment.dueDate);
//             return (
//               <Card
//                 key={assignment.id}
//                 className="p-5 hover:shadow-md transition-shadow cursor-pointer"
//                 onClick={() => setSelectedAssignment(assignment)}
//               >
//                 <div className="flex items-start justify-between gap-4">
//                   <div className="flex-1">
//                     <div className="flex items-center gap-2 mb-2">
//                       <h3 className="font-semibold text-slate-900">{assignment.title}</h3>
//                       <Badge status={assignment.status} />
//                       <span className="text-xs text-slate-500">{assignment.type}</span>
//                     </div>
//                     <p className="text-sm text-slate-600 mb-2">{assignment.course}</p>
//                     <p className="text-sm text-slate-500">{assignment.description}</p>
//                   </div>
//                   <div className="text-right">
//                     <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${deadline.color}`}>
//                       <Icon name="clock" className="w-3 h-3" />
//                       {deadline.text}
//                     </div>
//                     {assignment.score !== null && (
//                       <p className="text-lg font-bold text-emerald-600 mt-2">
//                         {assignment.score}%
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </Card>
//             );
//           })
//         )}
//       </div>
//     </div>
//   );
// }


//==================================

import { useNavigate } from "react-router-dom";
import Button from "../../components/student/shared/Button";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState } from "../../components/student/shared/States";

/* No assignments/quizzes endpoint exists in the student API yet, so this page says so
   instead of showing made-up content. Replace the body when the endpoint ships. */
export default function StudentAssignments() {
  const navigate = useNavigate();
  return (
    <div>
      <PageHeader title="Assignments" />
      <EmptyState
        icon="assignment"
        title="Assignments aren't available yet"
        description="Quizzes and assignments will appear here once they're enabled for your campus. For now, your tests are under Assessments."
        action={<Button onClick={() => navigate("/student/assessments")}>Go to assessments</Button>}
      />
    </div>
  );
}
