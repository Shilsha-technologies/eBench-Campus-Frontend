import { humanize } from "./format";

const TONES = {
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  amber: "bg-amber-50 text-amber-800 ring-amber-600/20",
  blue: "bg-blue-50 text-blue-700 ring-blue-600/20",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
  rose: "bg-rose-50 text-rose-700 ring-rose-600/20",
  slate: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

/* Every status string the API can return, mapped to a tone and a label.
   Keys are normalised (lower-case, spaces/dashes -> underscore). */
const META = {
  // test requests
  pending: ["amber", "Pending"],
  approved: ["emerald", "Approved"],
  rejected: ["rose", "Rejected"],
  sent: ["blue", "Link sent"],
  // assessments
  invited: ["blue", "Invited"],
  completed: ["emerald", "Completed"],
  auto_submitted: ["slate", "Auto-submitted"],
  campus: ["slate", "Campus invite"],
  self_request: ["blue", "Requested by you"],
  // training
  assigned: ["indigo", "Assigned"],
  in_progress: ["blue", "In progress"],
  // internship
  matched: ["indigo", "Matched"],
  onboarded: ["blue", "Onboarded"],
  active: ["emerald", "Active"],
  // consents
  granted: ["emerald", "Granted"],
  revoked: ["slate", "Revoked"],
  not_granted: ["slate", "Not granted"],
  // work logs
  daily: ["slate", "Daily"],
  weekly: ["slate", "Weekly"],
  reviewed: ["emerald", "Reviewed"],
  awaiting_review: ["amber", "Awaiting review"],
  // generic
  failed: ["rose", "Failed"],
  expired: ["slate", "Expired"],
  scheduled: ["indigo", "Scheduled"],
};

export default function Badge({ status, label, tone, className = "" }) {
  const key = String(status ?? "").toLowerCase().replace(/[\s-]+/g, "_");
  const [metaTone, metaLabel] = META[key] || ["slate", humanize(status)];
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${
        TONES[tone || metaTone]
      } ${className}`}
    >
      {label ?? metaLabel}
    </span>
  );
}
