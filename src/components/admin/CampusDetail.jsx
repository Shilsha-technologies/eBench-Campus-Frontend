import { useParams } from "react-router-dom";
import { useGetCampusDetailsQuery, useGetRecentActivitySubvendorsQuery, useGetVendorCandidatesQuery, useGetVendorSubvendorsQuery } from "../../redux/services/adminApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pagination } from "../../page/vendor/user/UserManagement";
import { Loader } from "lucide-react";

const PAGE_LIMIT = 10;

// ─── Helper utils ────────────────────────────────────────────────────────────
function getInitials(name = "") {
  if (!name || typeof name !== 'string') return "NA";
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0]?.toUpperCase())
    .slice(0, 2)
    .join("");
}

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-orange-100 text-orange-700",
  "bg-pink-100 text-pink-700",
  "bg-cyan-100 text-cyan-700",
];

function avatarColor(index) {
  return AVATAR_COLORS[index % AVATAR_COLORS.length];
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Badge({ variant = "neutral", children }) {
  const variants = {
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border border-amber-200",
    danger: "bg-red-50 text-red-700 border border-red-200",
    info: "bg-blue-50 text-blue-700 border border-blue-200",
    neutral: "bg-gray-100 text-gray-600 border border-gray-200",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${variants[variant]}`}>
      {children}
    </span>
  );
}

function Avatar({ name, index }) {
  return (
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${avatarColor(index)}`}>
      {getInitials(name)}
    </div>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
      <p className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">{label}</p>
      <div className="flex items-end gap-2">
        <span className="text-xl sm:text-2xl font-semibold text-gray-800 truncate">{value}</span>
        {icon && <span className="text-lg mb-0.5 shrink-0">{icon}</span>}
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-3 py-2.5 border-b border-gray-100 last:border-0 text-sm">
      <span className="text-gray-500 shrink-0">{label}</span>
      <span className="font-medium text-gray-800 sm:text-right max-w-full sm:max-w-[60%] break-words">
        {value ?? "-"}
      </span>
    </div>
  );
}

// ─── Tabs ────────────────────────────────────────────────────────────────────
const TABS = [
  { key: "overview", label: "Overview" },
  { key: "students", label: "Students" },
  { key: "staff", label: "SubVendor" },
  { key: "activity", label: "Activity" },
];

// ─── Overview Tab ────────────────────────────────────────────────────────────
function OverviewTab({ vendor }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Left column */}
      <div className="space-y-4 sm:space-y-6">
        <div className="bg-white border border-green-100/15 rounded-2xl overflow-hidden" style={{
          boxShadow: "0 8px 32px rgba(0,0,0,.08), 0 0 0 1px rgba(255,255,255,.5) inset"
        }}>
          <div className="h-1.5 bg-gradient-to-r from-green-500 via-green-600 to-emerald-500 w-full"></div>
          <div className="p-4 sm:p-5">
            <h3 className="text-sm font-bold text-gray-800 mb-2">Campus Details</h3>
            <div>
              <InfoRow label="Campus name" value={vendor?.name ?? "-"} />
              <InfoRow label="University" value={vendor?.university} />
              <InfoRow label="Established" value={vendor?.established} />
              <InfoRow label="Address" value={vendor?.campus_address} />
              <InfoRow label="City / State" value={
                vendor?.city && vendor?.state ? `${vendor.city}, ${vendor.state}` : '-'
              } />
              <InfoRow label="Pincode" value={vendor?.pincode} />
              <InfoRow label="Total students" value={vendor?.total_students ?? 0} />
              <InfoRow label="Contact phone"
                value={
                  vendor?.country_code && vendor?.contact_phone
                    ? `${vendor.country_code} ${vendor.contact_phone}`
                    : "-"
                } />
              <InfoRow
                label="Website"
                value={
                  <a href={vendor.website} target="_blank" rel="noreferrer"
                    className="text-green-600 hover:underline break-all">
                    {vendor?.website}
                  </a>
                }
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-green-100/15 rounded-2xl overflow-hidden" style={{
          boxShadow: "0 8px 32px rgba(0,0,0,.08), 0 0 0 1px rgba(255,255,255,.5) inset"
        }}>
          <div className="h-1.5 bg-gradient-to-r from-green-500 via-green-600 to-emerald-500 w-full"></div>
          <div className="p-4 sm:p-5">
            <h3 className="text-sm font-bold text-gray-800 mb-2">Account Details</h3>
            <div>
              <InfoRow label="Email" value={vendor.email} />
              <InfoRow label="Plan ID" value={`${vendor?.selected_plan_id ?? "-"}`} />
              <InfoRow label="Plan price" value={`${vendor?.selected_plan_price ? "₹" : "-"}`} />
              <InfoRow label="Subscribed" value={<Badge variant="success">{vendor.is_subscribed ? "Yes" : "No"}</Badge>} />
              <InfoRow label="Verified" value={<Badge variant="success">{vendor.is_verified ? "Yes" : "No"}</Badge>} />
              <InfoRow label="Disabled" value={<Badge variant={vendor.is_disabled ? "danger" : "neutral"}>{vendor.is_disabled ? "Yes" : "No"}</Badge>} />
              <InfoRow label="Joined" value={formatDate(vendor.created_at)} />
              <InfoRow label="Last login" value={formatDate(vendor.last_login)} />
            </div>
          </div>
        </div>
      </div>

      {/* Right column */}
      <div className="space-y-4 sm:space-y-6">
        <div className="bg-white border border-green-100/15 rounded-2xl overflow-hidden" style={{
          boxShadow: "0 8px 32px rgba(0,0,0,.08), 0 0 0 1px rgba(255,255,255,.5) inset"
        }}>
          <div className="h-1.5 bg-gradient-to-r from-green-500 via-green-600 to-emerald-500 w-full"></div>
          <div className="p-4 sm:p-5">
            <h3 className="text-sm font-bold text-gray-800 mb-2">Departments</h3>
            <div className="divide-y divide-gray-100">
              {vendor.departmentStats?.map(([name, count, color]) => (
                <div key={name} className="flex items-center gap-3 py-2.5 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
                  <span className="flex-1 text-gray-700 truncate">{name}</span>
                  <span className="font-semibold text-gray-800 shrink-0">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Students Tab ────────────────────────────────────────────────────────────
function StudentsTab() {
  const [search, setSearch] = useState("");
  const [studentsPage, setStudentsPage] = useState(1);
  const { campusId } = useParams();

  const { data: candidatesData, isLoading: candidatesLoading } = useGetVendorCandidatesQuery({
    vendorId: campusId, page: studentsPage, limit: PAGE_LIMIT, search: search
  });

  const candidates = candidatesData?.candidates || [];

  if (candidatesLoading) {
    return (
      <div className="flex items-center justify-center h-32">
        <Loader className="animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Search */}
      <div className="relative mb-4">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search students by name, email, phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-base sm:text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-300 placeholder-gray-400"
        />
      </div>

      {/* Table */}
      <div className="bg-white border border-green-50 rounded-xl overflow-hidden" style={{
        boxShadow: "0 4px 16px rgba(34,197,94,.06)"
      }}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Student", "Email", "Phone", "Branch", "Added by", "Test", "Status"].map((h) => (
                  <th key={h} className="text-left px-3 sm:px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {candidates.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-gray-400 text-sm">
                    No students match your search.
                  </td>
                </tr>
              ) : (
                candidates?.map((c, i) => (
                  <tr key={c._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-3 sm:px-4 py-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar name={c.name} index={i} />
                        <span className="font-medium text-gray-800 capitalize truncate max-w-[160px]" title={c.name}>
                          {c.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-gray-500 max-w-[200px] truncate" title={c.email}>
                      {c.email}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-gray-500 whitespace-nowrap">{c.phone}</td>
                    <td className="px-3 sm:px-4 py-3">
                      <Badge variant="info">{c.branch}</Badge>
                    </td>
                    <td className="px-3 sm:px-4 py-3 capitalize text-gray-600 whitespace-nowrap">{c.addedBy}</td>
                    <td className="px-3 sm:px-4 py-3">
                      {(() => {
                        const status = c?.test_status;
                        const statusMap = {
                          completed: "Completed",
                          pending: "Pending",
                          not_sent: "Not Sent",
                          auto_submitted: "Auto Submitted",
                          expired: "Expired",
                        };
                        const variantMap = {
                          completed: "green",
                          pending: "amber",
                          not_sent: "gray",
                          auto_submitted: "blue",
                          expired: "red",
                        };
                        const label = statusMap[status] || status || "—";
                        const variant = variantMap[status] || "gray";
                        return <Badge variant={variant}>{label}</Badge>;
                      })()}
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <Badge variant={c.status === "active" ? "success" : "danger"}>
                        {c.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {candidates?.length > 0 && (
          <div className="px-3 sm:px-4 py-2.5 bg-gray-50 border-t border-gray-100 text-xs text-gray-400 w-full flex justify-end text-right">
            <Pagination totalPages={candidatesData?.totalPages} page={studentsPage} setPage={setStudentsPage} />
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SubVendor Tab ───────────────────────────────────────────────────────────
function StaffTab() {
  const [search, setSearch] = useState("");
  const { campusId } = useParams();
  const [staffPage, setStaffPage] = useState(1);

  const { data: staffData, isLoading: staffLoading } = useGetVendorSubvendorsQuery({
    vendorId: campusId, page: staffPage, limit: PAGE_LIMIT, search: search
  });
  const staff = staffData?.subvendors || [];
  const staffTotal = staffData?.totalPages || 0;

  if (staffLoading) {
    return (
      <div className="flex items-center justify-center h-32">
        <Loader className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
      <div className="relative p-3 sm:p-4 pb-0">
        <svg className="absolute left-6 sm:left-7 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search subvendors by name, email, phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-base sm:text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-300 placeholder-gray-400"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {["Employee", "Email", "Phone", "Role", "Department", "Joined", "Students added", "Status"].map((h) => (
                <th key={h} className="text-left px-3 sm:px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {staff?.map((s, i) => (
              <tr key={s._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-3 sm:px-4 py-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar name={s.name} index={i} />
                    <span className="font-medium text-gray-800 capitalize truncate max-w-[160px]" title={s?.name}>
                      {s?.name || "-"}
                    </span>
                  </div>
                </td>
                <td className="px-3 sm:px-4 py-3 text-gray-500 max-w-[200px] truncate" title={s?.email}>
                  {s?.email || "-"}
                </td>
                <td className="px-3 sm:px-4 py-3 text-gray-500 whitespace-nowrap">{s.phone}</td>
                <td className="px-3 sm:px-4 py-3">
                  <Badge variant="info">{s?.role}</Badge>
                </td>
                <td className="px-3 sm:px-4 py-3 text-gray-600 truncate max-w-[160px]" title={s.department}>
                  {s.department}
                </td>
                <td className="px-3 sm:px-4 py-3 text-gray-500 whitespace-nowrap">{s.joinDate}</td>
                <td className="px-3 sm:px-4 py-3 text-center font-medium">{s.studentsAdded}</td>
                <td className="px-3 sm:px-4 py-3">
                  <Badge variant={s.status === "active" ? "success" : "danger"}>
                    {s.status}
                  </Badge>
                </td>
              </tr>
            ))}
            {staff?.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-8 text-gray-400 text-sm">
                  No SubVendor Present
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {staff?.length > 0 && (
        <div className="px-3 sm:px-4 py-2.5 bg-gray-50 border-t border-gray-100 text-xs text-gray-400 w-full flex justify-end text-right">
          <Pagination totalPages={staffTotal} page={staffPage} setPage={setStaffPage} />
        </div>
      )}
    </div>
  );
}

// ─── Activity Tab ────────────────────────────────────────────────────────────
function ActivityTab() {
  const { campusId } = useParams();
  const { data: recentActivityData, isLoading: recentActivityLoading } = useGetRecentActivitySubvendorsQuery({ vendorId: campusId });
  const recentActivity = recentActivityData?.recentActivity || [];

  if (recentActivityLoading) {
    return (
      <div className="flex items-center justify-center h-32">
        <Loader className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!recentActivity.length) {
    return (
      <div className="bg-white border border-gray-100 rounded-xl py-10 text-center text-sm text-gray-400">
        No recent activity
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-xl px-3 sm:px-4 divide-y divide-gray-100">
      {recentActivity.map(([title, desc, time, icon], i) => (
        <div key={i} className="flex items-start gap-3 sm:gap-4 py-4">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-base sm:text-lg shrink-0">
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-800 break-words">{title}</p>
            <p className="text-sm text-gray-500 mt-0.5 break-words">{desc}</p>
            <p className="text-xs text-gray-400 mt-1">{time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function VendorDetailPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const { campusId } = useParams();
  const navigate = useNavigate();

  const { data: vendorData, isLoading: vendorLoading, error } = useGetCampusDetailsQuery(campusId);
  const vendor = vendorData?.vendor;
  const stats = vendorData?.statistics;

  const onBack = () => navigate(-1);

  if (vendorLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center px-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Loading vendor details...</p>
        </div>
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Vendor Not Found</h2>
          <p className="text-gray-500 mb-4">The requested vendor does not exist.</p>
          <button
            onClick={onBack}
            className="px-4 py-2 cursor-pointer bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            Back to Vendors
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6">

        {/* Back button */}
        <button
          onClick={onBack}
          className="flex cursor-pointer items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors mb-4 sm:mb-5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          All vendors
        </button>

        {/* ── Vendor Header Card ── */}
        <div className="bg-white border border-green-100/15 rounded-2xl overflow-hidden mb-4 sm:mb-6 shadow-lg" style={{
          boxShadow: "0 8px 32px rgba(0,0,0,.08), 0 0 0 1px rgba(255,255,255,.5) inset"
        }}>
          <div className="h-1.5 bg-gradient-to-r from-green-500 via-green-600 to-emerald-500 w-full"></div>

          {/* Header row */}
         <div className="flex flex-wrap items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 border-b border-green-50">
  {/* Avatar — always shrink-0 so it never collapses */}
  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-green-200 text-green-700 flex items-center justify-center text-lg sm:text-xl font-bold shrink-0">
    {getInitials(vendor?.name)}
  </div>

  {/* Name / subtitle — grows, wraps fully, no truncation */}
  <div className="flex-1 min-w-0">
    <h1
      className="text-base sm:text-lg font-bold text-gray-900 break-words leading-snug"
      title={vendor?.name}
    >
      {vendor?.name || "-"}
    </h1>
    <p className="text-xs sm:text-sm text-gray-500 mt-0.5 break-words">
      {vendor.university} · {vendor.city}, {vendor.state}
    </p>
  </div>

  {/* Badges — full-width row on mobile, inline on sm+ */}
  <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
    {vendor.is_verified && <Badge variant="success">Verified</Badge>}
    {vendor.is_subscribed && <Badge variant="info">Subscribed</Badge>}
    {vendor.is_disabled && <Badge variant="danger">Disabled</Badge>}
  </div>
</div>

          {/* Stats grid — avoid broken divide borders on small screens */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-green-50">
            {[
              { label: "Total students", value: stats?.totalCandidates || 0, icon: "👥" },
              { label: "Tests sent", value: stats?.totalTestSent || 0, icon: "📤" },
              { label: "Tests pending", value: stats?.totalTestPending || 0, icon: "⏳" },
              { label: "Completed", value: stats?.totalTestCompleted || 0, icon: "✅" },
              { label: "SubVendor", value: stats?.totalSubvendors || 0, icon: "🧑‍💼" },
              { label: "Plan credits", value: stats?.subscription_credits || 0, icon: "💳" },
            ].map(({ label, value, icon }) => (
              <div key={label} className="bg-white px-4 sm:px-5 py-3 sm:py-4">
                <p className="text-[10px] sm:text-xs text-gray-400 font-medium uppercase tracking-wide mb-1 truncate">{label}</p>
                <div className="flex items-end gap-1.5">
                  <span className="text-xl sm:text-2xl font-bold text-gray-800 truncate">{value}</span>
                  <span className="text-sm sm:text-base mb-0.5 shrink-0">{icon}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="border-b border-green-100/30 mb-4 sm:mb-6">
          <div className="flex gap-1 -mb-px overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 sm:px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.key
                  ? "border-green-600 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Tab Content ── */}
        {activeTab === "overview" && <OverviewTab vendor={vendor} />}
        {activeTab === "students" && <StudentsTab />}
        {activeTab === "staff" && <StaffTab />}
        {activeTab === "activity" && <ActivityTab />}
      </div>
    </div>
  );
}