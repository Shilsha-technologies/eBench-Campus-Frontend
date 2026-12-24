// src/pages/trainer/trainerHelpers.js
import toast from "react-hot-toast";

/** Normalise RTK Query / Axios-ish errors into a toast string. */
export function toastApiError(err, fallback = "Something went wrong") {
  const msg =
    err?.data?.detail ||
    err?.data?.message ||
    err?.error ||
    err?.message ||
    fallback;
  toast.error(msg);
}

/** Format a datetime string into local display; tolerates null. */
export function fmtDateTime(v) {
  if (!v) return "—";
  const d = new Date(v);
  return isNaN(d) ? "—" : d.toLocaleString();
}

export function fmtDate(v) {
  if (!v) return "—";
  const d = new Date(v);
  return isNaN(d) ? "—" : d.toLocaleDateString();
}

/** Convert a `datetime-local` input value to an ISO string with timezone. */
export function toIsoWithTz(localDateTime) {
  if (!localDateTime) return null;
  const d = new Date(localDateTime);
  return isNaN(d) ? null : d.toISOString();
}

/** Normalise API list responses to arrays (defensive). */
export function asArray(v) {
  if (Array.isArray(v)) return v;
  if (v && Array.isArray(v.data)) return v.data;
  return [];
}