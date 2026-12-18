import { useState } from "react";
import Card from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Icon from "../../components/student/shared/Icon";

export default function StudentInternship() {
  const [activeTab, setActiveTab] = useState("overview");

  const internship = {
    company: "TechCorp India Pvt Ltd",
    companyLogo: null,
    role: "Software Development Intern",
    department: "Engineering",
    duration: "6 months",
    startDate: "Apr 1, 2026",
    endDate: "Sep 30, 2026",
    location: "Bangalore (Remote)",
    stipend: "₹15,000/month",
    status: "Active",
    progress: 35,
    mentor: {
      name: "Rajesh Kumar",
      email: "rajesh.kumar@techcorp.com",
      designation: "Senior Software Engineer",
      phone: "+91 9876543210",
    },
    description: "Work on real-world projects and gain hands-on experience in software development using modern technologies.",
    responsibilities: [
      "Develop and maintain web applications using React and Node.js",
      "Collaborate with the team to design and implement new features",
      "Write clean, maintainable code following best practices",
      "Participate in code reviews and team meetings",
      "Debug and resolve technical issues",
    ],
  };

  const tasks = [
    {
      id: 1,
      title: "Build User Authentication Module",
      description: "Implement login, registration, and password reset functionality",
      deadline: "Apr 20, 2026",
      status: "Completed",
      priority: "High",
      submittedDate: "Apr 18, 2026",
      feedback: "Excellent implementation. Well-documented code.",
    },
    {
      id: 2,
      title: "API Integration for Dashboard",
      description: "Connect frontend with backend APIs for dashboard data",
      deadline: "Apr 25, 2026",
      status: "InProgress",
      priority: "High",
      submittedDate: null,
      feedback: null,
    },
    {
      id: 3,
      title: "Create Data Visualization Components",
      description: "Build charts and graphs for analytics dashboard",
      deadline: "May 5, 2026",
      status: "Pending",
      priority: "Medium",
      submittedDate: null,
      feedback: null,
    },
    {
      id: 4,
      title: "Unit Testing for User Module",
      description: "Write comprehensive unit tests for user authentication",
      deadline: "May 10, 2026",
      status: "Pending",
      priority: "Medium",
      submittedDate: null,
      feedback: null,
    },
    {
      id: 5,
      title: "Performance Optimization",
      description: "Optimize application performance and reduce load times",
      deadline: "May 20, 2026",
      status: "Pending",
      priority: "Low",
      submittedDate: null,
      feedback: null,
    },
  ];

  const reviews = [
    {
      id: 1,
      type: "Mid-Internship Review",
      date: "Jul 15, 2026",
      status: "Upcoming",
      overallRating: null,
      feedback: null,
    },
    {
      id: 2,
      type: "Final Review",
      date: "Sep 25, 2026",
      status: "Upcoming",
      overallRating: null,
      feedback: null,
    },
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-amber-100 text-amber-700";
      case "Low":
        return "bg-slate-100 text-slate-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Internship</h1>
        <p className="text-slate-500 mt-1">
          Track your internship progress, tasks, and mentor feedback
        </p>
      </div>

      {/* Internship Overview Card */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              {internship.company.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold text-slate-900">{internship.company}</h2>
                <Badge status={internship.status} />
              </div>
              <p className="text-slate-600">{internship.role}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <Icon name="calendar" className="w-4 h-4" />
                  {internship.startDate} - {internship.endDate}
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="clock" className="w-4 h-4" />
                  {internship.duration}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="text-right">
              <p className="text-sm text-slate-500">Progress</p>
              <p className="text-2xl font-bold text-indigo-600">{internship.progress}%</p>
            </div>
            <div className="flex items-center gap-1 text-emerald-600">
              <Icon name="credits" className="w-4 h-4" />
              <span className="font-medium">{internship.stipend}</span>
            </div>
          </div>
        </div>

        <ProgressBar value={internship.progress} color="indigo" showLabel className="mt-4" />
      </Card>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        {["overview", "tasks", "mentor", "reviews"].map((tab) => (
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
            <h3 className="font-semibold text-slate-900 mb-4">Internship Details</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Icon name="briefcase" className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-500">Department</p>
                  <p className="text-slate-900">{internship.department}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="calendar" className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-500">Duration</p>
                  <p className="text-slate-900">{internship.duration}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="map" className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="text-slate-900">{internship.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="credits" className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-500">Stipend</p>
                  <p className="text-slate-900">{internship.stipend}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Responsibilities</h3>
            <ul className="space-y-2">
              {internship.responsibilities.map((resp, index) => (
                <li key={index} className="flex items-start gap-2 text-slate-600">
                  <Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  {resp}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {activeTab === "tasks" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Assigned Tasks</h3>
            <div className="flex gap-2">
              <span className="text-sm text-slate-500">
                {tasks.filter((t) => t.status === "Completed").length} of {tasks.length} completed
              </span>
            </div>
          </div>
          {tasks.map((task) => (
            <Card key={task.id} className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-slate-900">{task.title}</h4>
                    <Badge status={task.status} />
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{task.description}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Icon name="calendar" className="w-3 h-3" />
                      Deadline: {task.deadline}
                    </span>
                    {task.submittedDate && (
                      <span className="flex items-center gap-1">
                        <Icon name="check" className="w-3 h-3" />
                        Submitted: {task.submittedDate}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  {task.status === "Pending" && (
                    <Button variant="primary" size="sm">
                      Start Task
                    </Button>
                  )}
                  {task.status === "InProgress" && (
                    <Button variant="primary" size="sm">
                      Continue
                    </Button>
                  )}
                  {task.status === "Completed" && (
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  )}
                </div>
              </div>
              {task.feedback && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-sm text-emerald-700">
                    <span className="font-medium">Mentor Feedback:</span> {task.feedback}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {activeTab === "mentor" && (
        <Card className="p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Mentor Information</h3>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-xl font-bold">
              {internship.mentor.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <h4 className="text-lg font-semibold text-slate-900">{internship.mentor.name}</h4>
              <p className="text-slate-600">{internship.mentor.designation}</p>
              <p className="text-sm text-slate-500">{internship.company}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-500 mb-1">Email</p>
              <p className="text-slate-900">{internship.mentor.email}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-500 mb-1">Phone</p>
              <p className="text-slate-900">{internship.mentor.phone}</p>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button variant="primary">
              <Icon name="message" className="w-4 h-4" />
              Contact Mentor
            </Button>
            <Button variant="outline">
              <Icon name="calendar" className="w-4 h-4" />
              Schedule Meeting
            </Button>
          </div>
        </Card>
      )}

      {activeTab === "reviews" && (
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900">Performance Reviews</h3>
          {reviews.map((review) => (
            <Card key={review.id} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-slate-900">{review.type}</h4>
                  <p className="text-sm text-slate-500 mt-1">Scheduled: {review.date}</p>
                </div>
                <Badge status={review.status} />
              </div>
              {review.status === "Completed" && review.overallRating && (
                <div className="mt-4">
                  <p className="text-sm text-slate-500 mb-1">Overall Rating</p>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Icon
                        key={i}
                        name="star"
                        className={`w-5 h-5 ${i < review.overallRating ? "text-amber-400" : "text-slate-300"}`}
                      />
                    ))}
                  </div>
                </div>
              )}
              {review.feedback && (
                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-700">{review.feedback}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
