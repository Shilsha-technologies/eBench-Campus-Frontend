import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Card from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Icon from "../../components/student/shared/Icon";

export default function StudentProgress() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data for charts
  const assessmentPerformance = [
    { name: "Communication", score: 85, max: 100 },
    { name: "Technical", score: 78, max: 100 },
    { name: "Aptitude", score: 82, max: 100 },
    { name: "Video Interview", score: 0, max: 100 },
  ];

  const trainingProgress = [
    { name: "Week 1", completed: 2, assigned: 3 },
    { name: "Week 2", completed: 3, assigned: 3 },
    { name: "Week 3", completed: 2, assigned: 3 },
    { name: "Week 4", completed: 3, assigned: 3 },
    { name: "Week 5", completed: 1, assigned: 3 },
    { name: "Week 6", completed: 0, assigned: 3 },
  ];

  const skillsData = [
    { name: "React", value: 85 },
    { name: "Node.js", value: 70 },
    { name: "Python", value: 75 },
    { name: "Communication", value: 90 },
    { name: "Problem Solving", value: 80 },
  ];

  const internshipProgress = [
    { name: "Month 1", progress: 20 },
    { name: "Month 2", progress: 35 },
    { name: "Month 3", progress: 50 },
    { name: "Month 4", progress: 65 },
    { name: "Month 5", progress: 80 },
    { name: "Month 6", progress: 100 },
  ];

  const activityTimeline = [
    { date: "Jan 15", activity: "Profile Created", type: "profile" },
    { date: "Feb 20", activity: "Communication Assessment Completed", type: "assessment" },
    { date: "Mar 1", activity: "Training Assigned", type: "training" },
    { date: "Mar 15", activity: "Certificate Earned", type: "certificate" },
    { date: "Apr 1", activity: "Internship Started", type: "internship" },
    { date: "Apr 17", activity: "Work Log Submitted", type: "worklog" },
  ];

  const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f97316"];

  const getActivityColor = (type) => {
    switch (type) {
      case "profile":
        return "bg-blue-100 text-blue-600";
      case "assessment":
        return "bg-indigo-100 text-indigo-600";
      case "training":
        return "bg-emerald-100 text-emerald-600";
      case "certificate":
        return "bg-amber-100 text-amber-600";
      case "internship":
        return "bg-purple-100 text-purple-600";
      case "worklog":
        return "bg-slate-100 text-slate-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Progress</h1>
        <p className="text-slate-500 mt-1">
          Track your overall employability progress and performance analytics
        </p>
      </div>

      {/* Overall Progress Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Icon name="progress" className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">65%</p>
              <p className="text-xs text-slate-500">Overall Progress</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <Icon name="assessment" className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">82%</p>
              <p className="text-xs text-slate-500">Avg Assessment Score</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Icon name="training" className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">45%</p>
              <p className="text-xs text-slate-500">Training Completion</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <Icon name="internship" className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">35%</p>
              <p className="text-xs text-slate-500">Internship Progress</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        {["overview", "assessments", "training", "skills", "timeline"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Assessment Performance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={assessmentPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" fill="#6366f1" name="Score" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Internship Progress</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={internshipProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="progress"
                  stroke="#6366f1"
                  strokeWidth={2}
                  name="Progress %"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {activeTab === "assessments" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Assessment Scores by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={assessmentPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" fill="#6366f1" name="Score" />
                <Bar dataKey="max" fill="#e2e8f0" name="Max Score" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Assessment Completion</h3>
            <div className="space-y-4">
              {[
                { name: "Communication Assessment", completed: true, score: 85 },
                { name: "Technical Assessment", completed: true, score: 78 },
                { name: "Aptitude Assessment", completed: true, score: 82 },
                { name: "AI Video Interview", completed: false, score: null },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900">{item.name}</span>
                    {item.completed ? (
                      <span className="text-sm font-bold text-emerald-600">{item.score}%</span>
                    ) : (
                      <Badge status="Pending" />
                    )}
                  </div>
                  <ProgressBar
                    value={item.completed ? item.score : 0}
                    color={item.completed ? "emerald" : "slate"}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === "training" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Weekly Training Progress</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trainingProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#6366f1" name="Completed" />
                <Bar dataKey="assigned" fill="#e2e8f0" name="Assigned" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Training Courses Status</h3>
            <div className="space-y-4">
              {[
                { name: "Effective Communication", progress: 100, status: "Completed" },
                { name: "React.js Fundamentals", progress: 65, status: "InProgress" },
                { name: "Data Structures", progress: 40, status: "InProgress" },
                { name: "Interview Preparation", progress: 0, status: "Upcoming" },
              ].map((course, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900">{course.name}</span>
                    <Badge status={course.status} />
                  </div>
                  <ProgressBar value={course.progress} color="indigo" size="sm" showLabel />
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === "skills" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Skills Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={skillsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {skillsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Skills Breakdown</h3>
            <div className="space-y-4">
              {skillsData.map((skill, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900">{skill.name}</span>
                    <span className="text-sm font-bold text-indigo-600">{skill.value}%</span>
                  </div>
                  <ProgressBar value={skill.value} color="indigo" size="sm" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === "timeline" && (
        <Card className="p-5">
          <h3 className="font-semibold text-slate-900 mb-4">Activity Timeline</h3>
          <div className="space-y-4">
            {activityTimeline.map((activity, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getActivityColor(activity.type)}`}
                  >
                    <Icon name={activity.type} className="w-5 h-5" />
                  </div>
                  {index < activityTimeline.length - 1 && (
                    <div className="w-0.5 h-full mt-2 bg-slate-200" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-slate-900">{activity.activity}</p>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
