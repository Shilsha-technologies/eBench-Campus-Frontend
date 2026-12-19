// import { useState } from "react";
// import { Outlet, useNavigate, useLocation } from "react-router-dom";
// import toast from "react-hot-toast";
// import Icon from "./shared/Icon";

// const NAV_ITEMS = [
//   { id: "dashboard", label: "Student Dashboard", icon: "dashboard" },
//   { id: "profile", label: "My Profile", icon: "profile" },
//   { id: "assessments", label: "Assessments", icon: "assessment" },
//   { id: "training", label: "My Training", icon: "training" },
//   { id: "assignments", label: "Assignments & Quizzes", icon: "assignment" },
//   { id: "internship", label: "My Internship", icon: "internship" },
//   { id: "worklogs", label: "Work Logs", icon: "worklog" },
//   { id: "certificates", label: "Certificates", icon: "certificate" },
//   { id: "progress", label: "My Progress", icon: "progress" },
//   { id: "privacy", label: "Consent & Privacy", icon: "privacy" },
//   { id: "notifications", label: "Notifications", icon: "notification" },
//   { id: "settings", label: "Settings", icon: "settings" },
// ];

// export default function StudentDashboardLayout() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [searchOpen, setSearchOpen] = useState(false);
//   const [notificationOpen, setNotificationOpen] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Get current page from location
//   const getCurrentPage = () => {
//     const path = location.pathname;
//     for (const item of NAV_ITEMS) {
//       if (path.includes(`/student/${item.id}`)) return item.id;
//     }
//     return "dashboard";
//   };

//   const currentPage = getCurrentPage();

//   // Mock student data
//   const student = {
//     name: "Aryan Mehta",
//     email: "aryan.mehta@gmail.com",
//     studentId: "STU2024001",
//     department: "Computer Science",
//     degree: "B.Tech",
//     year: "3rd Year",
//     profileCompletePercentage: 80,
//     avatar: null,
//   };

//   const handleNavigation = (page) => {
//     navigate(`/student/${page}`);
//     setSidebarOpen(false);
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     toast.success("Logged out successfully");
//     setTimeout(() => {
//       navigate("/login");
//     }, 500);
//   };

//   const getGreeting = () => {
//     const hour = new Date().getHours();
//     if (hour < 12) return "Good morning";
//     if (hour < 17) return "Good afternoon";
//     return "Good evening";
//   };

//   const getPageTitle = () => {
//     const item = NAV_ITEMS.find((i) => i.id === currentPage);
//     return item ? item.label : "Dashboard";
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex font-sans">
//       {/* Sidebar Overlay (mobile) */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/40 z-30 lg:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* ── SIDEBAR ── */}
//       <aside
//         className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-40 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         {/* Logo */}
//         <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
//           <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center flex-shrink-0">
//             <Icon name="dashboard" className="w-5 h-5 text-white" />
//           </div>
//           <div>
//             <p className="text-lg font-bold text-slate-800 leading-tight">eBench</p>
//             <p className="text-xs text-slate-400">Student Portal</p>
//           </div>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
//           {NAV_ITEMS.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => handleNavigation(item.id)}
//               className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
//                 currentPage === item.id
//                   ? "bg-indigo-50 text-indigo-700"
//                   : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
//               }`}
//             >
//               <Icon name={item.icon} className="w-5 h-5 flex-shrink-0" />
//               {item.label}
//             </button>
//           ))}
//         </nav>

//         {/* User Profile Summary */}
//         <div className="px-4 py-4 border-t border-slate-100">
//           <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
//             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
//               {student.name
//                 .split(" ")
//                 .map((n) => n[0])
//                 .join("")
//                 .slice(0, 2)}
//             </div>
//             <div className="flex-1 min-w-0">
//               <p className="text-sm font-semibold text-slate-800 truncate">
//                 {student.name}
//               </p>
//               <p className="text-xs text-slate-500">{student.studentId}</p>
//             </div>
//           </div>
//         </div>
//       </aside>

//       {/* ── MAIN CONTENT ── */}
//       <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
//         {/* Top Navigation */}
//         <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200 px-4 lg:px-6 py-4">
//           <div className="flex items-center gap-4">
//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setSidebarOpen(true)}
//               className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 lg:hidden"
//             >
//               <Icon name="menu" className="w-5 h-5" />
//             </button>

//             {/* Welcome Message */}
//             <div className="flex-1">
//               <p className="text-sm text-slate-500">
//                 {getGreeting()}, {student.name.split(" ")[0]} 👋
//               </p>
//               <p className="text-lg font-semibold text-slate-900">{getPageTitle()}</p>
//             </div>

//             {/* Search */}
//             <div className="hidden md:flex flex-1 max-w-md mx-8">
//               <div className="relative w-full">
//                 <Icon
//                   name="search"
//                   className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   className="w-full pl-10 pr-4 py-2 bg-slate-100 border border-transparent rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
//                 />
//               </div>
//             </div>

//             {/* Notification Bell */}
//             <div className="relative">
//               <button
//                 onClick={() => setNotificationOpen(!notificationOpen)}
//                 className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 relative"
//               >
//                 <Icon name="notification" className="w-5 h-5" />
//                 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
//               </button>

//               {/* Notification Dropdown */}
//               {notificationOpen && (
//                 <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-200 p-4 z-50">
//                   <div className="flex items-center justify-between mb-3">
//                     <p className="font-semibold text-slate-900">Notifications</p>
//                     <button className="text-xs text-indigo-600 hover:underline">
//                       Mark all as read
//                     </button>
//                   </div>
//                   <div className="space-y-3">
//                     {[
//                       { title: "Assessment results available", time: "2 hours ago" },
//                       { title: "New training assigned", time: "1 day ago" },
//                       { title: "Internship mentor feedback", time: "2 days ago" },
//                     ].map((notif, i) => (
//                       <div
//                         key={i}
//                         className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer"
//                       >
//                         <p className="text-sm text-slate-700">{notif.title}</p>
//                         <p className="text-xs text-slate-400 mt-1">{notif.time}</p>
//                       </div>
//                     ))}
//                   </div>
//                   <button
//                     onClick={() => handleNavigation("notifications")}
//                     className="w-full mt-3 text-center text-sm text-indigo-600 hover:underline"
//                   >
//                     View all notifications
//                   </button>
//                 </div>
//               )}
//             </div>

//             {/* Profile Avatar */}
//             <div className="relative">
//               <button
//                 onClick={() => setProfileOpen(!profileOpen)}
//                 className="flex items-center gap-2 p-1 rounded-lg hover:bg-slate-100"
//               >
//                 <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
//                   {student.name
//                     .split(" ")
//                     .map((n) => n[0])
//                     .join("")
//                     .slice(0, 2)}
//                 </div>
//                 <Icon name="chevronRight" className="w-4 h-4 text-slate-400" />
//               </button>

//               {/* Profile Dropdown */}
//               {profileOpen && (
//                 <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50">
//                   <div className="px-4 py-3 border-b border-slate-100">
//                     <p className="font-semibold text-slate-900">{student.name}</p>
//                     <p className="text-xs text-slate-500">{student.email}</p>
//                   </div>
//                   <button
//                     onClick={() => handleNavigation("profile")}
//                     className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
//                   >
//                     <Icon name="profile" className="w-4 h-4" />
//                     My Profile
//                   </button>
//                   <button
//                     onClick={() => handleNavigation("settings")}
//                     className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
//                   >
//                     <Icon name="settings" className="w-4 h-4" />
//                     Settings
//                   </button>
//                   <div className="border-t border-slate-100 mt-2 pt-2">
//                     <button
//                       onClick={handleLogout}
//                       className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
//                     >
//                       <Icon name="logout" className="w-4 h-4" />
//                       Logout
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Breadcrumb */}
//           <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
//             <span className="hover:text-indigo-600 cursor-pointer">Student</span>
//             <Icon name="chevronRight" className="w-3 h-3" />
//             <span className="text-slate-900 font-medium capitalize">
//               {currentPage}
//             </span>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }


//====================================

import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Icon from "./shared/Icon";
import { initials } from "./shared/format";
import useStudentAuth from "./shared/useStudentAuth";
import { appPath } from "../../libs/appPath";
import {
  useGetStudentDashboardQuery,
  useGetStudentDetailsQuery,
} from "../../redux/services/studentApi";

const NAV = [
  { label: "Overview", items: [{ id: "dashboard", label: "Dashboard", icon: "dashboard" }] },
  {
    label: "Your journey",
    items: [
      { id: "assessments", label: "Assessments", icon: "assessment" },
      { id: "training", label: "Training", icon: "training" },
      { id: "internship", label: "Internship", icon: "internship" },
      { id: "worklogs", label: "Work logs", icon: "worklog" },
      { id: "certificates", label: "Certificates", icon: "certificate" },
      { id: "progress", label: "My journey", icon: "progress" },
    ],
  },
  {
    label: "Account",
    items: [
      { id: "profile", label: "Profile", icon: "profile" },
      { id: "privacy", label: "Consent & privacy", icon: "privacy" },
      { id: "notifications", label: "Activity", icon: "clock" },
      { id: "settings", label: "Settings", icon: "settings" },
    ],
  },
];
const ALL_ITEMS = NAV.flatMap((g) => g.items);
const TITLES = { assignments: "Assignments" };

export default function StudentDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Both queries are shared with the pages (same RTK cache entry), so this costs no extra requests.
  const { data: me } = useGetStudentDetailsQuery();
  const { data: dash } = useGetStudentDashboardQuery();
  const fallback = useStudentAuth();

  const student = me?.student;
  const name = student?.name || fallback.name || "Student";
  const email = student?.email || fallback.email || "";
  const studentId = student?.student_id;
  const credits = dash?.data?.credits?.remaining;

  const currentId = ALL_ITEMS.find((i) => pathname.includes(`/student/${i.id}`))?.id;
  const title =
    ALL_ITEMS.find((i) => i.id === currentId)?.label ||
    TITLES[pathname.split("/student/")[1]?.split("/")[0]] ||
    "Dashboard";

  useEffect(() => {
    setSidebarOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => !menuRef.current?.contains(e.target) && setMenuOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    toast.success("Signed out");
    // A full reload also wipes the Redux + RTK Query cache, so the next
    // student to log in on this browser never sees the previous one's data.
    setTimeout(() => window.location.replace(appPath("/login")), 400);
  };

  return (
    <div className="min-h-screen bg-[#F4F8FD] flex text-[#0F2744]" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>
      <a href="#student-main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:px-3 focus:py-2 focus:rounded-lg">
        Skip to content
      </a>

      {sidebarOpen && <div className="fixed inset-0 bg-[#0F2744]/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* ── Sidebar ── */}
      <aside
        aria-label="Student navigation"
        className={`fixed top-0 left-0 h-full w-64 bg-linear-to-b from-[#0F2744] to-[#16355E] z-40 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-5 py-5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2B7FFF] flex items-center justify-center shrink-0">
            <Icon name="training" className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-base font-bold text-white leading-tight">eBench</p>
            <p className="text-xs text-[#94B8D8]">Student portal</p>
          </div>
        </div>

        <nav className="flex-1 px-3 pb-4 overflow-y-auto">
          {NAV.map((group) => (
            <div key={group.label} className="mt-4 first:mt-1">
              <p className="px-3 mb-1.5 text-xs text-[#6F94BA]">{group.label}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.id}
                    to={`/student/${item.id}`}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7FFF] ${
                        isActive ? "bg-white/12 text-white" : "text-[#B7CEE6] hover:bg-white/6 hover:text-white"
                      }`
                    }
                  >
                    <Icon name={item.icon} className="w-[18px] h-[18px] shrink-0" />
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-white/6">
            <div className="w-9 h-9 rounded-full bg-[#2B7FFF] text-white text-sm font-bold flex items-center justify-center shrink-0">
              {initials(name)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{name}</p>
              <p className="text-xs text-[#94B8D8] truncate">{studentId || email}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <header className="sticky top-0 z-20 bg-white/85 backdrop-blur border-b border-[#E2EDF8] px-4 lg:px-8 h-16 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="p-2 -ml-2 rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <Icon name="menu" className="w-5 h-5" />
          </button>

          <h2 className="text-base font-semibold flex-1 truncate">{title}</h2>

          {credits !== undefined && (
            <button
              onClick={() => navigate("/student/assessments?tab=request")}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EAF3FF] text-[#1F6FEA] text-sm font-medium hover:bg-[#DCEBFF] transition-colors"
              title="Credits are used when you request a test"
            >
              <Icon name="credits" className="w-4 h-4" />
              {credits} {credits === 1 ? "credit" : "credits"}
            </button>
          )}

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100"
            >
              <span className="w-9 h-9 rounded-full bg-[#2B7FFF] text-white text-sm font-bold flex items-center justify-center">
                {initials(name)}
              </span>
              <span className="sr-only">Account menu</span>
            </button>

            {menuOpen && (
              <div role="menu" className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-lg border border-[#E2EDF8] py-2 z-50">
                <div className="px-4 py-3 border-b border-[#EEF3F9]">
                  <p className="font-semibold truncate">{name}</p>
                  <p className="text-xs text-slate-500 truncate">{email}</p>
                </div>
                {[
                  ["profile", "Profile", "profile"],
                  ["settings", "Settings", "settings"],
                ].map(([id, label, icon]) => (
                  <button
                    key={id}
                    role="menuitem"
                    onClick={() => navigate(`/student/${id}`)}
                    className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Icon name={icon} className="w-4 h-4" /> {label}
                  </button>
                ))}
                <div className="border-t border-[#EEF3F9] mt-2 pt-2">
                  <button
                    role="menuitem"
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                  >
                    <Icon name="logout" className="w-4 h-4" /> Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        <main id="student-main" className="flex-1 p-4 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
