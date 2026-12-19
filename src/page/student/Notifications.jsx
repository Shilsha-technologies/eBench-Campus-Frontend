// import { useState } from "react";
// import Card from "../../components/student/shared/Card";
// import Badge from "../../components/student/shared/Badge";
// import Button from "../../components/student/shared/Button";
// import Icon from "../../components/student/shared/Icon";
// import toast from "react-hot-toast";

// export default function StudentNotifications() {
//   const [filter, setFilter] = useState("all");
//   const [notifications, setNotifications] = useState([
//     {
//       id: 1,
//       type: "assessment",
//       title: "Assessment Results Available",
//       message: "Your results for Screening Assessment - Technical are now available. You scored 78%.",
//       read: false,
//       date: "2 hours ago",
//       action: "View Results",
//       actionLink: "/student/results",
//     },
//     {
//       id: 2,
//       type: "training",
//       title: "New Training Assigned",
//       message: "You have been assigned to the 'Interview Preparation' training program. Start learning today!",
//       read: false,
//       date: "5 hours ago",
//       action: "View Training",
//       actionLink: "/student/training",
//     },
//     {
//       id: 3,
//       type: "assessment",
//       title: "Assessment Reminder",
//       message: "AI Video Interview is scheduled for April 15, 2026 at 3:00 PM. Make sure to test your camera and microphone.",
//       read: true,
//       date: "1 day ago",
//       action: null,
//       actionLink: null,
//     },
//     {
//       id: 4,
//       type: "training",
//       title: "Live Class Tomorrow",
//       message: "Join the live class for 'React.js Fundamentals' tomorrow at 3:00 PM IST. Topic: Advanced Hooks.",
//       read: true,
//       date: "1 day ago",
//       action: "Join Class",
//       actionLink: "/student/training",
//     },
//     {
//       id: 5,
//       type: "assignment",
//       title: "Assignment Deadline",
//       message: "React Component Assignment is due on April 20, 2026. Submit before the deadline.",
//       read: false,
//       date: "2 days ago",
//       action: "View Assignment",
//       actionLink: "/student/assignments",
//     },
//     {
//       id: 6,
//       type: "internship",
//       title: "Mentor Feedback",
//       message: "Your mentor has provided feedback on your recent work log submission. Check it out!",
//       read: true,
//       date: "3 days ago",
//       action: "View Feedback",
//       actionLink: "/student/worklogs",
//     },
//     {
//       id: 7,
//       type: "certificate",
//       title: "Certificate Issued",
//       message: "Congratulations! You have earned the 'Effective Communication Skills' certificate.",
//       read: true,
//       date: "1 week ago",
//       action: "View Certificate",
//       actionLink: "/student/certificates",
//     },
//     {
//       id: 8,
//       type: "internship",
//       title: "Internship Assignment",
//       message: "You have been assigned to Software Development Internship at TechCorp India. Start date: April 1, 2026.",
//       read: true,
//       date: "2 weeks ago",
//       action: "View Details",
//       actionLink: "/student/internship",
//     },
//   ]);

//   const filteredNotifications = notifications.filter((notif) => {
//     if (filter === "all") return true;
//     if (filter === "unread") return !notif.read;
//     if (filter === "read") return notif.read;
//     return true;
//   });

//   const markAsRead = (id) => {
//     setNotifications((prev) =>
//       prev.map((notif) =>
//         notif.id === id ? { ...notif, read: true } : notif
//       )
//     );
//   };

//   const markAllAsRead = () => {
//     setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
//     toast.success("All notifications marked as read");
//   };

//   const deleteNotification = (id) => {
//     setNotifications((prev) => prev.filter((notif) => notif.id !== id));
//     toast.success("Notification deleted");
//   };

//   const getNotificationIcon = (type) => {
//     switch (type) {
//       case "assessment":
//         return { icon: "assessment", color: "bg-indigo-100 text-indigo-600" };
//       case "training":
//         return { icon: "training", color: "bg-emerald-100 text-emerald-600" };
//       case "assignment":
//         return { icon: "assignment", color: "bg-amber-100 text-amber-600" };
//       case "internship":
//         return { icon: "internship", color: "bg-purple-100 text-purple-600" };
//       case "certificate":
//         return { icon: "certificate", color: "bg-blue-100 text-blue-600" };
//       default:
//         return { icon: "notification", color: "bg-slate-100 text-slate-600" };
//     }
//   };

//   const unreadCount = notifications.filter((n) => !n.read).length;

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
//           <p className="text-slate-500 mt-1">
//             Stay updated with your assessments, training, and internship activities
//           </p>
//         </div>
//         {unreadCount > 0 && (
//           <Button variant="outline" onClick={markAllAsRead}>
//             Mark All as Read
//           </Button>
//         )}
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
//               <Icon name="notification" className="w-5 h-5 text-indigo-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">{notifications.length}</p>
//               <p className="text-xs text-slate-500">Total</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
//               <Icon name="notification" className="w-5 h-5 text-amber-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">{unreadCount}</p>
//               <p className="text-xs text-slate-500">Unread</p>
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
//                 {notifications.filter((n) => n.read).length}
//               </p>
//               <p className="text-xs text-slate-500">Read</p>
//             </div>
//           </div>
//         </Card>
//       </div>

//       {/* Filter */}
//       <div className="flex gap-2">
//         {["all", "unread", "read"].map((status) => (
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

//       {/* Notifications List */}
//       <div className="space-y-3">
//         {filteredNotifications.length === 0 ? (
//           <Card className="p-8 text-center text-slate-500">
//             No notifications found
//           </Card>
//         ) : (
//           filteredNotifications.map((notification) => {
//             const { icon, color } = getNotificationIcon(notification.type);
//             return (
//               <Card
//                 key={notification.id}
//                 className={`p-5 hover:shadow-md transition-shadow ${
//                   !notification.read ? "bg-indigo-50 border-indigo-200" : ""
//                 }`}
//               >
//                 <div className="flex items-start gap-4">
//                   <div
//                     className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}
//                   >
//                     <Icon name={icon} className="w-5 h-5" />
//                   </div>
//                   <div className="flex-1">
//                     <div className="flex items-start justify-between gap-2">
//                       <div className="flex-1">
//                         <div className="flex items-center gap-2 mb-1">
//                           <h4 className="font-medium text-slate-900">
//                             {notification.title}
//                           </h4>
//                           {!notification.read && (
//                             <span className="w-2 h-2 bg-indigo-600 rounded-full" />
//                           )}
//                         </div>
//                         <p className="text-sm text-slate-600">
//                           {notification.message}
//                         </p>
//                         <p className="text-xs text-slate-400 mt-2">
//                           {notification.date}
//                         </p>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         {notification.action && (
//                           <Button variant="outline" size="sm">
//                             {notification.action}
//                           </Button>
//                         )}
//                         <button
//                           onClick={() => deleteNotification(notification.id)}
//                           className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600"
//                         >
//                           <Icon name="close" className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </Card>
//             );
//           })
//         )}
//       </div>

//       {/* Notification Preferences */}
//       <Card className="p-5">
//         <h3 className="font-semibold text-slate-900 mb-4">Notification Preferences</h3>
//         <div className="space-y-3">
//           {[
//             "Assessment invitations and reminders",
//             "Training assignments and updates",
//             "Assignment deadlines",
//             "Internship updates and mentor feedback",
//             "Certificate issuance",
//           ].map((pref, index) => (
//             <div key={index} className="flex items-center justify-between py-2">
//               <span className="text-sm text-slate-700">{pref}</span>
//               <label className="relative inline-flex items-center cursor-pointer">
//                 <input type="checkbox" defaultChecked className="sr-only peer" />
//                 <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
//               </label>
//             </div>
//           ))}
//         </div>
//       </Card>
//     </div>
//   );
// }


//============================================

import { useState } from "react";
import Card from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import Tabs from "../../components/student/shared/Tabs";
import PageHeader from "../../components/student/shared/PageHeader";
import Timeline from "../../components/student/shared/Timeline";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { eventMeta, fmtDate, fmtDateTime, parseApiDate } from "../../components/student/shared/format";
import { useGetStudentTimelineQuery } from "../../redux/services/studentApi";

const PAGE = 30;
const MAX = 300; // API clamps limit to 1..300
const GROUPS = [
  ["all", "All"],
  ["assessments", "Assessments"],
  ["training", "Training"],
  ["internship", "Internship"],
  ["certificates", "Certificates"],
  ["privacy", "Consent"],
  ["profile", "Profile"],
];

function dayLabel(value) {
  const d = parseApiDate(value);
  if (!d) return "Earlier";
  const start = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((start(new Date()) - start(d)) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return fmtDate(d);
}

/** "Activity" — the API has no notifications feed, so this page shows /student/timeline. */
export default function StudentActivity() {
  const [limit, setLimit] = useState(PAGE);
  const [group, setGroup] = useState("all");
  const q = useGetStudentTimelineQuery(limit);

  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const events = q.data?.timeline ?? [];
  const shown = events.filter((e) => group === "all" || eventMeta(e.type).group === group);
  const hasMore = events.length >= limit && limit < MAX; // a full page means there may be more

  const byDay = shown.reduce((acc, e) => {
    const k = dayLabel(e.time);
    (acc[k] ||= []).push(e);
    return acc;
  }, {});

  return (
    <div>
      <PageHeader title="Activity" description="Everything that's happened on your account, newest first." />

      <Tabs className="mb-6" value={group} onChange={setGroup} tabs={GROUPS.map(([id, label]) => ({ id, label }))} />

      {shown.length === 0 ? (
        <EmptyState
          icon="clock"
          title={group === "all" ? "No activity yet" : "Nothing here yet"}
          description={group === "all" ? "Uploads, tests, training and consent changes will show up as they happen." : "Try another filter, or load older activity."}
          action={hasMore ? <Button variant="secondary" loading={q.isFetching} onClick={() => setLimit((l) => Math.min(l + PAGE, MAX))}>Load older activity</Button> : null}
        />
      ) : (
        <div className="space-y-6">
          {Object.entries(byDay).map(([day, list]) => (
            <section key={day}>
              <h2 className="text-sm font-semibold text-slate-500 mb-3">{day}</h2>
              <Card className="p-5">
                <Timeline
                  items={list.map((e, i) => ({
                    id: `${e.time}-${i}`,
                    icon: eventMeta(e.type).icon,
                    title: e.title,
                    time: fmtDateTime(e.time),
                  }))}
                />
              </Card>
            </section>
          ))}
          {hasMore && (
            <div className="text-center">
              <Button variant="secondary" loading={q.isFetching} onClick={() => setLimit((l) => Math.min(l + PAGE, MAX))}>
                Load older activity
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
