import { useState } from "react";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState } from "../../components/student/shared/States";
import { initials } from "../../components/student/shared/format";

// Hardcoded data - will be replaced with API integration later
const MOCK_ASSIGNMENTS = [
  {
    id: 1,
    title: "React Components Assignment",
    description: "Build a reusable component library",
    batch_name: "Full Stack Development",
    assignment_type: "assignment",
    due_date: "2024-01-25",
    max_score: 100,
    status: "active",
  },
  {
    id: 2,
    title: "Data Analysis Quiz",
    description: "Test your Python data analysis skills",
    batch_name: "Data Science Fundamentals",
    assignment_type: "quiz",
    due_date: "2024-01-28",
    max_score: 50,
    status: "active",
  },
  {
    id: 3,
    title: "Mobile App Project",
    description: "Create a complete mobile application",
    batch_name: "Mobile App Development",
    assignment_type: "project",
    due_date: "2024-02-15",
    max_score: 200,
    status: "closed",
  },
];

const MOCK_SUBMISSIONS = [
  { id: 1, student_name: "John Doe", submitted_at: "2024-01-24", score: null },
  { id: 2, student_name: "Jane Smith", submitted_at: "2024-01-24", score: 85 },
  { id: 3, student_name: "Bob Johnson", submitted_at: "2024-01-23", score: 92 },
];

const AssignmentCard = ({ assignment, onViewSubmissions, onClose, onDelete }) => {
  return (
    <li className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#0F2744] truncate">{assignment.title}</h3>
          <p className="text-xs text-slate-500 capitalize">{assignment.assignment_type}</p>
        </div>
        <Badge status={assignment.status} />
      </div>

      <p className="text-sm text-slate-600 mb-3 line-clamp-2">
        {assignment.description || "No description"}
      </p>

      <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
        <span className="flex items-center gap-1.5">
          <Icon name="briefcase" className="w-3.5 h-3.5 shrink-0" />
          {assignment.batch_name || "Batch"}
        </span>
        <span className="flex items-center gap-1.5">
          <Icon name="award" className="w-3.5 h-3.5 shrink-0" />
          Max: {assignment.max_score}
        </span>
      </div>

      <div className="text-xs text-slate-500 mb-4">
        {assignment.due_date ? `Due: ${new Date(assignment.due_date).toLocaleDateString()}` : "No due date"}
      </div>

      <div className="flex gap-2 pt-3 border-t border-[#E2EDF8]">
        <Button variant="secondary" size="sm" onClick={() => onViewSubmissions(assignment)}>
          <Icon name="award" className="w-4 h-4 mr-1" />
          Submissions
        </Button>
        {assignment.status === "active" && (
          <Button variant="ghost" size="sm" onClick={() => onClose(assignment.id)}>
            <Icon name="check" className="w-4 h-4 mr-1" />
            Close
          </Button>
        )}
        <Button variant="ghost" size="sm" onClick={() => onDelete(assignment.id)}>
          <Icon name="trash" className="w-4 h-4 mr-1" />
          Delete
        </Button>
      </div>
    </li>
  );
};

const SubmissionsModal = ({ isOpen, onClose, assignment, submissions, onGrade }) => {
  const [gradeData, setGradeData] = useState({});

  if (!isOpen) return null;

  const handleGrade = (submissionId) => {
    const score = gradeData[submissionId];
    if (!score || score < 0 || score > assignment.max_score) {
      alert(`Please enter a valid score (0-${assignment.max_score})`);
      return;
    }
    onGrade(submissionId, score);
    setGradeData({ ...gradeData, [submissionId]: "" });
  };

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
          <h3 className="font-semibold text-[#0F2744]">Submissions - {assignment?.title}</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
          {submissions.length === 0 ? (
            <EmptyState
              icon="file"
              title="No submissions yet"
              description="Students haven't submitted their work yet."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E2EDF8]">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Student</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Submitted</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Score</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((submission) => (
                    <tr key={submission.id} className="border-b border-[#E2EDF8]/50">
                      <td className="py-3 px-4 font-medium text-[#0F2744]">{submission.student_name}</td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {new Date(submission.submitted_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {submission.score !== null ? `${submission.score}/${assignment?.max_score}` : "Not graded"}
                      </td>
                      <td className="py-3 px-4">
                        {submission.score === null ? (
                          <div className="flex gap-2 items-center">
                            <input
                              type="number"
                              min="0"
                              max={assignment?.max_score}
                              placeholder="Score"
                              value={gradeData[submission.id] || ""}
                              onChange={(e) => setGradeData({ ...gradeData, [submission.id]: e.target.value })}
                              className="w-16 px-2 py-1 border border-slate-300 rounded text-sm"
                            />
                            <Button variant="primary" size="sm" onClick={() => handleGrade(submission.id)}>
                              Grade
                            </Button>
                          </div>
                        ) : (
                          <Badge status="completed" />
                        )}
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

const CreateAssignmentModal = ({ isOpen, onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    batch_id: "",
    title: "",
    description: "",
    assignment_type: "assignment",
    due_date: "",
    max_score: 100,
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);
    setFormData({
      batch_id: "",
      title: "",
      description: "",
      assignment_type: "assignment",
      due_date: "",
      max_score: 100,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2EDF8] flex items-center justify-between">
          <h3 className="font-semibold text-[#0F2744]">Create Assignment</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Batch *</label>
              <select
                value={formData.batch_id}
                onChange={(e) => setFormData({ ...formData, batch_id: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              >
                <option value="">Select a batch...</option>
                <option value="1">Full Stack Development</option>
                <option value="2">Data Science Fundamentals</option>
                <option value="3">Mobile App Development</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                placeholder="Assignment title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Type *</label>
              <select
                value={formData.assignment_type}
                onChange={(e) => setFormData({ ...formData, assignment_type: e.target.value })}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              >
                <option value="assignment">Assignment</option>
                <option value="quiz">Quiz</option>
                <option value="project">Project</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF] resize-vertical"
                placeholder="Assignment description"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Max Score</label>
                <input
                  type="number"
                  value={formData.max_score}
                  onChange={(e) => setFormData({ ...formData, max_score: parseInt(e.target.value) })}
                  min="1"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" onClick={onClose}>Cancel</Button>
              <Button variant="primary" type="submit">Create Assignment</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function TrainerAssignments() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSubmissionsModal, setShowSubmissionsModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const handleCreateAssignment = (data) => {
    console.log("Create assignment:", data);
    // API call will be added later
  };

  const handleViewSubmissions = (assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmissionsModal(true);
  };

  const handleCloseAssignment = (assignmentId) => {
    console.log("Close assignment:", assignmentId);
    // API call will be added later
  };

  const handleDeleteAssignment = (assignmentId) => {
    if (!confirm("Are you sure you want to delete this assignment?")) return;
    console.log("Delete assignment:", assignmentId);
    // API call will be added later
  };

  const handleGrade = (submissionId, score) => {
    console.log("Grade submission:", submissionId, score);
    // API call will be added later
  };

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Assignments"
          description="Create and manage student assignments"
          actions={
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <Icon name="plus" className="w-4 h-4 mr-1" />
              Create Assignment
            </Button>
          }
        />

        <Card>
          <CardHeader
            title="All Assignments"
            description={`${MOCK_ASSIGNMENTS.length} assignments created`}
          />
          <div className="p-5">
            {MOCK_ASSIGNMENTS.length === 0 ? (
              <EmptyState
                icon="file"
                title="No assignments found"
                description="Create your first assignment to get started."
              />
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {MOCK_ASSIGNMENTS.map((assignment) => (
                  <AssignmentCard
                    key={assignment.id}
                    assignment={assignment}
                    onViewSubmissions={handleViewSubmissions}
                    onClose={handleCloseAssignment}
                    onDelete={handleDeleteAssignment}
                  />
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <CreateAssignmentModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateAssignment}
      />

      <SubmissionsModal
        isOpen={showSubmissionsModal}
        onClose={() => setShowSubmissionsModal(false)}
        assignment={selectedAssignment}
        submissions={MOCK_SUBMISSIONS}
        onGrade={handleGrade}
      />
    </div>
  );
}
