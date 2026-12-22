import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import Card from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import StatCard from "../../components/student/shared/StatCard";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Timeline from "../../components/student/shared/Timeline";
import Icon from "../../components/student/shared/Icon";
import {
  useGetStudentDetailsQuery,
  useGetStudentJourneyQuery,
  useGetStudentCampusesQuery,
  useGetAssignedTestsQuery,
} from "../../redux/services/studentApi";

export default function StudentDashboard() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Get user data from Redux
  const { user } = useSelector((state) => state.auth);

  // API calls
  const { data: meData, isLoading: meLoading } = useGetStudentDetailsQuery();
  const { data: journeyData, isLoading: journeyLoading } = useGetStudentJourneyQuery();
  const { data: campusesData } = useGetStudentCampusesQuery();
  const { data: assignedTestsData } = useGetAssignedTestsQuery();

  useEffect(() => {
    if (!meLoading && !journeyLoading) {
      setLoading(false);
    }
  }, [meLoading, journeyLoading]);

  const student = meData?.student || {};
  const academic = meData?.academic || {};
  const journeyStages = journeyData?.stages || [];
  const journeyProgress = journeyData?.progress || {};
  const campuses = campusesData?.campuses || [];
  const assignedTests = assignedTestsData || { pending: [], history: [] };

  // Map journey stages to timeline format
  const journeySteps = journeyStages.map((stage) => ({
    label: stage.label,
    status: stage.state === "done" ? "completed" : stage.state === "current" ? "current" : "upcoming",
    date: stage.state === "current" ? "In Progress" : "Pending",
  }));

  // Statistics cards
  const stats = [
    {
      label: "Assigned Tests",
      value: assignedTests.pending?.length?.toString() || "0",
      icon: <Icon name="assessment" className="w-6 h-6 text-indigo-500" />,
      color: "indigo",
      sub: "Pending assessments",
    },
    {
      label: "Completed Tests",
      value: assignedTests.history?.length?.toString() || "0",
      icon: <Icon name="check" className="w-6 h-6 text-emerald-500" />,
      color: "emerald",
      sub: "Assessments completed",
    },
    {
      label: "Profile Complete",
      value: `${journeyProgress?.profile_completion || 0}%`,
      icon: <Icon name="profile" className="w-6 h-6 text-blue-500" />,
      color: "blue",
      sub: journeyProgress?.profile_completion === 100 ? "Complete" : "In Progress",
    },
  ];

  // Map assigned tests to display format
  const pendingAssessments = assignedTests.pending?.map((test) => ({
    id: test.session_id,
    title: test.name,
    level: test.level_id,
    flow: test.flow,
    state: test.state,
    canStart: test.can_start,
    validUntil: test.valid_until,
    assignedBy: test.assigned_by,
  })) || [];

  const completedAssessments = assignedTests.history?.map((test) => ({
    id: test.attempt_id,
    title: test.name,
    level: test.level_id,
    flow: test.flow,
    state: test.state,
    score: test.score,
    completedAt: test.completed_at,
    assignedBy: test.assigned_by,
  })) || [];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const getTestStateLabel = (state) => {
    const stateMap = {
      available: "Available",
      in_progress: "In Progress",
      submitted: "Submitted",
      completed: "Completed",
      expired: "Expired",
      inactive: "Inactive",
    };
    return stateMap[state] || state;
  };

  const getTestStateColor = (state) => {
    const colorMap = {
      available: "emerald",
      in_progress: "blue",
      submitted: "amber",
      completed: "green",
      expired: "red",
      inactive: "gray",
    };
    return colorMap[state] || "gray";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2B7FFF]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-blue-900 text-white border-0">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
        <div className="absolute right-32 bottom-0 w-32 h-32 rounded-full bg-white/5" />
        <div className="relative z-10 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-blue-200 text-sm font-medium">
                {getGreeting()} 👋
              </p>
              <h1 className="text-2xl font-bold mt-1">{student.name || "Student"}</h1>
              <p className="text-blue-200 text-sm mt-1">
                {student.student_id || "STU000000"} · {academic.degree || "—"} · {academic.department || "—"}
              </p>
              {campuses.length > 0 && (
                <p className="text-blue-200 text-sm mt-1">
                  Campus: {campuses.map((c) => c.campus_name).join(", ")}
                </p>
              )}
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/20">
                <p className="text-xs text-indigo-200">Profile Completion</p>
                <p className="text-xl font-bold">{journeyProgress?.profile_completion || 0}%</p>
              </div>
            </div>
          </div>
          {(journeyProgress?.profile_completion || 0) < 100 && (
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
        {/* Pending Assessments */}
        <Card className="lg:col-span-2 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Pending Assessments</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/student/assessments")}
            >
              View All
            </Button>
          </div>
          <div className="divide-y divide-slate-50">
            {pendingAssessments.length === 0 ? (
              <div className="px-5 py-12 text-center text-gray-500">
                <Icon name="assessment" className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm">No pending assessments</p>
              </div>
            ) : (
              pendingAssessments.map((assessment) => (
                <div
                  key={assessment.id}
                  className="px-5 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-slate-900">{assessment.title}</p>
                        <Badge status={getTestStateLabel(assessment.state)} variant="outline" />
                      </div>
                      <p className="text-sm text-slate-500 mt-1">
                        Assigned by {assessment.assignedBy}
                      </p>
                      {assessment.validUntil && (
                        <p className="text-xs text-slate-400 mt-1">
                          Valid until: {new Date(assessment.validUntil).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {assessment.canStart ? (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => navigate(`/student/assessments`)}
                        >
                          Start
                        </Button>
                      ) : (
                        <Badge status={getTestStateLabel(assessment.state)} />
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Campus Information */}
        {campuses.length > 0 && (
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Campus Information</h3>
            <div className="space-y-4">
              {campuses.map((campus) => (
                <div key={campus.campus_id} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                    {campus.campus_name?.[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">{campus.campus_name}</p>
                    <p className="text-sm text-slate-500">Roll: {campus.roll_number || "—"}</p>
                    <Badge
                      status={campus.status === "active" ? "Active" : "Inactive"}
                      variant="outline"
                      className="mt-1"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Completed Assessments */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Assessment History
        </h2>
        <Card className="overflow-hidden">
          <div className="divide-y divide-slate-50">
            {completedAssessments.length === 0 ? (
              <div className="px-5 py-12 text-center text-gray-500">
                <Icon name="report" className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm">No completed assessments yet</p>
              </div>
            ) : (
              completedAssessments.map((assessment) => (
                <div
                  key={assessment.id}
                  className="px-5 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-slate-900">{assessment.title}</p>
                        <Badge status={getTestStateLabel(assessment.state)} variant="outline" />
                      </div>
                      <p className="text-sm text-slate-500 mt-1">
                        Assigned by {assessment.assignedBy}
                      </p>
                      {assessment.completedAt && (
                        <p className="text-xs text-slate-400 mt-1">
                          Completed: {new Date(assessment.completedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {assessment.score !== null && (
                        <span
                          className={`text-lg font-bold ${
                            assessment.score >= 60 ? "text-emerald-600" : "text-red-500"
                          }`}
                        >
                          {assessment.score}%
                        </span>
                      )}
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => navigate(`/student/assessments`)}
                      >
                        View Report
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
