import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";

export default function StudentAssessments() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  // Mock assessment data
  const assessments = [
    {
      id: 1,
      title: "Communication Assessment",
      level: "Level 1",
      category: "Communication",
      description: "Evaluate your verbal and written communication skills",
      duration: "30 minutes",
      questions: 25,
      status: "Completed",
      score: 85,
      maxScore: 100,
      completedDate: "Feb 20, 2026",
      scheduledDate: null,
    },
    {
      id: 2,
      title: "Screening Assessment - Technical",
      level: "Level 2",
      category: "Technical",
      description: "Assess your technical knowledge and problem-solving skills",
      duration: "45 minutes",
      questions: 40,
      status: "Completed",
      score: 78,
      maxScore: 100,
      completedDate: "Mar 5, 2026",
      scheduledDate: null,
    },
    {
      id: 3,
      title: "Screening Assessment - Non-Technical",
      level: "Level 2",
      category: "Aptitude",
      description: "Evaluate your aptitude and logical reasoning abilities",
      duration: "30 minutes",
      questions: 30,
      status: "Completed",
      score: 82,
      maxScore: 100,
      completedDate: "Mar 8, 2026",
      scheduledDate: null,
    },
    {
      id: 4,
      title: "AI Video Interview",
      level: "Level 3",
      category: "Interview",
      description: "Record your responses to interview questions using AI analysis",
      duration: "20 minutes",
      questions: 5,
      status: "Pending",
      score: null,
      maxScore: 100,
      completedDate: null,
      scheduledDate: "Apr 15, 2026",
    },
    {
      id: 5,
      title: "Coding Assessment",
      level: "Level 2",
      category: "Technical",
      description: "Solve coding problems to demonstrate programming skills",
      duration: "60 minutes",
      questions: 3,
      status: "Upcoming",
      score: null,
      maxScore: 100,
      completedDate: null,
      scheduledDate: "Apr 20, 2026",
    },
  ];

  const filteredAssessments = assessments.filter((assessment) => {
    if (activeTab === "all") return true;
    if (activeTab === "completed") return assessment.status === "Completed";
    if (activeTab === "pending") return assessment.status === "Pending";
    if (activeTab === "upcoming") return assessment.status === "Upcoming";
    return true;
  });

  const getLevelColor = (level) => {
    switch (level) {
      case "Level 1":
        return "bg-emerald-100 text-emerald-700";
      case "Level 2":
        return "bg-blue-100 text-blue-700";
      case "Level 3":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const handleStartAssessment = (assessmentId) => {
    // Navigate to the existing assessment engine
    navigate(`/candidate/start_test`);
  };

  const handleViewResults = (assessmentId) => {
    // Navigate to results page
    navigate(`/student/results`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Assessments</h1>
        <p className="text-slate-500 mt-1">
          Complete assessments to evaluate your skills and improve your employability
        </p>
      </div>

      {/* Assessment Progress Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Icon name="check" className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">
                {assessments.filter((a) => a.status === "Completed").length}
              </p>
              <p className="text-sm text-slate-500">Completed</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <Icon name="clock" className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">
                {assessments.filter((a) => a.status === "Pending" || a.status === "Upcoming").length}
              </p>
              <p className="text-sm text-slate-500">Pending</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Icon name="assessment" className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{assessments.length}</p>
              <p className="text-sm text-slate-500">Total</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Level 1 - Communication Assessment */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-emerald-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <Icon name="message" className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Level 1 - Communication Assessment</h3>
              <p className="text-sm text-slate-500">Foundation level assessment</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          {assessments
            .filter((a) => a.level === "Level 1")
            .map((assessment) => (
              <div
                key={assessment.id}
                className="flex items-start justify-between gap-4 p-4 bg-slate-50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-slate-900">{assessment.title}</h4>
                    <Badge status={assessment.status} />
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{assessment.description}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Icon name="clock" className="w-3 h-3" />
                      {assessment.duration}
                    </span>
                    <span>{assessment.questions} questions</span>
                  </div>
                </div>
                <div className="text-right">
                  {assessment.status === "Completed" ? (
                    <div>
                      <p className="text-2xl font-bold text-emerald-600">{assessment.score}%</p>
                      <p className="text-xs text-slate-500 mb-2">{assessment.completedDate}</p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewResults(assessment.id)}
                      >
                        View Results
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleStartAssessment(assessment.id)}
                    >
                      Start Assessment
                    </Button>
                  )}
                </div>
              </div>
            ))}
        </div>
      </Card>

      {/* Level 2 - Screening Assessment */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-blue-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Icon name="assessment" className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Level 2 - Screening Assessment</h3>
              <p className="text-sm text-slate-500">Technical and aptitude evaluation</p>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-4">
          {assessments
            .filter((a) => a.level === "Level 2")
            .map((assessment) => (
              <div
                key={assessment.id}
                className="flex items-start justify-between gap-4 p-4 bg-slate-50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-slate-900">{assessment.title}</h4>
                    <Badge status={assessment.status} />
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${getLevelColor(assessment.level)}`}>
                      {assessment.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{assessment.description}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Icon name="clock" className="w-3 h-3" />
                      {assessment.duration}
                    </span>
                    <span>{assessment.questions} questions</span>
                  </div>
                </div>
                <div className="text-right">
                  {assessment.status === "Completed" ? (
                    <div>
                      <p className="text-2xl font-bold text-emerald-600">{assessment.score}%</p>
                      <p className="text-xs text-slate-500 mb-2">{assessment.completedDate}</p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewResults(assessment.id)}
                      >
                        View Results
                      </Button>
                    </div>
                  ) : assessment.status === "Pending" ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleStartAssessment(assessment.id)}
                    >
                      Start Assessment
                    </Button>
                  ) : (
                    <div>
                      <p className="text-sm text-slate-600 mb-2">
                        Scheduled: {assessment.scheduledDate}
                      </p>
                      <Badge status="Upcoming" />
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      </Card>

      {/* Level 3 - AI Video Interview */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-purple-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <Icon name="video" className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Level 3 - AI Video Interview</h3>
              <p className="text-sm text-slate-500">Advanced interview with AI analysis</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          {assessments
            .filter((a) => a.level === "Level 3")
            .map((assessment) => (
              <div
                key={assessment.id}
                className="flex items-start justify-between gap-4 p-4 bg-slate-50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-slate-900">{assessment.title}</h4>
                    <Badge status={assessment.status} />
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{assessment.description}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Icon name="clock" className="w-3 h-3" />
                      {assessment.duration}
                    </span>
                    <span>{assessment.questions} questions</span>
                  </div>
                  {assessment.status === "Pending" && (
                    <div className="flex items-center gap-2 text-xs text-amber-600 bg-amber-50 p-2 rounded">
                      <Icon name="warning" className="w-4 h-4" />
                      <span>Requires camera and microphone access</span>
                    </div>
                  )}
                </div>
                <div className="text-right">
                  {assessment.status === "Completed" ? (
                    <div>
                      <p className="text-2xl font-bold text-emerald-600">{assessment.score}%</p>
                      <p className="text-xs text-slate-500 mb-2">{assessment.completedDate}</p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewResults(assessment.id)}
                      >
                        View Results
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm text-slate-600 mb-2">
                        Scheduled: {assessment.scheduledDate}
                      </p>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleStartAssessment(assessment.id)}
                      >
                        Start Interview
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      </Card>

      {/* Assessment History */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Assessment History</h3>
          <div className="flex gap-2">
            {["all", "completed", "pending", "upcoming"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize ${
                  activeTab === tab
                    ? "bg-indigo-100 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="divide-y divide-slate-50">
          {filteredAssessments.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No assessments found for this filter
            </div>
          ) : (
            filteredAssessments.map((assessment) => (
              <div
                key={assessment.id}
                className="px-5 py-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getLevelColor(assessment.level)}`}>
                      <Icon name="assessment" className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{assessment.title}</p>
                      <p className="text-sm text-slate-500">
                        {assessment.category} · {assessment.duration}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {assessment.score !== null && (
                      <span
                        className={`text-lg font-bold ${
                          assessment.score >= 60 ? "text-emerald-600" : "text-red-500"
                        }`}
                      >
                        {assessment.score}%
                      </span>
                    )}
                    <Badge status={assessment.status} />
                    {assessment.status === "Completed" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewResults(assessment.id)}
                      >
                        View Results
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
