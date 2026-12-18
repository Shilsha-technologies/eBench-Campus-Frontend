import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import StatCard from "../../components/student/shared/StatCard";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Timeline from "../../components/student/shared/Timeline";
import Icon from "../../components/student/shared/Icon";

export default function StudentDashboard() {
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);
  const navigate = useNavigate();

  // Mock student data
  const student = {
    name: "Aryan Mehta",
    studentId: "STU2024001",
    department: "Computer Science",
    degree: "B.Tech",
    year: "3rd Year",
    graduationYear: "2027",
    profileCompletePercentage: 80,
  };

  // Statistics
  const stats = [
    {
      label: "Assessments Completed",
      value: "3/5",
      icon: <Icon name="assessment" className="w-6 h-6 text-indigo-500" />,
      color: "indigo",
      sub: "60% completion",
    },
    {
      label: "Training Progress",
      value: "45%",
      icon: <Icon name="training" className="w-6 h-6 text-emerald-500" />,
      color: "emerald",
      sub: "2 of 4 courses",
    },
    {
      label: "Internship Status",
      value: "Active",
      icon: <Icon name="internship" className="w-6 h-6 text-amber-500" />,
      color: "amber",
      sub: "TechCorp India",
    },
    {
      label: "Certificates Earned",
      value: "2",
      icon: <Icon name="certificate" className="w-6 h-6 text-blue-500" />,
      color: "blue",
      sub: "Ready to download",
    },
  ];

  // Employability Journey Timeline
  const journeySteps = [
    { label: "Profile Created", status: "completed", date: "Jan 15, 2026" },
    { label: "Assessment Completed", status: "completed", date: "Feb 20, 2026" },
    { label: "Training Assigned", status: "completed", date: "Mar 1, 2026" },
    { label: "Training Completed", status: "current", date: "In Progress" },
    { label: "Internship Assigned", status: "upcoming", date: "Pending" },
    { label: "Internship Completed", status: "upcoming", date: "Pending" },
  ];

  // Assessment Overview (with report data)
  const assessments = [
    {
      id: 1,
      title: "Communication Assessment",
      level: "Level 1",
      duration: "30 mins",
      status: "Completed",
      score: 85,
      date: "Feb 20, 2026",
      report: {
        overall: 85,
        result: "Pass",
        sections: [
          { name: "Verbal Communication", score: 88 },
          { name: "Written Communication", score: 82 },
          { name: "Listening Skills", score: 90 },
          { name: "Presentation Skills", score: 80 },
        ],
        strengths: ["Clear articulation", "Strong listening", "Good vocabulary"],
        improvements: ["Presentation confidence", "Structuring long answers"],
        feedback:
          "Excellent communication skills. Focus on structuring longer responses and building presentation confidence.",
      },
    },
    {
      id: 2,
      title: "Screening Assessment - Technical",
      level: "Level 2",
      duration: "45 mins",
      status: "Completed",
      score: 78,
      date: "Mar 5, 2026",
      report: {
        overall: 78,
        result: "Pass",
        sections: [
          { name: "Data Structures", score: 82 },
          { name: "Algorithms", score: 75 },
          { name: "DBMS", score: 80 },
          { name: "Operating Systems", score: 74 },
        ],
        strengths: ["Data Structures", "DBMS"],
        improvements: ["Algorithms optimization", "Operating Systems concepts"],
        feedback:
          "Good technical foundation. Strengthen algorithm optimization and OS fundamentals to improve further.",
      },
    },
    {
      id: 3,
      title: "Screening Assessment - Non-Technical",
      level: "Level 2",
      duration: "30 mins",
      status: "Completed",
      score: 82,
      date: "Mar 8, 2026",
      report: {
        overall: 82,
        result: "Pass",
        sections: [
          { name: "Aptitude", score: 85 },
          { name: "Logical Reasoning", score: 80 },
          { name: "Problem Solving", score: 83 },
          { name: "Situational Judgement", score: 79 },
        ],
        strengths: ["Aptitude", "Problem Solving"],
        improvements: ["Situational Judgement", "Time management"],
        feedback:
          "Strong aptitude and reasoning. Practice situational judgement scenarios for better scores.",
      },
    },
    {
      id: 4,
      title: "AI Video Interview",
      level: "Level 3",
      duration: "20 mins",
      status: "Pending",
      score: null,
      date: "Scheduled: Apr 15, 2026",
      report: null,
    },
  ];

  // Training Overview
  const trainings = [
    {
      id: 1,
      title: "Effective Communication Skills",
      category: "Communication",
      trainer: "Dr. Sarah Johnson",
      progress: 100,
      modules: 8,
      completedModules: 8,
      duration: "4 weeks",
      status: "Completed",
    },
    {
      id: 2,
      title: "React.js Fundamentals",
      category: "Technical Skills",
      trainer: "John Smith",
      progress: 65,
      modules: 12,
      completedModules: 8,
      duration: "6 weeks",
      status: "InProgress",
    },
    {
      id: 3,
      title: "Interview Preparation",
      category: "Interview Preparation",
      trainer: "Emily Davis",
      progress: 0,
      modules: 6,
      completedModules: 0,
      duration: "3 weeks",
      status: "Upcoming",
    },
  ];

  // Internship Overview
  const internship = {
    company: "TechCorp India Pvt Ltd",
    role: "Software Development Intern",
    duration: "6 months",
    startDate: "Apr 1, 2026",
    endDate: "Sep 30, 2026",
    location: "Bangalore (Remote)",
    stipend: "₹15,000/month",
    mentor: "Rajesh Kumar",
    status: "Active",
  };

  // Recent Activity
  const recentActivities = [
    {
      icon: "assessment",
      color: "text-indigo-500 bg-indigo-50",
      text: "Completed Screening Assessment - Technical",
      time: "2 days ago",
    },
    {
      icon: "training",
      color: "text-emerald-500 bg-emerald-50",
      text: "Completed module 8 of React.js Fundamentals",
      time: "3 days ago",
    },
    {
      icon: "internship",
      color: "text-amber-500 bg-amber-50",
      text: "Started internship at TechCorp India",
      time: "1 week ago",
    },
    {
      icon: "certificate",
      color: "text-blue-500 bg-blue-50",
      text: "Earned Communication Skills certificate",
      time: "2 weeks ago",
    },
  ];

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const completedAssessments = assessments.filter((a) => a.report);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-blue-500 text-white border-0">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
        <div className="absolute right-32 bottom-0 w-32 h-32 rounded-full bg-white/5" />
        <div className="relative z-10 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-indigo-200 text-sm font-medium">
                {getGreeting()} 👋
              </p>
              <h1 className="text-2xl font-bold mt-1">{student.name}</h1>
              <p className="text-indigo-200 text-sm mt-1">
                {student.studentId} · {student.department} · {student.degree} ·{" "}
                {student.year}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/20">
                <p className="text-xs text-indigo-200">Profile Completion</p>
                <p className="text-xl font-bold">{student.profileCompletePercentage}%</p>
              </div>
            </div>
          </div>
          {student.profileCompletePercentage < 100 && (
            <div className="mt-4 bg-white/15 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20 inline-flex items-center gap-3">
              <Icon name="warning" className="w-5 h-5 text-yellow-300" />
              <p className="text-sm">
                Complete your profile to increase your chances of being shortlisted
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="bg-white text-indigo-600 border-white hover:bg-indigo-50"
                onClick={() => navigate("/student/profile")}
              >
                Complete Now
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Employability Journey */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Employability Journey
        </h2>
        <Timeline items={journeySteps} variant="horizontal" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assessment Overview */}
        <Card className="lg:col-span-2 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Assessment Overview</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/student/assessments")}
            >
              View All
            </Button>
          </div>
          <div className="divide-y divide-slate-50">
            {assessments.map((assessment) => (
              <div
                key={assessment.id}
                className="px-5 py-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-slate-900">
                        {assessment.title}
                      </p>
                      <Badge status={assessment.level} variant="outline" />
                    </div>
                    <p className="text-sm text-slate-500 mt-1">
                      {assessment.duration} · {assessment.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {assessment.score !== null && (
                      <span
                        className={`text-lg font-bold ${
                          assessment.score >= 60
                            ? "text-emerald-600"
                            : "text-red-500"
                        }`}
                      >
                        {assessment.score}%
                      </span>
                    )}
                    <Badge status={assessment.status} />
                  </div>
                </div>

                {/* Report action */}
                {assessment.report && (
                  <div className="mt-3 flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedReport(assessment)}
                    >
                      <Icon name="report" className="w-4 h-4 mr-1" />
                      View Report
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        navigate(`/student/assessments/${assessment.id}/report`)
                      }
                    >
                      Open Full Report
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-5">
          <h3 className="font-semibold text-slate-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${activity.color}`}
                >
                  <Icon name={activity.icon} className="w-5 h-5" />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm text-slate-700">{activity.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* ===== Assessment Report Section ===== */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Assessment Reports
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {completedAssessments.map((assessment) => (
            <Card key={assessment.id} className="p-5">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="font-semibold text-slate-900">
                    {assessment.title}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    {assessment.level} · {assessment.date}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-2xl font-bold ${
                      assessment.report.overall >= 60
                        ? "text-emerald-600"
                        : "text-red-500"
                    }`}
                  >
                    {assessment.report.overall}%
                  </p>
                  <Badge status={assessment.report.result} />
                </div>
              </div>

              {/* Section-wise breakdown */}
              <div className="space-y-3 mb-4">
                {assessment.report.sections.map((section, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-700">{section.name}</span>
                      <span className="font-medium text-slate-900">
                        {section.score}%
                      </span>
                    </div>
                    <ProgressBar
                      value={section.score}
                      color={section.score >= 60 ? "emerald" : "red"}
                      size="sm"
                    />
                  </div>
                ))}
              </div>

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">
                    Strengths
                  </p>
                  <ul className="space-y-1">
                    {assessment.report.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-2">
                    Areas to Improve
                  </p>
                  <ul className="space-y-1">
                    {assessment.report.improvements.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <Icon name="warning" className="w-4 h-4 text-amber-500 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Feedback */}
              <div className="bg-slate-50 rounded-lg p-3 mb-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                  Feedback
                </p>
                <p className="text-sm text-slate-700">{assessment.report.feedback}</p>
              </div>

              <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() =>
                  navigate(`/student/assessments/${assessment.id}/report`)
                }
              >
                View Detailed Report
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Training & Internship Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Training Overview */}
        <Card className="overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Training Overview</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/student/training")}
            >
              View All
            </Button>
          </div>
          <div className="divide-y divide-slate-50">
            {trainings.map((training) => (
              <div
                key={training.id}
                className="px-5 py-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{training.title}</p>
                    <p className="text-sm text-slate-500 mt-1">
                      {training.category} · {training.trainer}
                    </p>
                  </div>
                  <Badge status={training.status} />
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-2">
                  <span>{training.completedModules}/{training.modules} modules</span>
                  <span>·</span>
                  <span>{training.duration}</span>
                </div>
                <ProgressBar value={training.progress} color="indigo" size="sm" />
              </div>
            ))}
          </div>
        </Card>

        {/* Internship Overview */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Internship Overview</h3>
            <Badge status={internship.status} />
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Icon name="briefcase" className="w-5 h-5 text-indigo-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {internship.company}
                </p>
                <p className="text-sm text-slate-600">{internship.role}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="calendar" className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-sm text-slate-600">
                  {internship.startDate} - {internship.endDate}
                </p>
                <p className="text-sm text-slate-500">{internship.duration}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="user" className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-sm text-slate-600">Mentor: {internship.mentor}</p>
                <p className="text-sm text-slate-500">{internship.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="credits" className="w-5 h-5 text-emerald-500 mt-0.5" />
              <p className="text-sm text-slate-600">{internship.stipend}</p>
            </div>
          </div>
          <Button
            variant="primary"
            size="sm"
            className="w-full mt-4"
            onClick={() => navigate("/student/internship")}
          >
            View Internship Details
          </Button>
        </Card>
      </div>
    </div>
  );
}