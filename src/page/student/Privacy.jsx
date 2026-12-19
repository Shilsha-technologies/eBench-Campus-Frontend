// import { useState, useEffect } from "react";
// import Card from "../../components/student/shared/Card";
// import Button from "../../components/student/shared/Button";
// import Icon from "../../components/student/shared/Icon";
// import toast from "react-hot-toast";
// import { useGetStudentConsentsQuery, useGrantStudentConsentMutation, useRevokeStudentConsentMutation } from "../../redux/services/studentApi";

// export default function StudentPrivacy() {
//   // API calls
//   const { data: consentsData, isLoading: consentsLoading, refetch: refetchConsents } = useGetStudentConsentsQuery();
//   const [grantConsent, { isLoading: grantLoading }] = useGrantStudentConsentMutation();
//   const [revokeConsent, { isLoading: revokeLoading }] = useRevokeStudentConsentMutation();

//   // Map API consent types to UI consents
//   const [consents, setConsents] = useState({
//     internalProcessing: {
//       id: "internal_processing",
//       title: "Internal Processing",
//       description: "Use my profile and results internally on the platform for assessment, training and tracking.",
//       status: "pending",
//       grantedDate: null,
//       revokedDate: null,
//     },
//     internshipMatching: {
//       id: "internship_matching",
//       title: "Internship Matching",
//       description: "Use my profile to match me with internship opportunities.",
//       status: "pending",
//       grantedDate: null,
//       revokedDate: null,
//     },
//     externalSharing: {
//       id: "external_sharing",
//       title: "External Company Sharing",
//       description: "Share my profile and results with partner companies.",
//       status: "pending",
//       grantedDate: null,
//       revokedDate: null,
//     },
//   });

//   // Consent history from API
//   const consentHistory = consentsData?.history?.map((item, index) => ({
//     id: index,
//     consentType: item.consent_type,
//     action: item.action === "granted" ? "Granted" : "Revoked",
//     date: new Date(item.created_at).toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     }),
//     time: new Date(item.created_at).toLocaleTimeString("en-US", {
//       hour: "numeric",
//       minute: "2-digit",
//     }),
//   })) || [];

//   // Update consents when API data loads
//   useEffect(() => {
//     if (consentsData?.consents) {
//       const updatedConsents = { ...consents };
//       consentsData.consents.forEach(consent => {
//         if (updatedConsents[consent.consent_type]) {
//           updatedConsents[consent.consent_type] = {
//             ...updatedConsents[consent.consent_type],
//             status: consent.is_granted ? "granted" : "revoked",
//             grantedDate: consent.granted_at ? new Date(consent.granted_at).toLocaleDateString("en-US", {
//               month: "short",
//               day: "numeric",
//               year: "numeric",
//             }) : null,
//             revokedDate: consent.revoked_at ? new Date(consent.revoked_at).toLocaleDateString("en-US", {
//               month: "short",
//               day: "numeric",
//               year: "numeric",
//             }) : null,
//           };
//         }
//       });
//       setConsents(updatedConsents);
//     }
//   }, [consentsData]);

//   const handleGrantConsent = async (consentType) => {
//     try {
//       const result = await grantConsent({ consent_type: consentType }).unwrap();
//       if (result?.status === "ok") {
//         refetchConsents();
//         toast.success("Consent granted successfully");
//       }
//     } catch (error) {
//       toast.error(error?.data?.detail || "Failed to grant consent");
//     }
//   };

//   const handleRevokeConsent = async (consentType) => {
//     try {
//       const result = await revokeConsent(consentType).unwrap();
//       if (result?.status === "ok") {
//         refetchConsents();
//         toast.success("Consent revoked successfully");
//       }
//     } catch (error) {
//       toast.error(error?.data?.detail || "Failed to revoke consent");
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "granted":
//         return "bg-emerald-100 text-emerald-700";
//       case "revoked":
//         return "bg-red-100 text-red-700";
//       case "pending":
//         return "bg-amber-100 text-amber-700";
//       default:
//         return "bg-slate-100 text-slate-700";
//     }
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "granted":
//         return <Icon name="check" className="w-4 h-4" />;
//       case "revoked":
//         return <Icon name="close" className="w-4 h-4" />;
//       case "pending":
//         return <Icon name="clock" className="w-4 h-4" />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-slate-900">Consent & Privacy</h1>
//         <p className="text-slate-500 mt-1">
//           Manage your data sharing preferences and privacy settings
//         </p>
//       </div>

//       {/* Important Notice */}
//       <Card className="p-5 bg-amber-50 border-amber-200">
//         <div className="flex items-start gap-3">
//           <Icon name="warning" className="w-5 h-5 text-amber-600 mt-0.5" />
//           <div>
//             <p className="font-medium text-amber-900">Important Notice</p>
//             <p className="text-sm text-amber-700 mt-1">
//               Revoking consent for Internship Matching may affect your ability to be matched with internship opportunities. Some consents are required for full platform functionality.
//             </p>
//           </div>
//         </div>
//       </Card>

//       {/* Consent Management */}
//       <div>
//         <h2 className="text-lg font-semibold text-slate-900 mb-4">Data Sharing Consents</h2>
//         <div className="space-y-4">
//           {Object.entries(consents).map(([key, consent]) => (
//             <Card key={key} className="p-5">
//               <div className="flex items-start justify-between gap-4">
//                 <div className="flex-1">
//                   <div className="flex items-center gap-2 mb-2">
//                     <h3 className="font-semibold text-slate-900">{consent.title}</h3>
//                     <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(consent.status)}`}>
//                       {getStatusIcon(consent.status)}
//                       {consent.status.charAt(0).toUpperCase() + consent.status.slice(1)}
//                     </span>
//                   </div>
//                   <p className="text-sm text-slate-600 mb-3">{consent.description}</p>
//                   <div className="flex items-center gap-4 text-xs text-slate-500">
//                     {consent.grantedDate && (
//                       <span>Granted: {consent.grantedDate}</span>
//                     )}
//                     {consent.revokedDate && (
//                       <span className="text-red-600">Revoked: {consent.revokedDate}</span>
//                     )}
//                   </div>
//                 </div>
//                 <div className="flex gap-2">
//                   {consent.status === "granted" ? (
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => handleRevokeConsent(key)}
//                     >
//                       Revoke
//                     </Button>
//                   ) : (
//                     <Button
//                       variant="primary"
//                       size="sm"
//                       onClick={() => handleGrantConsent(key)}
//                     >
//                       Grant Consent
//                     </Button>
//                   )}
//                 </div>
//               </div>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* Consent History */}
//       <Card className="p-5">
//         <h2 className="font-semibold text-slate-900 mb-4">Consent History</h2>
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b border-slate-200">
//                 <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">
//                   Consent Type
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">
//                   Action
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">
//                   Date
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">
//                   Time
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {consentHistory.map((history) => (
//                 <tr key={history.id} className="border-b border-slate-50">
//                   <td className="py-3 px-4 text-sm text-slate-900">
//                     {history.consentType}
//                   </td>
//                   <td className="py-3 px-4">
//                     <span
//                       className={`px-2 py-0.5 rounded-full text-xs font-medium ${
//                         history.action === "Granted"
//                           ? "bg-emerald-100 text-emerald-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {history.action}
//                     </span>
//                   </td>
//                   <td className="py-3 px-4 text-sm text-slate-600">{history.date}</td>
//                   <td className="py-3 px-4 text-sm text-slate-600">{history.time}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </Card>

//       {/* Privacy Policy */}
//       <Card className="p-5">
//         <h2 className="font-semibold text-slate-900 mb-4">Privacy Policy</h2>
//         <div className="space-y-3 text-sm text-slate-600">
//           <p>
//             We are committed to protecting your privacy and ensuring the security of your personal information. Here's what you should know:
//           </p>
//           <ul className="list-disc list-inside space-y-2 ml-2">
//             <li>
//               Your data is stored securely and encrypted at rest and in transit
//             </li>
//             <li>
//               You have the right to access, modify, or delete your personal data at any time
//             </li>
//             <li>
//               We only share your data with third parties when you have given explicit consent
//             </li>
//             <li>
//               You can revoke your consent at any time, though this may affect certain platform features
//             </li>
//             <li>
//               We retain your data only as long as necessary for the purposes described in our privacy policy
//             </li>
//           </ul>
//           <Button variant="outline" size="sm" className="mt-4">
//             Read Full Privacy Policy
//           </Button>
//         </div>
//       </Card>
//     </div>
//   );
// }


//========================================================

import { useState } from "react";
import toast from "react-hot-toast";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Badge from "../../components/student/shared/Badge";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import Modal from "../../components/student/shared/Modal";
import PageHeader from "../../components/student/shared/PageHeader";
import { ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtDateTime, getErrorMessage } from "../../components/student/shared/format";
import {
  useGetStudentConsentsQuery,
  useGrantStudentConsentMutation,
  useRevokeStudentConsentMutation,
} from "../../redux/services/studentApi";

// Titles + what-it-means copy keyed by the API's consent_type.
// `description` (from the API) is shown too, so this only adds the plain-language consequence.
const COPY = {
  internal_processing: {
    title: "Use my data on eBench",
    revoke: "Without this, your campus and eBench can't use your profile and results for assessment, training and tracking.",
  },
  internship_matching: {
    title: "Match me with internships",
    revoke: "You'll stop being considered for internships. Existing matches aren't affected.",
  },
  external_sharing: {
    title: "Share with partner companies",
    revoke: "Partner companies will no longer be able to see your profile and results.",
  },
};

export default function StudentPrivacy() {
  const q = useGetStudentConsentsQuery();
  const [grant] = useGrantStudentConsentMutation();
  const [revoke] = useRevokeStudentConsentMutation();
  const [busy, setBusy] = useState(null); // consent_type currently being changed
  const [confirm, setConfirm] = useState(null); // consent being revoked

  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const consents = q.data?.consents ?? [];
  const history = q.data?.history ?? [];

  const doGrant = async (type) => {
    setBusy(type);
    try {
      await grant({ consent_type: type }).unwrap();
      toast.success("Consent granted");
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't save your consent."));
    } finally {
      setBusy(null);
    }
  };

  const doRevoke = async () => {
    const type = confirm.consent_type;
    setBusy(type);
    try {
      await revoke(type).unwrap();
      toast.success("Consent withdrawn");
      setConfirm(null);
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't withdraw your consent."));
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <PageHeader
        title="Consent & privacy"
        description="You decide how your profile and results are used. You can change any of these at any time."
      />

      <ul className="space-y-4">
        {consents.map((c) => {
          const copy = COPY[c.consent_type] || {};
          const status = c.is_granted ? "granted" : c.revoked_at ? "revoked" : "not_granted";
          return (
            <Card as="li" key={c.consent_type} className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex gap-3 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${c.is_granted ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>
                    <Icon name={c.is_granted ? "shield" : "lock"} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold text-[#0F2744]">{copy.title || c.consent_type}</h2>
                      <Badge status={status} />
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{c.description}</p>
                    <p className="text-xs text-slate-500 mt-2">
                      {c.is_granted
                        ? `Granted ${fmtDateTime(c.granted_at)}${c.policy_version ? ` · Policy ${c.policy_version}` : ""}`
                        : c.revoked_at
                        ? `Withdrawn ${fmtDateTime(c.revoked_at)}`
                        : "Not granted."}
                    </p>
                  </div>
                </div>
                {c.is_granted ? (
                  <Button variant="secondary" loading={busy === c.consent_type} onClick={() => setConfirm(c)}>
                    Withdraw
                  </Button>
                ) : (
                  <Button loading={busy === c.consent_type} onClick={() => doGrant(c.consent_type)}>
                    {c.revoked_at ? "Grant again" : "Grant consent"}
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </ul>

      <Card className="mt-8">
        <CardHeader title="History" description="Every grant and withdrawal, newest first." />
        {history.length === 0 ? (
          <p className="p-5 text-sm text-slate-500">No changes recorded yet.</p>
        ) : (
          <ul className="p-5 pt-3 divide-y divide-[#EEF3F9]">
            {history.map((h, i) => (
              <li key={i} className="py-3 flex items-center justify-between gap-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-sm text-[#0F2744]">{COPY[h.consent_type]?.title || h.consent_type}</p>
                  <p className="text-xs text-slate-500">{fmtDateTime(h.created_at)}{h.policy_version ? ` · Policy ${h.policy_version}` : ""}</p>
                </div>
                <Badge status={h.action} />
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        title="Withdraw consent?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(null)}>Keep consent</Button>
            <Button variant="danger" loading={busy === confirm?.consent_type} onClick={doRevoke}>Withdraw</Button>
          </>
        }
      >
        <p className="text-sm font-medium text-[#0F2744]">{COPY[confirm?.consent_type]?.title}</p>
        <p className="text-sm text-slate-600 mt-2">{COPY[confirm?.consent_type]?.revoke}</p>
      </Modal>
    </div>
  );
}
