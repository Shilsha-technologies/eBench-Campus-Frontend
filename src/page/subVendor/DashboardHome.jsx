import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { useSubvendorDashboardApiQuery } from "../../redux/services/subvendorApi";

// ── Icon Mappings ──────────────────────────────────────────────────────────────
const statIcons = {
  "Total Candidates": "👥",
  "Tests Sent": "📩",
  "Tests Completed": "✅",
  "Pending Tests": "⏳",
  "Active Plan": "💳",
  "Remaining Credits": "🎯"
};

const statColors = {
  "Total Candidates": { color: "from-blue-500 to-blue-600", light: "bg-blue-50 text-blue-600" },
  "Tests Sent": { color: "from-indigo-500 to-indigo-600", light: "bg-indigo-50 text-indigo-600" },
  "Tests Completed": { color: "from-emerald-500 to-emerald-600", light: "bg-emerald-50 text-emerald-600" },
  "Pending Tests": { color: "from-amber-500 to-amber-600", light: "bg-amber-50 text-amber-600" },
  "Active Plan": { color: "from-purple-500 to-purple-600", light: "bg-purple-50 text-purple-600" },
  "Remaining Credits": { color: "from-rose-500 to-rose-600", light: "bg-rose-50 text-rose-600" }
};


const quickActions = [
  { label: "View Candidate", icon: "👥", color: "bg-blue-600 hover:bg-blue-700", textColor: "text-white", to: '/subvendor/user-management' },
  { label: "View Results", icon: "📊", color: "bg-emerald-600 hover:bg-emerald-700", textColor: "text-white", to: '/subvendor/result-management' },
  { label: "View Profile", icon: "📅", color: "bg-rose-600 hover:bg-rose-700", textColor: "text-white", to: '/subvendor/profile' },
];

// ── Sub-components ─────────────────────────────────────────────────────────
function useDateTime() {
  const [dt, setDt] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setDt(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return dt;
}

function greeting(hour) {
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function Avatar({ initials, size = "md" }) {
  const s = size === "lg" ? "w-14 h-14 text-lg" : size === "sm" ? "w-8 h-8 text-xs" : "w-10 h-10 text-sm";
  return (
    <div className={`${s} rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shrink-0`}>
      {initials}
    </div>
  );
}




function StatCard({ stat }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-200 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl ${stat.light} flex items-center justify-center text-xl shrink-0`}>
        {stat.icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
        <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
      </div>
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div className="mb-4">
      <h2 className="text-base font-semibold text-slate-800">{children}</h2>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────
export default function EmployeeDashboard() {
  const dt = useDateTime();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useSubvendorDashboardApiQuery();


  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-[#F4F9FF] to-[#E6F1FB] font-sans flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#185FA5] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#042C53] font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (isError || !data) {
    return (
      <div className="min-h-screen bg-linear-to-br from-[#F4F9FF] to-[#E6F1FB] font-sans flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-xl">⚠️</span>
          </div>
          <p className="text-[#042C53] font-medium">Error loading dashboard data</p>
          <p className="text-[#378ADD] text-sm mt-2">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  // Extract data from API - completely dynamic with N/A fallbacks
  const employee = data.employee || {};

  // Transform API stats to match our component structure
  const stats = data.stats ? data.stats.map(stat => ({
    label: stat.label || "N/A",
    value: stat.value !== undefined ? stat.value : "N/A",
    icon: statIcons[stat.label] || "📊",
    color: statColors[stat.label]?.color || "from-blue-500 to-blue-600",
    light: statColors[stat.label]?.light || "bg-blue-50 text-blue-600"
  })) : [];

  const performanceData = data.performanceData || [];
  const monthlyTests = data.monthlyTests || [];
  const activities = data.activities || [];
  const assignedSubscription = data.assignedSubscription || [];

  return (
    <div className="min-h-screen bg-linear-to-br from-[#F4F9FF] to-[#E6F1FB] font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&display=swap');
        body, .font-sans { font-family: 'Sora', sans-serif; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .anim { animation: fadeSlideUp 0.4s ease both; }
        .anim-1 { animation-delay: 0.05s; }
        .anim-2 { animation-delay: 0.10s; }
        .anim-3 { animation-delay: 0.15s; }
        .anim-4 { animation-delay: 0.20s; }
        .anim-5 { animation-delay: 0.25s; }
        .anim-6 { animation-delay: 0.30s; }
        .progress-bar { transition: width 1s cubic-bezier(.4,0,.2,1); }
      `}</style>

      <div className="max-w-7xl mx-auto  sm:px-8 lg:px-2  space-y-8">

        {/* ── HEADER ──────────────────────────────────────────── */}
        <div className="anim bg-white rounded-2xl sm:rounded-3xl shadow-lg border border-[#B5D4F4] overflow-hidden">
          <div className="bg-linear-to-r from-[#042C53] to-[#185FA5] px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5">
              {/* Left: Greeting + Employee Info */}
              <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 w-full sm:w-auto">
                <Avatar initials={employee.avatar || "N/A"} size="lg" />
                <div className="min-w-0 flex-1">
                  <p className="text-blue-200 text-[11px] sm:text-xs font-medium mb-0.5">
                    {greeting(dt.getHours())} 👋
                  </p>
                  <h1 className="text-white text-base sm:text-lg lg:text-xl font-bold leading-tight break-words">
                    {employee.name || "N/A"}
                  </h1>
                  <div className="flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-1 mt-1.5">
                    <span className="text-blue-100 text-[11px] sm:text-xs break-all">🪪 {employee.id || "N/A"}</span>
                    <span className="text-blue-100 text-[11px] sm:text-xs break-words">💼 {employee.designation || "N/A"}</span>
                  </div>
                </div>
              </div>

              {/* Right: Company + Time */}
              <div className="flex flex-col items-start sm:items-end gap-2 w-full sm:w-auto">
                <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur rounded-xl px-3 sm:px-4 py-2 w-full sm:w-auto min-w-0">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                    {employee.company ? employee.company.charAt(0) : "N"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-xs sm:text-sm truncate">{employee.company || "N/A"}</p>
                    <p className="text-blue-200 text-[11px] sm:text-xs truncate">📍 {employee.branch || "N/A"}</p>
                  </div>
                </div>
                <div className="text-left sm:text-right w-full sm:w-auto">
                  <p className="text-white font-bold text-base sm:text-lg tabular-nums">
                    {dt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                  </p>
                  <p className="text-blue-200 text-[11px] sm:text-xs">
                    {dt.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 bg-[#F4F9FF]/80">
            <p className="text-xs sm:text-sm font-semibold text-[#042C53] uppercase tracking-wider mb-3 sm:mb-4">
              Quick Actions
            </p>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
              {quickActions.map((a, i) => (
                <button
                  key={i}
                  onClick={() => navigate(a.to)}
                  className={`${a.color} cursor-pointer ${a.textColor} px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center sm:justify-start gap-2 transition-all duration-150 hover:scale-105 active:scale-95 shadow-md w-full sm:w-auto min-w-0`}
                >
                  <span className="shrink-0">{a.icon}</span>
                  <span className="truncate">{a.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── STATS CARDS ─────────────────────────────────────── */}
        <div className="anim anim-1 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {stats.length > 0 ? stats.map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-4 sm:p-5 shadow-lg border border-[#B5D4F4] hover:shadow-xl transition-shadow duration-300 flex items-center gap-3 sm:gap-4 lg:gap-6 min-w-0"
            >
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${s.light} flex items-center justify-center text-lg sm:text-xl shrink-0`}>
                {s.icon}
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl font-bold text-[#042C53] truncate">{s.value}</p>
                <p className="text-[10px] sm:text-xs text-[#378ADD] mt-1 leading-tight break-words">{s.label}</p>
              </div>
            </div>
          )) : (
            <div className="col-span-full bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-[#B5D4F4] text-center">
              <p className="text-[#378ADD] text-xs sm:text-sm">No statistics data available</p>
            </div>
          )}
        </div>

        {/* ── NOTIFICATIONS & ACTIVITY ───────────────────────────── */}
        <div className="anim anim-2 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Notifications Panel */}
          <div className="bg-white rounded-3xl shadow-lg border border-[#B5D4F4] p-8">
            <div className="border-[#B5D4F4]">
              <SectionTitle sub="What happened recently">Recent Activity</SectionTitle>

              <div className="space-y-4 ">
                {activities.length > 0 ? activities.map((a, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`w-10 h-10 ${a.color || "bg-blue-100 text-blue-600"} rounded-full flex items-center justify-center text-sm shrink-0`}>{a.icon || "📊"}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#042C53] font-medium leading-snug">{a.msg || "N/A"}</p>
                      <p className="text-sm text-[#378ADD] mt-1">{a.time || "N/A"}</p>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-8">
                    <p className="text-[#378ADD] text-sm">No recent activities</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats & Info */}
          <div className="space-y-8">
            {/* Performance Overview */}
            {/* <div className="bg-white rounded-3xl shadow-lg border border-[#B5D4F4] p-8">
              <SectionTitle sub="Your performance at a glance">Performance Overview</SectionTitle>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-[#F4F9FF] rounded-2xl">
                  <div className="text-4xl font-bold text-[#185FA5]">87%</div>
                  <div className="text-sm text-[#378ADD] mt-2">Avg Test Score</div>
                </div>
                <div className="text-center p-6 bg-[#E6F1FB] rounded-2xl">
                  <div className="text-4xl font-bold text-[#185FA5]">156</div>
                  <div className="text-sm text-[#378ADD] mt-2">Tests Completed</div>
                </div>
              </div>
            </div> */}

            {/* Recent Achievements */}
            {/* <div className="bg-white rounded-3xl shadow-lg border border-[#B5D4F4] p-8">
              <SectionTitle sub="Your latest accomplishments">Recent Achievements</SectionTitle>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-2xl">
                  <span className="text-3xl">🏆</span>
                  <div>
                    <p className="font-semibold text-[#042C53]">Top Performer</p>
                    <p className="text-sm text-[#378ADD]">Highest completion rate this month</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-2xl">
                  <span className="text-3xl">⭐</span>
                  <div>
                    <p className="font-semibold text-[#042C53]">Perfect Score</p>
                    <p className="text-sm text-[#378ADD]">5 candidates scored 100%</p>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>

        {/* ── CHARTS ROW ──────────────────────────────────────── */}
        <div className="anim anim-3 grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Performance Chart */}
          <div className="bg-white rounded-3xl shadow-lg border border-[#B5D4F4] p-8">
            <SectionTitle sub="Average score per month">Performance Trend</SectionTitle>
            {performanceData.length > 0 ? (
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={performanceData} margin={{ top: 8, right: 16, left: -32, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#B5D4F4" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#378ADD" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#378ADD" }} domain={[60, 100]} />
                  <Tooltip contentStyle={{ fontSize: 13, borderRadius: 12, border: "none", boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }} />
                  <Line type="monotone" dataKey="score" stroke="#185FA5" strokeWidth={3} dot={{ r: 5, fill: "#185FA5" }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-60 flex items-center justify-center">
                <p className="text-[#378ADD] text-sm">No performance data available</p>
              </div>
            )}
          </div>

          {/* Monthly Tests Chart */}
          <div className="bg-white rounded-3xl shadow-lg border border-[#B5D4F4] p-8">
            <SectionTitle sub="Sent vs Completed">Monthly Test Activity</SectionTitle>
            {monthlyTests.length > 0 ? (
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={monthlyTests} margin={{ top: 8, right: 16, left: -32, bottom: 0 }} barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#B5D4F4" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#378ADD" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#378ADD" }} />
                  <Tooltip contentStyle={{ fontSize: 13, borderRadius: 12, border: "none", boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }} />
                  <Bar dataKey="sent" fill="#378ADD" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="completed" fill="#185FA5" radius={[6, 6, 0, 0]} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-60 flex items-center justify-center">
                <p className="text-[#378ADD] text-sm">No monthly test data available</p>
              </div>
            )}
          </div>
        </div>

        {/* ── SUBSCRIPTION SECTION ────────────────────────────── */}
        <div className="anim anim-4 bg-white rounded-3xl shadow-lg border border-[#B5D4F4] overflow-hidden">
          <div className="px-8 pt-8 pb-6 flex items-start justify-between">
            <SectionTitle sub="Admin-assigned country subscriptions">Assigned Subscriptions</SectionTitle>
          </div>
          <div className="px-8 pb-8">
            {/* Country Subscriptions */}
            <div className="mb-8">
              <div className="space-y-3">
                {assignedSubscription.length > 0 ? assignedSubscription.map((subscription, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-3 p-3 sm:p-4 bg-[#F4F9FF] rounded-2xl border border-[#B5D4F4] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 bg-[#185FA5] text-white rounded-full flex items-center justify-center font-bold text-sm sm:text-base">
                        {subscription.country ? subscription.country.charAt(0) : "N"}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-[#042C53] text-sm sm:text-base break-words">
                          {subscription.country || "N/A"}
                        </p>
                        <p className="text-xs sm:text-sm text-[#378ADD] break-words">
                          {subscription.plan || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pl-12 sm:pl-0 sm:flex-col sm:items-end sm:gap-1 text-left sm:text-right shrink-0">
                      <p className="text-xs sm:text-sm font-medium text-[#042C53] whitespace-nowrap">
                        {subscription.credits || "N/A"} credits
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#378ADD] whitespace-nowrap">
                        Valid till {subscription.validTill ? new Date(subscription.validTill).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "N/A"}
                      </p>
                      <span className={`inline-block px-2 py-1 text-[10px] sm:text-xs rounded-full whitespace-nowrap ${subscription.status === "Active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                        }`}>
                        {subscription.status || "N/A"}
                      </span>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-8 px-4">
                    <p className="text-[#378ADD] text-xs sm:text-sm">No assigned subscriptions</p>
                  </div>
                )}
              </div>
            </div>

            {/* Overall Summary */}
            {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
              {[
                // { label: "Total Countries", value: assignedSubscription.length.toString(), icon: "🌍" },
                { label: "Active Plans", value: assignedSubscription.filter(s => s.status === "Active").length.toString(), icon: "✅" },
                {
                  label: "Total Credits", value: assignedSubscription.length > 0 ? assignedSubscription.reduce((sum, s) => {
                    const [used] = (s.credits || "0/0").split('/');
                    return sum + parseInt(used || 0);
                  }, 0).toString() : "0", icon: "🎯"
                },
                {
                  label: "Remaining Credits", value: assignedSubscription.length > 0 ? assignedSubscription.reduce((sum, s) => {
                    const [, remaining] = (s.credits || "0/0").split('/');
                    return sum + parseInt(remaining || 0);
                  }, 0).toString() : "0", icon: "🟢"
                },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-2 p-4 bg-[#F4F9FF] rounded-2xl">
                  <p className="text-sm text-[#378ADD] font-medium">{item.icon} {item.label}</p>
                  <p className="font-bold text-[#042C53] text-lg">{item.value}</p>
                </div>
              ))}
            </div> */}

            {/* Overall Progress */}
            {/* <div className="mt-8">
              <div className="flex justify-between text-sm text-[#378ADD] mb-3">
                <span>Total Credit Usage</span>
                <span className="font-semibold text-[#042C53]">
                  {assignedSubscription.length > 0 ? (() => {
                    const totalUsed = assignedSubscription.reduce((sum, s) => {
                      const [used] = (s.credits || "0/0").split('/');
                      return sum + parseInt(used || 0);
                    }, 0);
                    const totalCredits = assignedSubscription.reduce((sum, s) => {
                      const [, remaining] = (s.credits || "0/0").split('/');
                      return sum + parseInt(remaining || 0);
                    }, 0);
                    return `${totalUsed} / ${totalCredits} used`;
                  })() : "0 / 0 used"}
                </span>
              </div>
              <div className="h-4 bg-[#E6F1FB] rounded-full overflow-hidden">
                <div className="progress-bar h-full rounded-full bg-linear-to-r from-[#185FA5] to-[#378ADD]" style={{
                  width: `${assignedSubscription.length > 0 ? (() => {
                    const totalUsed = assignedSubscription.reduce((sum, s) => {
                      const [used] = (s.credits || "0/0").split('/');
                      return sum + parseInt(used || 0);
                    }, 0);
                    const totalCredits = assignedSubscription.reduce((sum, s) => {
                      const [, remaining] = (s.credits || "0/0").split('/');
                      return sum + parseInt(remaining || 0);
                    }, 0);
                    return totalCredits > 0 ? (totalUsed / totalCredits * 100) : 0;
                  })() : 0}%`
                }} />
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-[#378ADD]">
                  {assignedSubscription.length > 0 ? (() => {
                    const totalUsed = assignedSubscription.reduce((sum, s) => {
                      const [used] = (s.credits || "0/0").split('/');
                      return sum + parseInt(used || 0);
                    }, 0);
                    const totalCredits = assignedSubscription.reduce((sum, s) => {
                      const [, remaining] = (s.credits || "0/0").split('/');
                      return sum + parseInt(remaining || 0);
                    }, 0);
                    return totalCredits > 0 ? `${(totalUsed / totalCredits * 100).toFixed(1)}% used` : '0% used';
                  })() : '0% used'}
                </span>
                <span className="text-amber-600 font-medium">
                  {assignedSubscription.length > 0 ? (() => {
                    const remainingCredits = assignedSubscription.reduce((sum, s) => {
                      const [, remaining] = (s.credits || "0/0").split('/');
                      return sum + parseInt(remaining || 0);
                    }, 0);
                    return remainingCredits > 0 ? `⚠️ ${remainingCredits} credits remaining` : '⚠️ No credits remaining';
                  })() : '⚠️ No credits remaining'}
                </span>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}