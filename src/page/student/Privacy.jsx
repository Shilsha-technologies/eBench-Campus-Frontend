import { useState } from "react";
import Card from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import toast from "react-hot-toast";

export default function StudentPrivacy() {
  const [consents, setConsents] = useState({
    profileSharing: {
      id: "profile-sharing",
      title: "Profile Sharing with Employers",
      description: "Allow your profile to be shared with potential employers for internship and job opportunities.",
      status: "granted",
      grantedDate: "Jan 15, 2026",
      revokedDate: null,
    },
    internshipMatching: {
      id: "internship-matching",
      title: "Internship Matching",
      description: "Allow your data to be used for matching you with suitable internship opportunities based on your skills and preferences.",
      status: "granted",
      grantedDate: "Jan 15, 2026",
      revokedDate: null,
    },
    externalSharing: {
      id: "external-sharing",
      title: "External Company Sharing",
      description: "Allow your assessment results and training progress to be shared with partner companies for recruitment purposes.",
      status: "pending",
      grantedDate: null,
      revokedDate: null,
    },
    analyticsUsage: {
      id: "analytics-usage",
      title: "Analytics and Usage Data",
      description: "Allow your anonymized usage data to be used for platform analytics and improvement.",
      status: "granted",
      grantedDate: "Jan 15, 2026",
      revokedDate: null,
    },
  });

  const consentHistory = [
    {
      id: 1,
      consentType: "Profile Sharing with Employers",
      action: "Granted",
      date: "Jan 15, 2026",
      time: "10:30 AM",
    },
    {
      id: 2,
      consentType: "Internship Matching",
      action: "Granted",
      date: "Jan 15, 2026",
      time: "10:30 AM",
    },
    {
      id: 3,
      consentType: "Analytics and Usage Data",
      action: "Granted",
      date: "Jan 15, 2026",
      time: "10:30 AM",
    },
  ];

  const handleGrantConsent = (consentId) => {
    setConsents((prev) => ({
      ...prev,
      [consentId]: {
        ...prev[consentId],
        status: "granted",
        grantedDate: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        revokedDate: null,
      },
    }));
    toast.success("Consent granted successfully");
  };

  const handleRevokeConsent = (consentId) => {
    setConsents((prev) => ({
      ...prev,
      [consentId]: {
        ...prev[consentId],
        status: "revoked",
        revokedDate: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      },
    }));
    toast.success("Consent revoked successfully");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "granted":
        return "bg-emerald-100 text-emerald-700";
      case "revoked":
        return "bg-red-100 text-red-700";
      case "pending":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "granted":
        return <Icon name="check" className="w-4 h-4" />;
      case "revoked":
        return <Icon name="close" className="w-4 h-4" />;
      case "pending":
        return <Icon name="clock" className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Consent & Privacy</h1>
        <p className="text-slate-500 mt-1">
          Manage your data sharing preferences and privacy settings
        </p>
      </div>

      {/* Important Notice */}
      <Card className="p-5 bg-amber-50 border-amber-200">
        <div className="flex items-start gap-3">
          <Icon name="warning" className="w-5 h-5 text-amber-600 mt-0.5" />
          <div>
            <p className="font-medium text-amber-900">Important Notice</p>
            <p className="text-sm text-amber-700 mt-1">
              Revoking consent for Internship Matching may affect your ability to be matched with internship opportunities. Some consents are required for full platform functionality.
            </p>
          </div>
        </div>
      </Card>

      {/* Consent Management */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Data Sharing Consents</h2>
        <div className="space-y-4">
          {Object.entries(consents).map(([key, consent]) => (
            <Card key={key} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-slate-900">{consent.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(consent.status)}`}>
                      {getStatusIcon(consent.status)}
                      {consent.status.charAt(0).toUpperCase() + consent.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">{consent.description}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    {consent.grantedDate && (
                      <span>Granted: {consent.grantedDate}</span>
                    )}
                    {consent.revokedDate && (
                      <span className="text-red-600">Revoked: {consent.revokedDate}</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {consent.status === "granted" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRevokeConsent(key)}
                    >
                      Revoke
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleGrantConsent(key)}
                    >
                      Grant Consent
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Consent History */}
      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Consent History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">
                  Consent Type
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">
                  Action
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">
                  Time
                </th>
              </tr>
            </thead>
            <tbody>
              {consentHistory.map((history) => (
                <tr key={history.id} className="border-b border-slate-50">
                  <td className="py-3 px-4 text-sm text-slate-900">
                    {history.consentType}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        history.action === "Granted"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {history.action}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600">{history.date}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{history.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Privacy Policy */}
      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Privacy Policy</h2>
        <div className="space-y-3 text-sm text-slate-600">
          <p>
            We are committed to protecting your privacy and ensuring the security of your personal information. Here's what you should know:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-2">
            <li>
              Your data is stored securely and encrypted at rest and in transit
            </li>
            <li>
              You have the right to access, modify, or delete your personal data at any time
            </li>
            <li>
              We only share your data with third parties when you have given explicit consent
            </li>
            <li>
              You can revoke your consent at any time, though this may affect certain platform features
            </li>
            <li>
              We retain your data only as long as necessary for the purposes described in our privacy policy
            </li>
          </ul>
          <Button variant="outline" size="sm" className="mt-4">
            Read Full Privacy Policy
          </Button>
        </div>
      </Card>
    </div>
  );
}
