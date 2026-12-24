// src/pages/trainer/TrainerBatches.jsx
import { useState } from "react";
import {
  useTrainerBatchesQuery,
  useTrainerBatchStudentsQuery,
} from "../../redux/services/trainingApi";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { initials } from "../../components/student/shared/format";
import { fmtDate, fmtDateTime, asArray } from "./trainerHelpers";

const BatchCard = ({ batch, onViewStudents }) => (
  <li className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors">
    <div className="flex items-center gap-3">
      <span className="w-10 h-10 rounded-full bg-[#2B7FFF] text-white text-sm font-bold flex items-center justify-center shrink-0">
        {initials(batch.name)}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-[#0F2744] truncate">{batch.name}</h3>
        <p className="text-xs text-slate-500 truncate">
          {batch.program_title || "Program"}
        </p>
      </div>
    </div>

    <div className="mt-3 flex items-center justify-between gap-2">
      <p className="text-sm text-slate-600 flex items-center gap-1.5 min-w-0">
        <Icon name="user" className="w-4 h-4 shrink-0 text-slate-400" />
        <span className="truncate">{batch.students ?? 0} students</span>
      </p>
      <Badge status={batch.status} />
    </div>

    <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
      <Icon name="calendar" className="w-3.5 h-3.5 shrink-0" />
      <span>{fmtDate(batch.start_date)}</span>
    </div>

    <div className="mt-4 pt-4 border-t border-[#E2EDF8]">
      <Button
        variant="secondary"
        size="sm"
        className="w-full"
        onClick={() => onViewStudents(batch)}
      >
        <Icon name="user" className="w-4 h-4 mr-1" />
        View Students
      </Button>
    </div>
  </li>
);

const StudentsModal = ({ isOpen, onClose, batch, students, loading, error, onRetry }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2EDF8] flex items-center justify-between">
          <h3 className="font-semibold text-[#0F2744]">
            Students — {batch?.name}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
          {loading ? (
            <PageLoader rows={4} />
          ) : error ? (
            <ErrorState error={error} onRetry={onRetry} title="Couldn't load students" />
          ) : students.length === 0 ? (
            <EmptyState
              icon="user"
              title="No students enrolled"
              description="This batch has no enrolled students yet."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E2EDF8]">
                    {["Student", "Email", "Progress", "Attendance", "Status"].map((h) => (
                      <th
                        key={h}
                        className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr
                      key={s.enrollment_id}
                      className="border-b border-[#E2EDF8]/50"
                    >
                      <td className="py-3 px-4 font-medium text-[#0F2744]">
                        {s.student_name}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {s.student_email}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {s.progress_pct != null ? `${s.progress_pct}%` : "—"}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {s.attendance_pct != null
                          ? `${s.attendance_pct}%`
                          : "—"}
                      </td>
                      <td className="py-3 px-4">
                        <Badge status={s.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function TrainerBatches() {
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [showStudentsModal, setShowStudentsModal] = useState(false);

  const {
    data: batchesRes,
    isLoading,
    isError,
    error,
    refetch,
  } = useTrainerBatchesQuery();

  const batches = asArray(batchesRes?.batches);

  const handleViewStudents = (batch) => {
    setSelectedBatch(batch);
    setShowStudentsModal(true);
  };

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="My Batches"
          description="Manage your assigned training batches"
        />

        <Card>
          <CardHeader
            title="All Batches"
            description={`${batches.length} batches assigned to you`}
          />
          <div className="p-5">
            {isLoading ? (
              <PageLoader rows={3} />
            ) : isError ? (
              <ErrorState error={error} onRetry={refetch} title="Couldn't load batches" />
            ) : batches.length === 0 ? (
              <EmptyState
                icon="briefcase"
                title="No batches assigned"
                description="Batches will appear here once they're assigned to you."
              />
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {batches.map((b) => (
                  <BatchCard
                    key={b.id}
                    batch={b}
                    onViewStudents={handleViewStudents}
                  />
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <StudentsModalWrapper
        isOpen={showStudentsModal}
        onClose={() => setShowStudentsModal(false)}
        batch={selectedBatch}
      />
    </div>
  );
}

/** Wrapper so the students query only runs when a batch is selected. */
function StudentsModalWrapper({ isOpen, onClose, batch }) {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useTrainerBatchStudentsQuery(batch?.id, {
    skip: !isOpen || !batch?.id,
  });

  return (
    <StudentsModal
      isOpen={isOpen}
      onClose={onClose}
      batch={batch}
      students={asArray(data?.students)}
      loading={isLoading}
      error={isError ? error : null}
      onRetry={refetch}
    />
  );
}