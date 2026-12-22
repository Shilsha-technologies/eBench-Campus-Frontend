import { useState } from "react";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, PageLoader } from "../../components/student/shared/States";
import { initials } from "../../components/student/shared/format";

// Hardcoded data - will be replaced with API integration later
const MOCK_BATCHES = [
  {
    id: 1,
    name: "Full Stack Development",
    program_title: "Web Development Program",
    students_count: 15,
    start_date: "2024-01-15",
    status: "active",
  },
  {
    id: 2,
    name: "Data Science Fundamentals",
    program_title: "AI/ML Program",
    students_count: 12,
    start_date: "2024-02-01",
    status: "active",
  },
  {
    id: 3,
    name: "Mobile App Development",
    program_title: "Mobile Development",
    students_count: 18,
    start_date: "2024-03-10",
    status: "upcoming",
  },
];

const MOCK_STUDENTS = [
  { id: 1, name: "John Doe", email: "john@example.com", progress_pct: 75, status: "enrolled" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", progress_pct: 50, status: "enrolled" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", progress_pct: 30, status: "enrolled" },
];

const BatchCard = ({ batch, onViewStudents }) => {
  return (
    <li className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-full bg-[#2B7FFF] text-white text-sm font-bold flex items-center justify-center shrink-0">
          {initials(batch.name)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-[#0F2744] truncate">{batch.name}</h3>
          <p className="text-xs text-slate-500 truncate">{batch.program_title || "Program"}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-sm text-slate-600 flex items-center gap-1.5 min-w-0">
          <Icon name="user" className="w-4 h-4 shrink-0 text-slate-400" />
          <span className="truncate">{batch.students_count || 0} students</span>
        </p>
        <Badge status={batch.status} />
      </div>

      <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
        <Icon name="calendar" className="w-3.5 h-3.5 shrink-0" />
        <span>{batch.start_date ? new Date(batch.start_date).toLocaleDateString() : "Not set"}</span>
      </div>

      <div className="mt-4 pt-4 border-t border-[#E2EDF8]">
        <Button variant="secondary" size="sm" className="w-full" onClick={() => onViewStudents(batch)}>
          <Icon name="user" className="w-4 h-4 mr-1" />
          View Students
        </Button>
      </div>
    </li>
  );
};

const StudentsModal = ({ isOpen, onClose, batch, students }) => {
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
          <h3 className="font-semibold text-[#0F2744]">Students - {batch?.name}</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
          {students.length === 0 ? (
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
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Student</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Email</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Progress</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} className="border-b border-[#E2EDF8]/50">
                      <td className="py-3 px-4 font-medium text-[#0F2744]">{student.name}</td>
                      <td className="py-3 px-4 text-sm text-slate-600">{student.email}</td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {student.progress_pct ? `${student.progress_pct.toFixed(1)}%` : "0%"}
                      </td>
                      <td className="py-3 px-4">
                        <Badge status={student.status} />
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
            description={`${MOCK_BATCHES.length} batches assigned to you`}
          />
          <div className="p-5">
            {MOCK_BATCHES.length === 0 ? (
              <EmptyState
                icon="briefcase"
                title="No batches assigned"
                description="Batches will appear here once they're assigned to you."
              />
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {MOCK_BATCHES.map((batch) => (
                  <BatchCard
                    key={batch.id}
                    batch={batch}
                    onViewStudents={handleViewStudents}
                  />
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <StudentsModal
        isOpen={showStudentsModal}
        onClose={() => setShowStudentsModal(false)}
        batch={selectedBatch}
        students={MOCK_STUDENTS}
      />
    </div>
  );
}
