import { useSelector } from "react-redux";

/**
 * Reads whatever the login screen stored via setCredentials({... detail}).
 * Works whether the slice keeps `detail` at the top level or nested under `user`.
 * Only use this as a fallback while /student/me and /student/dashboard load;
 * login hard-codes plan, credits and profile % for students.
 */
export default function useStudentAuth() {
  const auth = useSelector((s) => s.auth) || {};
  const detail = auth.detail ?? auth.user?.detail ?? {};
  return { name: detail.name, email: detail.email, id: detail.id };
}
