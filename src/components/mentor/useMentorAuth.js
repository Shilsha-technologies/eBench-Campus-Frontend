// src/components/mentor/useMentorAuth.js
import { useSelector } from "react-redux";

/**
 * Fallback while /staff/profile loads.
 * Login stores detail under auth.detail (or auth.user.detail).
 */
export default function useMentorAuth() {
  const auth = useSelector((s) => s.auth) || {};
  const detail = auth.detail ?? auth.user?.detail ?? {};
  return {
    name: detail.name,
    email: detail.email,
    id: detail.id ?? detail.staff_id,
  };
}