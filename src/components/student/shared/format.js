/* ------------------------------------------------------------------
   Formatting + mapping helpers shared by every student page.
   Keep all API-shape assumptions here so a backend change is a
   one-file fix.
------------------------------------------------------------------- */

/**
 * The API returns naive timestamps like "2026-12-19T10:40:00" (no zone) and
 * a few zoned ones like "2026-12-19 10:15:02.123456+00:00".
 * Naive values are treated as UTC. If your server stores local time instead,
 * change the single `+ "Z"` line below.
 * Date-only values ("2026-12-18") are parsed as local midnight so they never
 * shift a day.
 */
export function parseApiDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  let s = String(value).trim().replace(" ", "T");
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(`${s}T00:00:00`);
  s = s.replace(/(\.\d{3})\d+/, "$1"); // JS only guarantees millisecond precision
  if (!/(Z|[+-]\d{2}:?\d{2})$/.test(s)) s += "Z"; // <- naive = UTC
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function fmtDate(value, fallback = "—") {
  const d = parseApiDate(value);
  return d
    ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : fallback;
}

export function fmtDateTime(value, fallback = "—") {
  const d = parseApiDate(value);
  return d
    ? `${fmtDate(d)}, ${d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`
    : fallback;
}

export function timeAgo(value) {
  const d = parseApiDate(value);
  if (!d) return "";
  const diff = Math.round((Date.now() - d.getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)} d ago`;
  return fmtDate(d);
}

/** Local YYYY-MM-DD (for <input type="date"> and work-log log_date). */
export function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** 72.5 -> "72.5%", 80 -> "80%", null -> "—" */
export function fmtScore(n, fallback = "—") {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return fallback;
  const v = Number(n);
  return `${Number.isInteger(v) ? v : v.toFixed(1)}%`;
}

export function humanize(s) {
  if (!s) return "";
  const t = String(s).replace(/[_-]+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
}

export function initials(name = "") {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "S"
  );
}

/**
 * Turns an RTK Query error into a readable sentence.
 * Handles FastAPI `{detail: "..."}`, 422 `{detail: [{msg}]}`, and the
 * `{status:false, message}` shape used by PUT /student/profile.
 */
export function getErrorMessage(err, fallback = "Something went wrong. Please try again.") {
  if (!err) return fallback;
  if (err.status === "FETCH_ERROR") {
    return "Can't reach the server. Check your connection and try again.";
  }
  const d = err.data;
  if (typeof d?.detail === "string") return d.detail;
  if (Array.isArray(d?.detail)) {
    const msg = d.detail.map((x) => x?.msg).filter(Boolean).join(", ");
    if (msg) return msg;
  }
  if (typeof d?.detail?.message === "string") return d.detail.message;
  if (typeof d?.message === "string") return d.message;
  return fallback;
}

/** Timeline / activity event type -> icon + filter group. Covers both
 *  /student/timeline types and the dashboard's TEST_* types. */
const EVENT_META = {
  uploaded: { icon: "upload", group: "profile" },
  resume_updated: { icon: "file", group: "profile" },
  assessment_invited: { icon: "assessment", group: "assessments" },
  assessment_completed: { icon: "check", group: "assessments" },
  TEST_REQUEST: { icon: "assessment", group: "assessments" },
  TEST_RESULT: { icon: "check", group: "assessments" },
  training_assigned: { icon: "training", group: "training" },
  training_completed: { icon: "check", group: "training" },
  internship_matched: { icon: "internship", group: "internship" },
  internship_completed: { icon: "check", group: "internship" },
  work_log_submitted: { icon: "worklog", group: "internship" },
  certificate_issued: { icon: "certificate", group: "certificates" },
  consent_granted: { icon: "shield", group: "privacy" },
  consent_revoked: { icon: "lock", group: "privacy" },
};
export function eventMeta(type) {
  return EVENT_META[type] || { icon: "info", group: "other" };
}

export const CERTIFICATE_TYPE_LABEL = {
  training_completion: "Training completion",
};
