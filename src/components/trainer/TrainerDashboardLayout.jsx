// src/components/trainer/TrainerDashboardLayout.jsx
import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Icon from "../student/shared/Icon";
import { initials } from "../student/shared/format";
import useMentorAuth from "../mentor/useMentorAuth";
import { appPath } from "../../libs/appPath";
import {
  useStaffProfileQuery,
  useStaffLogoutMutation,
  useTrainerDashboardQuery,
} from "../../redux/services/trainingApi";

const NAV = [
  {
    label: "Overview",
    items: [{ id: "dashboard", label: "Dashboard", icon: "dashboard" }],
  },
  {
    label: "Training",
    items: [
      { id: "batches", label: "Batches", icon: "internship" },
      { id: "sessions", label: "Sessions", icon: "worklog" },
      { id: "attendance", label: "Attendance", icon: "worklog" },
      { id: "materials", label: "Materials", icon: "assessment" },
      { id: "assignments", label: "Assignments", icon: "profile" },
    ],
  },
  {
    label: "Account",
    items: [
      { id: "profile", label: "Profile", icon: "profile" },
      { id: "settings", label: "Settings", icon: "settings" },
    ],
  },
];

const ALL_ITEMS = NAV.flatMap((g) => g.items);
const TITLES = {
  batches: "Batches",
  sessions: "Sessions",
  attendance: "Attendance",
  materials: "Materials",
  assignments: "Assignments",
};

export default function TrainerDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { data: profileRes } = useStaffProfileQuery();
  const { data: dashRes } = useTrainerDashboardQuery();
  const fallback = useMentorAuth();
  const [staffLogout] = useStaffLogoutMutation();

  const staff = profileRes?.profile ?? null;
  const name = staff?.name || fallback.name || "Trainer";
  const email = staff?.email || fallback.email || "";
  const staffId = staff?.id || fallback.id || "";
  const role = staff?.staff_type
    ? staff.staff_type[0].toUpperCase() + staff.staff_type.slice(1)
    : "Trainer";

  const activeBatches = dashRes?.summary?.active_batches;

  const currentId = ALL_ITEMS.find((i) =>
    pathname.includes(`/trainer/${i.id}`)
  )?.id;
  const title =
    ALL_ITEMS.find((i) => i.id === currentId)?.label ||
    TITLES[pathname.split("/trainer/")[1]?.split("/")[0]] ||
    "Dashboard";

  useEffect(() => {
    setSidebarOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) =>
      !menuRef.current?.contains(e.target) && setMenuOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  const handleLogout = async () => {
    try {
      await staffLogout().unwrap();
    } catch {
      /* ignore */
    }
    localStorage.clear();
    sessionStorage.clear();
    toast.success("Signed out");
    setTimeout(() => window.location.replace(appPath("/login")), 400);
  };

  return (
    <div
      className="min-h-screen bg-[#F4F8FD] flex text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap'); .scrollbar-custom::-webkit-scrollbar { width: 6px; } .scrollbar-custom::-webkit-scrollbar-track { background: transparent; } .scrollbar-custom::-webkit-scrollbar-thumb { background: rgba(111, 148, 186, 0.3); border-radius: 3px; } .scrollbar-custom::-webkit-scrollbar-thumb:hover { background: rgba(111, 148, 186, 0.5); }`}</style>
      <a
        href="#trainer-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:bg-white focus:px-3 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#0F2744]/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        aria-label="Trainer navigation"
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
            <p className="text-xs text-[#94B8D8]">Trainer portal</p>
          </div>
        </div>

        <nav className="flex-1 px-3 pb-4 overflow-y-auto scrollbar-custom">
          {NAV.map((group) => (
            <div key={group.label} className="mt-4 first:mt-1">
              <p className="px-3 mb-1.5 text-xs text-[#6F94BA]">{group.label}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.id}
                    to={`/trainer/${item.id}`}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7FFF] ${
                        isActive
                          ? "bg-white/12 text-white"
                          : "text-[#B7CEE6] hover:bg-white/6 hover:text-white"
                      }`
                    }
                  >
                    <Icon
                      name={item.icon}
                      className="w-[18px] h-[18px] shrink-0"
                    />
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
              <p className="text-xs text-[#94B8D8] truncate">
                {staffId || email}
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <header className="sticky top-0 z-20 bg-white/85 backdrop-blur border-b border-[#E2EDF8] px-4 h-16 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="p-2 -ml-2 rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <Icon name="menu" className="w-5 h-5" />
          </button>

          <h2 className="text-base font-semibold flex-1 truncate">{title}</h2>

          {activeBatches !== undefined && (
            <button
              onClick={() => navigate("/trainer/batches")}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EAF3FF] text-[#1F6FEA] text-sm font-medium hover:bg-[#DCEBFF] transition-colors"
              title="Active batches assigned to you"
            >
              <Icon name="internship" className="w-4 h-4" />
              {activeBatches} {activeBatches === 1 ? "batch" : "batches"}
            </button>
          )}

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="hidden sm:flex items-center gap-3 px-3 py-2 rounded-xl bg-white border border-[#E2EDF8] shadow-sm hover:shadow-md hover:border-[#2B7FFF]/30 transition-all"
            >
              <div className="w-9 h-9 rounded-full bg-linear-to-br from-[#2B7FFF] to-[#1E5ACC] text-white text-sm font-bold flex items-center justify-center shadow-sm">
                {initials(name)}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-slate-900 leading-tight">
                  {name}
                </p>
                <p className="text-xs text-slate-500 truncate max-w-[140px]">
                  {email}
                </p>
              </div>
              <Icon name="chevronDown" className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="sm:hidden flex items-center gap-2 p-1 rounded-full hover:bg-slate-100"
            >
              <span className="w-9 h-9 rounded-full bg-[#2B7FFF] text-white text-sm font-bold flex items-center justify-center">
                {initials(name)}
              </span>
              <span className="sr-only">Account menu</span>
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-[#E2EDF8] py-2 z-50"
              >
                <div className="px-4 py-3 border-b border-[#EEF3F9]">
                  <p className="font-semibold truncate">{name}</p>
                  <p className="text-xs text-slate-500 truncate">{email}</p>
                  <p className="text-[10px] text-[#2B7FFF] font-medium uppercase tracking-wide">
                    {role}
                  </p>
                </div>
                {[
                  ["profile", "Profile", "profile"],
                  ["settings", "Settings", "settings"],
                ].map(([id, label, icon]) => (
                  <button
                    key={id}
                    role="menuitem"
                    onClick={() => navigate(`/trainer/${id}`)}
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

        <main id="trainer-main" className="flex-1 p-4 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}