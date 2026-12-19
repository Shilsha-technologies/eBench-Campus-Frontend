// import { useState } from "react";
// import Card from "../../components/student/shared/Card";
// import Badge from "../../components/student/shared/Badge";
// import Button from "../../components/student/shared/Button";
// import Icon from "../../components/student/shared/Icon";
// import toast from "react-hot-toast";

// export default function StudentCertificates() {
//   const [selectedCertificate, setSelectedCertificate] = useState(null);

//   const certificates = [
//     {
//       id: 1,
//       title: "Effective Communication Skills",
//       type: "Training Completion",
//       issuingOrganization: "eBench Campus",
//       issueDate: "Mar 15, 2026",
//       certificateId: "CERT-2026-EC-001",
//       status: "Verified",
//       thumbnail: null,
//       description: "Successfully completed the Effective Communication Skills training program",
//       skills: ["Verbal Communication", "Written Communication", "Presentation Skills"],
//     },
//     {
//       id: 2,
//       title: "React.js Fundamentals",
//       type: "Training Completion",
//       issuingOrganization: "eBench Campus",
//       issueDate: "Apr 10, 2026",
//       certificateId: "CERT-2026-RF-002",
//       status: "Verified",
//       thumbnail: null,
//       description: "Successfully completed the React.js Fundamentals training program",
//       skills: ["React Components", "State Management", "React Hooks", "React Router"],
//     },
//     {
//       id: 3,
//       title: "Software Development Internship",
//       type: "Internship Completion",
//       issuingOrganization: "TechCorp India Pvt Ltd",
//       issueDate: "Sep 30, 2026",
//       certificateId: "CERT-2026-SDI-003",
//       status: "Pending",
//       thumbnail: null,
//       description: "Successfully completed 6-month software development internship",
//       skills: ["Full Stack Development", "Team Collaboration", "Project Management"],
//     },
//   ];

//   const handleDownload = (certificateId) => {
//     toast.success("Certificate download started");
//     // In real app, this would trigger a PDF download
//   };

//   const handleVerify = (certificateId) => {
//     toast.success("Certificate verified successfully");
//   };

//   const handleShare = (certificateId) => {
//     toast.success("Certificate link copied to clipboard");
//   };

//   if (selectedCertificate) {
//     return (
//       <div className="space-y-6">
//         <Button variant="ghost" onClick={() => setSelectedCertificate(null)}>
//           <Icon name="chevronRight" className="w-4 h-4 rotate-180" />
//           Back to Certificates
//         </Button>

//         <Card className="p-8">
//           <div className="max-w-2xl mx-auto">
//             {/* Certificate Preview */}
//             <div className="border-4 border-double border-indigo-200 p-8 bg-gradient-to-br from-white to-indigo-50 rounded-lg">
//               <div className="text-center mb-6">
//                 <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
//                   <Icon name="certificate" className="w-8 h-8 text-white" />
//                 </div>
//                 <h2 className="text-xl font-bold text-slate-900">Certificate of Completion</h2>
//                 <p className="text-slate-500 mt-1">This is to certify that</p>
//               </div>

//               <div className="text-center my-8">
//                 <h1 className="text-3xl font-bold text-indigo-600">
//                   Aryan Mehta
//                 </h1>
//               </div>

//               <div className="text-center mb-6">
//                 <p className="text-slate-600">has successfully completed</p>
//                 <h3 className="text-xl font-semibold text-slate-900 mt-2">
//                   {selectedCertificate.title}
//                 </h3>
//                 <p className="text-slate-500 mt-1">{selectedCertificate.type}</p>
//               </div>

//               <div className="flex justify-center gap-8 my-8">
//                 <div className="text-center">
//                   <p className="text-sm text-slate-500">Issued On</p>
//                   <p className="font-medium text-slate-900">{selectedCertificate.issueDate}</p>
//                 </div>
//                 <div className="text-center">
//                   <p className="text-sm text-slate-500">Certificate ID</p>
//                   <p className="font-medium text-slate-900">{selectedCertificate.certificateId}</p>
//                 </div>
//               </div>

//               <div className="text-center mt-8 pt-6 border-t border-slate-200">
//                 <div className="flex items-center justify-center gap-2">
//                   <Badge status={selectedCertificate.status} />
//                   <span className="text-sm text-slate-500">Verified Certificate</span>
//                 </div>
//               </div>
//             </div>

//             {/* Certificate Details */}
//             <div className="mt-6 space-y-4">
//               <div>
//                 <h3 className="font-semibold text-slate-900 mb-2">Issuing Organization</h3>
//                 <p className="text-slate-600">{selectedCertificate.issuingOrganization}</p>
//               </div>
//               <div>
//                 <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
//                 <p className="text-slate-600">{selectedCertificate.description}</p>
//               </div>
//               <div>
//                 <h3 className="font-semibold text-slate-900 mb-2">Skills Covered</h3>
//                 <div className="flex flex-wrap gap-2">
//                   {selectedCertificate.skills.map((skill, index) => (
//                     <span
//                       key={index}
//                       className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Actions */}
//             <div className="flex gap-3 mt-6 justify-center">
//               <Button variant="primary" onClick={() => handleDownload(selectedCertificate.id)}>
//                 <Icon name="download" className="w-4 h-4" />
//                 Download PDF
//               </Button>
//               <Button variant="outline" onClick={() => handleShare(selectedCertificate.id)}>
//                 <Icon name="share" className="w-4 h-4" />
//                 Share
//               </Button>
//               <Button variant="ghost" onClick={() => handleVerify(selectedCertificate.id)}>
//                 <Icon name="check" className="w-4 h-4" />
//                 Verify
//               </Button>
//             </div>
//           </div>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-slate-900">Certificates</h1>
//         <p className="text-slate-500 mt-1">
//           View, download, and share your training and internship certificates
//         </p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
//               <Icon name="certificate" className="w-5 h-5 text-indigo-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">{certificates.length}</p>
//               <p className="text-xs text-slate-500">Total Certificates</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
//               <Icon name="check" className="w-5 h-5 text-emerald-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">
//                 {certificates.filter((c) => c.status === "Verified").length}
//               </p>
//               <p className="text-xs text-slate-500">Verified</p>
//             </div>
//           </div>
//         </Card>
//         <Card className="p-5">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
//               <Icon name="clock" className="w-5 h-5 text-amber-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-900">
//                 {certificates.filter((c) => c.status === "Pending").length}
//               </p>
//               <p className="text-xs text-slate-500">Pending</p>
//             </div>
//           </div>
//         </Card>
//       </div>

//       {/* Certificates Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {certificates.map((certificate) => (
//           <Card
//             key={certificate.id}
//             className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
//             onClick={() => setSelectedCertificate(certificate)}
//           >
//             {/* Certificate Thumbnail */}
//             <div className="h-48 bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center relative">
//               <Icon name="certificate" className="w-20 h-20 text-indigo-300" />
//               <div className="absolute top-3 right-3">
//                 <Badge status={certificate.status} />
//               </div>
//             </div>

//             <div className="p-5">
//               <div className="flex items-center gap-2 mb-2">
//                 <span className="text-xs text-slate-500">{certificate.type}</span>
//               </div>

//               <h3 className="font-semibold text-slate-900 mb-1">{certificate.title}</h3>
//               <p className="text-sm text-slate-500 mb-3">{certificate.issuingOrganization}</p>

//               <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
//                 <span className="flex items-center gap-1">
//                   <Icon name="calendar" className="w-3 h-3" />
//                   {certificate.issueDate}
//                 </span>
//               </div>

//               <div className="p-2 bg-slate-50 rounded-lg mb-3">
//                 <p className="text-xs text-slate-500">Certificate ID</p>
//                 <p className="text-sm font-medium text-slate-900">{certificate.certificateId}</p>
//               </div>

//               <div className="flex gap-2">
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   className="flex-1"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     handleDownload(certificate.id);
//                   }}
//                 >
//                   <Icon name="download" className="w-4 h-4" />
//                 </Button>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="flex-1"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     handleShare(certificate.id);
//                   }}
//                 >
//                   <Icon name="share" className="w-4 h-4" />
//                 </Button>
//               </div>
//             </div>
//           </Card>
//         ))}
//       </div>

//       {/* Verification Section */}
//       <Card className="p-6">
//         <h3 className="font-semibold text-slate-900 mb-4">Verify a Certificate</h3>
//         <div className="flex gap-3">
//           <input
//             type="text"
//             placeholder="Enter Certificate ID"
//             className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//           />
//           <Button variant="primary">Verify</Button>
//         </div>
//       </Card>
//     </div>
//   );
// }


//============================================

import { useState } from "react";
import toast from "react-hot-toast";
import Card from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { EmptyState, ErrorState, PageLoader } from "../../components/student/shared/States";
import { CERTIFICATE_TYPE_LABEL, fmtDate, humanize } from "../../components/student/shared/format";
import { useGetStudentCertificatesQuery } from "../../redux/services/studentApi";

export default function StudentCertificates() {
  const q = useGetStudentCertificatesQuery();
  const [copied, setCopied] = useState(null);

  if (q.isLoading) return <PageLoader rows={2} />;
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />;

  const certs = q.data?.certificates ?? [];

  const copy = async (no) => {
    try {
      await navigator.clipboard.writeText(no);
      setCopied(no);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      toast.error("Couldn't copy. Select the number and copy it manually.");
    }
  };

  return (
    <div>
      <PageHeader title="Certificates" description="Certificates issued to you after training and internships." />

      {certs.length === 0 ? (
        <EmptyState
          icon="certificate"
          title="No certificates yet"
          description="Complete a training program or internship and your certificate will appear here."
        />
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certs.map((c) => (
            <Card as="li" key={c.id} className="p-5 flex flex-col">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Icon name="certificate" className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-semibold text-[#0F2744]">{c.title}</h2>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {CERTIFICATE_TYPE_LABEL[c.certificate_type] || humanize(c.certificate_type)} · Issued {fmtDate(c.issued_at)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-lg bg-[#F4F8FD] px-3 py-2">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Certificate number</p>
                  <p className="text-sm font-medium text-[#0F2744] tabular-nums truncate">{c.certificate_no}</p>
                </div>
                <button
                  onClick={() => copy(c.certificate_no)}
                  className="text-xs font-medium text-[#2B7FFF] hover:underline shrink-0 inline-flex items-center gap-1"
                >
                  <Icon name={copied === c.certificate_no ? "check" : "copy"} className="w-3.5 h-3.5" />
                  {copied === c.certificate_no ? "Copied" : "Copy"}
                </button>
              </div>

              {c.file_url ? (
                <a
                  href={c.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 text-sm font-medium rounded-lg border border-[#B9D4F3] text-[#2B7FFF] hover:bg-[#EEF5FF] px-4 py-2 transition-colors"
                >
                  <Icon name="download" className="w-4 h-4" /> View certificate
                </a>
              ) : (
                <p className="mt-4 text-sm text-slate-400">File not available yet.</p>
              )}
            </Card>
          ))}
        </ul>
      )}
    </div>
  );
}
