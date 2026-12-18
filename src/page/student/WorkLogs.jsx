import { useState } from "react";
import Card from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import toast from "react-hot-toast";

export default function StudentWorkLogs() {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("all");

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    workCompleted: "",
    hoursWorked: "",
    challenges: "",
    learningOutcomes: "",
    attachments: null,
  });

  const workLogs = [
    {
      id: 1,
      date: "2026-04-17",
      workCompleted: "Implemented user authentication module with JWT tokens",
      hoursWorked: 8,
      challenges: "Facing issues with token refresh mechanism",
      learningOutcomes: "Learned about JWT best practices and security considerations",
      status: "Approved",
      mentorComment: "Good work. Address the token refresh issue in next log.",
      submittedDate: "2026-04-17",
    },
    {
      id: 2,
      date: "2026-04-16",
      workCompleted: "Fixed responsive design issues on dashboard",
      hoursWorked: 6,
      challenges: "CSS grid compatibility issues on older browsers",
      learningOutcomes: "Learned CSS Grid fallback strategies",
      status: "Approved",
      mentorComment: "Responsive design looks great now!",
      submittedDate: "2026-04-16",
    },
    {
      id: 3,
      date: "2026-04-15",
      workCompleted: "Integrated backend APIs for user data",
      hoursWorked: 7,
      challenges: "API rate limiting causing delays",
      learningOutcomes: "Understood API optimization techniques",
      status: "Pending",
      mentorComment: null,
      submittedDate: "2026-04-15",
    },
    {
      id: 4,
      date: "2026-04-14",
      workCompleted: "Created reusable UI components library",
      hoursWorked: 8,
      challenges: "Managing component state across the app",
      learningOutcomes: "Learned React Context API for state management",
      status: "Approved",
      mentorComment: "Components are well structured. Keep it up!",
      submittedDate: "2026-04-14",
    },
  ];

  const filteredLogs = workLogs.filter((log) => {
    if (filter === "all") return true;
    return log.status.toLowerCase() === filter;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate form
    if (!formData.workCompleted || !formData.hoursWorked) {
      toast.error("Please fill in required fields");
      return;
    }
    toast.success("Work log submitted successfully");
    setShowForm(false);
    setFormData({
      date: new Date().toISOString().split("T")[0],
      workCompleted: "",
      hoursWorked: "",
      challenges: "",
      learningOutcomes: "",
      attachments: null,
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-emerald-100 text-emerald-700";
      case "Pending":
        return "bg-amber-100 text-amber-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Work Logs</h1>
          <p className="text-slate-500 mt-1">
            Submit daily work logs and track your internship progress
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowForm(true)}>
          <Icon name="plus" className="w-4 h-4" />
          New Work Log
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Icon name="worklog" className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">{workLogs.length}</p>
              <p className="text-xs text-slate-500">Total Logs</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <Icon name="check" className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">
                {workLogs.filter((l) => l.status === "Approved").length}
              </p>
              <p className="text-xs text-slate-500">Approved</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <Icon name="clock" className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">
                {workLogs.filter((l) => l.status === "Pending").length}
              </p>
              <p className="text-xs text-slate-500">Pending</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Icon name="clock" className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">
                {workLogs.reduce((acc, log) => acc + log.hoursWorked, 0)}h
              </p>
              <p className="text-xs text-slate-500">Total Hours</p>
            </div>
          </div>
        </Card>
      </div>

      {/* New Work Log Form Modal */}
      {showForm && (
        <Card className="p-6 border-2 border-indigo-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Submit New Work Log</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowForm(false)}>
              <Icon name="close" className="w-4 h-4" />
            </Button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Hours Worked *
                </label>
                <input
                  type="number"
                  name="hoursWorked"
                  value={formData.hoursWorked}
                  onChange={handleInputChange}
                  required
                  min="1"
                  max="12"
                  placeholder="e.g., 8"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Work Completed *
              </label>
              <textarea
                name="workCompleted"
                value={formData.workCompleted}
                onChange={handleInputChange}
                required
                rows={3}
                placeholder="Describe the work you completed today..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Challenges Faced
              </label>
              <textarea
                name="challenges"
                value={formData.challenges}
                onChange={handleInputChange}
                rows={2}
                placeholder="Any challenges or blockers you encountered..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Learning Outcomes
              </label>
              <textarea
                name="learningOutcomes"
                value={formData.learningOutcomes}
                onChange={handleInputChange}
                rows={2}
                placeholder="What did you learn today..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Attachments (optional)
              </label>
              <input
                type="file"
                name="attachments"
                onChange={(e) => setFormData((prev) => ({ ...prev, attachments: e.target.files[0] }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Submit Log
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Filter */}
      <div className="flex gap-2">
        {["all", "approved", "pending"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === status
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Work Logs List */}
      <div className="space-y-4">
        {filteredLogs.map((log) => (
          <Card key={log.id} className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Icon name="worklog" className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{log.date}</p>
                  <p className="text-sm text-slate-500">{log.hoursWorked} hours worked</p>
                </div>
              </div>
              <Badge status={log.status} />
            </div>

            <div className="mb-3">
              <p className="text-sm font-medium text-slate-700 mb-1">Work Completed</p>
              <p className="text-sm text-slate-600">{log.workCompleted}</p>
            </div>

            {log.challenges && (
              <div className="mb-3">
                <p className="text-sm font-medium text-slate-700 mb-1">Challenges</p>
                <p className="text-sm text-slate-600">{log.challenges}</p>
              </div>
            )}

            {log.learningOutcomes && (
              <div className="mb-3">
                <p className="text-sm font-medium text-slate-700 mb-1">Learning Outcomes</p>
                <p className="text-sm text-slate-600">{log.learningOutcomes}</p>
              </div>
            )}

            {log.mentorComment && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <p className="text-sm font-medium text-emerald-900 mb-1">Mentor Comment</p>
                <p className="text-sm text-emerald-700">{log.mentorComment}</p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
