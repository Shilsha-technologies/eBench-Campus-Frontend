// src/pages/trainer/TrainerAttendance.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import {
  useTrainerBatchesQuery,
  useTrainerSessionsQuery,
  useGetSessionAttendanceQuery,
  useMarkAttendanceMutation,
  useTrainerBatchStudentsQuery,
} from "../../redux/services/trainingApi";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, PageLoader } from "../../components/student/shared/States";
import { asArray, fmtDateTime, toastApiError } from "./trainerHelpers";

const STATUSES = ["present", "absent", "late", "excused"];

export default function TrainerAttendance() {
  const [batchId, setBatchId] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [records, setRecords] = useState({});

  const { data: batchesRes } = useTrainerBatchesQuery();
  const batches = asArray(batchesRes?.batches);

  const { data: sessionsRes } = useTrainerSessionsQuery(batchId, {
    skip: !batchId,
  });
  const sessions = asArray(sessionsRes?.sessions);

  const { data: attRes, isLoading: attLoading, refetch } =
    useGetSessionAttendanceQuery(sessionId, { skip: !sessionId });

  const { data: studentsRes } = useTrainerBatchStudentsQuery(batchId, {
    skip: !batchId,
  });
  const students = asArray(studentsRes?.students);

  const [markAttendance, { isLoading: saving }] = useMarkAttendanceMutation();

  const existing = asArray(attRes?.attendance);
  const merged = {};
  existing.forEach((a) => {
    merged[a.enrollment_id] = a.attendance_status;
  });
  Object.assign(merged, records);

  const save = async () => {
    const payload = Object.entries(merged)
      .filter(([, s]) => s)
      .map(([enrollment_id, status]) => ({ enrollment_id, status }));
    if (!sessionId || payload.length === 0) {
      toast.error("Select a session and mark at least one student");
      return;
    }
    try {
      await markAttendance({ sessionId, records: payload }).unwrap();
      toast.success("Attendance saved");
      setRecords({});
      refetch();
    } catch (err) {
      toastApiError(err, "Failed to save attendance");
    }
  };

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Attendance"
          description="Mark or update attendance for a session."
        />

        <Card>
          <CardHeader title="Pick session" />
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Batch
              </label>
              <select
                value={batchId}
                onChange={(e) => {
                  setBatchId(e.target.value);
                  setSessionId("");
                  setRecords({});
                }}
                className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-lg"
              >
                <option value="">Select a batch…</option>
                {batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Session
              </label>
              <select
                value={sessionId}
                onChange={(e) => {
                  setSessionId(e.target.value);
                  setRecords({});
                }}
                disabled={!batchId}
                className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-lg"
              >
                <option value="">Select a session…</option>
                {sessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} — {fmtDateTime(s.starts_at)}
                  </option>
                ))}
              </select>
            </div>

            {!sessionId ? (
              <EmptyState
                icon="calendar"
                title="Select a session"
                description="Choose a batch and session to mark attendance."
              />
            ) : attLoading ? (
              <PageLoader rows={4} />
            ) : students.length === 0 ? (
              <EmptyState
                icon="user"
                title="No students in this batch"
                description="Enroll students first."
              />
            ) : (
              <>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E2EDF8]">
                      <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">
                        Student
                      </th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s) => (
                      <tr
                        key={s.enrollment_id}
                        className="border-b border-[#E2EDF8]/50"
                      >
                        <td className="py-2 px-3">
                          <div className="font-medium text-[#0F2744]">
                            {s.student_name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {s.student_email}
                          </div>
                        </td>
                        <td className="py-2 px-3">
                          <select
                            value={merged[s.enrollment_id] ?? ""}
                            onChange={(e) =>
                              setRecords((r) => ({
                                ...r,
                                [s.enrollment_id]: e.target.value,
                              }))
                            }
                            className="px-2 py-1 border border-slate-300 rounded text-sm"
                          >
                            <option value="">—</option>
                            {STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st[0].toUpperCase() + st.slice(1)}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="flex justify-end pt-3">
                  <Button variant="primary" onClick={save} loading={saving}>
                    Save attendance
                  </Button>
                </div>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}