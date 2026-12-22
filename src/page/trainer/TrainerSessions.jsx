import { useState } from "react";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState } from "../../components/student/shared/States";
import { initials } from "../../components/student/shared/format";

// Hardcoded data - will be replaced with API integration later
const MOCK_SESSIONS = [
  {
    id: 1,
    title: "Introduction to React",
    description: "Getting started with React fundamentals",
    batch_name: "Full Stack Development",
    duration_minutes: 60,
    scheduled_date: "2024-01-20T10:00:00",
    status: "scheduled",
  },
  {
    id: 2,
    title: "Advanced JavaScript Concepts",
    description: "Closures, Promises, and Async/Await",
    batch_name: "Full Stack Development",
    duration_minutes: 90,
    scheduled_date: "2024-01-22T14:00:00",
    status: "in_progress",
  },
  {
    id: 3,
    title: "Python for Data Science",
    description: "NumPy and Pandas basics",
    batch_name: "Data Science Fundamentals",
    duration_minutes: 75,
    scheduled_date: "2024-01-25T11:00:00",
    status: "completed",
  },
];

const SessionCard = ({ session, onStart, onComplete, onDelete }) => {
  return (
    <li className="rounded-xl border border-[#E2EDF8] bg-white p-4 hover:border-[#B9D4F3] transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#0F2744] truncate">{session.title}</h3>
          <p className="text-xs text-slate-500 mt-1">{session.description || "No description"}</p>
        </div>
        <Badge status={session.status} />
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
        <span className="flex items-center gap-1.5">
          <Icon name="briefcase" className="w-3.5 h-3.5 shrink-0" />
          {session.batch_name || "Batch"}
        </span>
        <span className="flex items-center gap-1.5">
          <Icon name="clock" className="w-3.5 h-3.5 shrink-0" />
          {session.duration_minutes} min
        </span>
      </div>

      <div className="text-xs text-slate-500 mb-4">
        {session.scheduled_date ? new Date(session.scheduled_date).toLocaleString() : "Not scheduled"}
      </div>

      <div className="flex gap-2 pt-3 border-t border-[#E2EDF8]">
        {session.status === "scheduled" && (
          <Button variant="primary" size="sm" onClick={() => onStart(session.id)}>
            <Icon name="play" className="w-4 h-4 mr-1" />
            Start
          </Button>
        )}
        {session.status === "in_progress" && (
          <Button variant="primary" size="sm" onClick={() => onComplete(session.id)}>
            <Icon name="check" className="w-4 h-4 mr-1" />
            Complete
          </Button>
        )}
        <Button variant="ghost" size="sm" onClick={() => onDelete(session.id)}>
          <Icon name="trash" className="w-4 h-4 mr-1" />
          Delete
        </Button>
      </div>
    </li>
  );
};

const CreateSessionModal = ({ isOpen, onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    batch_id: "",
    title: "",
    description: "",
    scheduled_date: "",
    scheduled_time: "",
    duration_minutes: 60,
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);
    setFormData({
      batch_id: "",
      title: "",
      description: "",
      scheduled_date: "",
      scheduled_time: "",
      duration_minutes: 60,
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
          <h3 className="font-semibold text-[#0F2744]">Create Session</h3>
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
                placeholder="Session title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF] resize-vertical"
                placeholder="Session description"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date *</label>
                <input
                  type="date"
                  value={formData.scheduled_date}
                  onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Time *</label>
                <input
                  type="time"
                  value={formData.scheduled_time}
                  onChange={(e) => setFormData({ ...formData, scheduled_time: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Duration (minutes)</label>
              <input
                type="number"
                value={formData.duration_minutes}
                onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value) })}
                min="15"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-[#2B7FFF]"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" onClick={onClose}>Cancel</Button>
              <Button variant="primary" type="submit">Create Session</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function TrainerSessions() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleCreateSession = (data) => {
    console.log("Create session:", data);
    // API call will be added later
  };

  const handleStartSession = (sessionId) => {
    console.log("Start session:", sessionId);
    // API call will be added later
  };

  const handleCompleteSession = (sessionId) => {
    console.log("Complete session:", sessionId);
    // API call will be added later
  };

  const handleDeleteSession = (sessionId) => {
    if (!confirm("Are you sure you want to delete this session?")) return;
    console.log("Delete session:", sessionId);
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
          title="Training Sessions"
          description="Schedule and manage training sessions"
          actions={
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <Icon name="plus" className="w-4 h-4 mr-1" />
              Create Session
            </Button>
          }
        />

        <Card>
          <CardHeader
            title="All Sessions"
            description={`${MOCK_SESSIONS.length} sessions scheduled`}
          />
          <div className="p-5">
            {MOCK_SESSIONS.length === 0 ? (
              <EmptyState
                icon="calendar"
                title="No sessions found"
                description="Create your first training session to get started."
              />
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {MOCK_SESSIONS.map((session) => (
                  <SessionCard
                    key={session.id}
                    session={session}
                    onStart={handleStartSession}
                    onComplete={handleCompleteSession}
                    onDelete={handleDeleteSession}
                  />
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <CreateSessionModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateSession}
      />
    </div>
  );
}
