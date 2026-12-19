// import { useState } from "react";
// import Card from "../../components/student/shared/Card";
// import Button from "../../components/student/shared/Button";
// import Icon from "../../components/student/shared/Icon";
// import toast from "react-hot-toast";

// export default function StudentSettings() {
//   const [activeTab, setActiveTab] = useState("account");
//   const [saving, setSaving] = useState(false);

//   const [accountData, setAccountData] = useState({
//     firstName: "Aryan",
//     lastName: "Mehta",
//     email: "aryan.mehta@gmail.com",
//     phone: "+91 9876543210",
//     studentId: "STU2024001",
//   });

//   const [passwordData, setPasswordData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const [notificationPreferences, setNotificationPreferences] = useState({
//     emailNotifications: true,
//     pushNotifications: true,
//     assessmentReminders: true,
//     trainingUpdates: true,
//     internshipUpdates: true,
//     marketingEmails: false,
//   });

//   const [privacySettings, setPrivacySettings] = useState({
//     profileVisibility: "public",
//     showEmail: false,
//     showPhone: false,
//     allowMessages: true,
//   });

//   const handleAccountSave = async () => {
//     setSaving(true);
//     // Simulate API call
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     setSaving(false);
//     toast.success("Account information updated successfully");
//   };

//   const handlePasswordChange = async (e) => {
//     e.preventDefault();
//     if (passwordData.newPassword !== passwordData.confirmPassword) {
//       toast.error("Passwords do not match");
//       return;
//     }
//     if (passwordData.newPassword.length < 8) {
//       toast.error("Password must be at least 8 characters");
//       return;
//     }
//     setSaving(true);
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     setSaving(false);
//     setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
//     toast.success("Password changed successfully");
//   };

//   const handleNotificationSave = async () => {
//     setSaving(true);
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     setSaving(false);
//     toast.success("Notification preferences updated");
//   };

//   const handlePrivacySave = async () => {
//     setSaving(true);
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     setSaving(false);
//     toast.success("Privacy settings updated");
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
//         <p className="text-slate-500 mt-1">
//           Manage your account, security, and preferences
//         </p>
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-2 border-b border-slate-200">
//         {["account", "security", "notifications", "privacy"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
//               activeTab === tab
//                 ? "border-indigo-600 text-indigo-600"
//                 : "border-transparent text-slate-500 hover:text-slate-700"
//             }`}
//           >
//             {tab.charAt(0).toUpperCase() + tab.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Tab Content */}
//       {activeTab === "account" && (
//         <Card className="p-6">
//           <h3 className="font-semibold text-slate-900 mb-4">Account Information</h3>
//           <div className="space-y-4">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   First Name
//                 </label>
//                 <input
//                   type="text"
//                   value={accountData.firstName}
//                   onChange={(e) =>
//                     setAccountData({ ...accountData, firstName: e.target.value })
//                   }
//                   className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Last Name
//                 </label>
//                 <input
//                   type="text"
//                   value={accountData.lastName}
//                   onChange={(e) =>
//                     setAccountData({ ...accountData, lastName: e.target.value })
//                   }
//                   className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 value={accountData.email}
//                 disabled
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500"
//               />
//               <p className="text-xs text-slate-500 mt-1">Email cannot be changed</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Phone
//               </label>
//               <input
//                 type="tel"
//                 value={accountData.phone}
//                 onChange={(e) =>
//                   setAccountData({ ...accountData, phone: e.target.value })
//                 }
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Student ID
//               </label>
//               <input
//                 type="text"
//                 value={accountData.studentId}
//                 disabled
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500"
//               />
//               <p className="text-xs text-slate-500 mt-1">Student ID cannot be changed</p>
//             </div>
//             <div className="flex justify-end">
//               <Button variant="primary" onClick={handleAccountSave} disabled={saving}>
//                 {saving ? "Saving..." : "Save Changes"}
//               </Button>
//             </div>
//           </div>
//         </Card>
//       )}

//       {activeTab === "security" && (
//         <Card className="p-6">
//           <h3 className="font-semibold text-slate-900 mb-4">Change Password</h3>
//           <form onSubmit={handlePasswordChange} className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Current Password
//               </label>
//               <input
//                 type="password"
//                 value={passwordData.currentPassword}
//                 onChange={(e) =>
//                   setPasswordData({ ...passwordData, currentPassword: e.target.value })
//                 }
//                 required
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 New Password
//               </label>
//               <input
//                 type="password"
//                 value={passwordData.newPassword}
//                 onChange={(e) =>
//                   setPasswordData({ ...passwordData, newPassword: e.target.value })
//                 }
//                 required
//                 minLength={8}
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//               />
//               <p className="text-xs text-slate-500 mt-1">
//                 Password must be at least 8 characters
//               </p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Confirm New Password
//               </label>
//               <input
//                 type="password"
//                 value={passwordData.confirmPassword}
//                 onChange={(e) =>
//                   setPasswordData({ ...passwordData, confirmPassword: e.target.value })
//                 }
//                 required
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//               />
//             </div>
//             <div className="flex justify-end">
//               <Button variant="primary" type="submit" disabled={saving}>
//                 {saving ? "Changing..." : "Change Password"}
//               </Button>
//             </div>
//           </form>

//           <div className="mt-8 pt-6 border-t border-slate-200">
//             <h3 className="font-semibold text-slate-900 mb-4">Security Tips</h3>
//             <ul className="space-y-2 text-sm text-slate-600">
//               <li className="flex items-start gap-2">
//                 <Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5" />
//                 Use a strong password with a mix of letters, numbers, and symbols
//               </li>
//               <li className="flex items-start gap-2">
//                 <Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5" />
//                 Don't share your password with anyone
//               </li>
//               <li className="flex items-start gap-2">
//                 <Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5" />
//                 Change your password regularly
//               </li>
//             </ul>
//           </div>
//         </Card>
//       )}

//       {activeTab === "notifications" && (
//         <Card className="p-6">
//           <h3 className="font-semibold text-slate-900 mb-4">Notification Preferences</h3>
//           <div className="space-y-4">
//             {Object.entries(notificationPreferences).map(([key, value]) => (
//               <div key={key} className="flex items-center justify-between py-2">
//                 <div>
//                   <p className="text-sm font-medium text-slate-900">
//                     {key
//                       .replace(/([A-Z])/g, " $1")
//                       .replace(/^./, (str) => str.toUpperCase())
//                       .trim()}
//                   </p>
//                   <p className="text-xs text-slate-500">
//                     {key === "emailNotifications" && "Receive notifications via email"}
//                     {key === "pushNotifications" && "Receive push notifications in browser"}
//                     {key === "assessmentReminders" && "Get reminded about upcoming assessments"}
//                     {key === "trainingUpdates" && "Stay updated on training progress"}
//                     {key === "internshipUpdates" && "Get internship-related notifications"}
//                     {key === "marketingEmails" && "Receive promotional emails"}
//                   </p>
//                 </div>
//                 <label className="relative inline-flex items-center cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={value}
//                     onChange={(e) =>
//                       setNotificationPreferences({
//                         ...notificationPreferences,
//                         [key]: e.target.checked,
//                       })
//                     }
//                     className="sr-only peer"
//                   />
//                   <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
//                 </label>
//               </div>
//             ))}
//             <div className="flex justify-end pt-4">
//               <Button
//                 variant="primary"
//                 onClick={handleNotificationSave}
//                 disabled={saving}
//               >
//                 {saving ? "Saving..." : "Save Preferences"}
//               </Button>
//             </div>
//           </div>
//         </Card>
//       )}

//       {activeTab === "privacy" && (
//         <Card className="p-6">
//           <h3 className="font-semibold text-slate-900 mb-4">Privacy Settings</h3>
//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">
//                 Profile Visibility
//               </label>
//               <select
//                 value={privacySettings.profileVisibility}
//                 onChange={(e) =>
//                   setPrivacySettings({
//                     ...privacySettings,
//                     profileVisibility: e.target.value,
//                   })
//                 }
//                 className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//               >
//                 <option value="public">Public - Visible to all employers</option>
//                 <option value="private">Private - Only visible to matched employers</option>
//                 <option value="hidden">Hidden - Not visible to anyone</option>
//               </select>
//             </div>
//             <div className="flex items-center justify-between py-2">
//               <div>
//                 <p className="text-sm font-medium text-slate-900">Show Email</p>
//                 <p className="text-xs text-slate-500">
//                   Allow employers to see your email address
//                 </p>
//               </div>
//               <label className="relative inline-flex items-center cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={privacySettings.showEmail}
//                   onChange={(e) =>
//                     setPrivacySettings({
//                       ...privacySettings,
//                       showEmail: e.target.checked,
//                     })
//                   }
//                   className="sr-only peer"
//                 />
//                 <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
//               </label>
//             </div>
//             <div className="flex items-center justify-between py-2">
//               <div>
//                 <p className="text-sm font-medium text-slate-900">Show Phone</p>
//                 <p className="text-xs text-slate-500">
//                   Allow employers to see your phone number
//                 </p>
//               </div>
//               <label className="relative inline-flex items-center cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={privacySettings.showPhone}
//                   onChange={(e) =>
//                     setPrivacySettings({
//                       ...privacySettings,
//                       showPhone: e.target.checked,
//                     })
//                   }
//                   className="sr-only peer"
//                 />
//                 <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
//               </label>
//             </div>
//             <div className="flex items-center justify-between py-2">
//               <div>
//                 <p className="text-sm font-medium text-slate-900">Allow Messages</p>
//                 <p className="text-xs text-slate-500">
//                   Allow employers to send you messages
//                 </p>
//               </div>
//               <label className="relative inline-flex items-center cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={privacySettings.allowMessages}
//                   onChange={(e) =>
//                     setPrivacySettings({
//                       ...privacySettings,
//                       allowMessages: e.target.checked,
//                     })
//                   }
//                   className="sr-only peer"
//                 />
//                 <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
//               </label>
//             </div>
//             <div className="flex justify-end pt-4">
//               <Button
//                 variant="primary"
//                 onClick={handlePrivacySave}
//                 disabled={saving}
//               >
//                 {saving ? "Saving..." : "Save Settings"}
//               </Button>
//             </div>
//           </div>
//         </Card>
//       )}
//     </div>
//   );
// }


//=====================================

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { Field, inputClass } from "../../components/student/shared/Field";
import { ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtDate, getErrorMessage } from "../../components/student/shared/format";
import { appPath } from "../../libs/appPath";
import {
  useGetStudentDetailsQuery,
  useGetStudentProfileQuery,
  useRequestStudentPasswordResetMutation,
  useResetStudentPasswordMutation,
  useVerifyStudentPasswordResetOtpMutation,
} from "../../redux/services/studentApi";

/* Password change = the shared 3-call reset flow (request OTP -> verify OTP -> set password),
   because students have no "current password" endpoint. */
function PasswordCard({ email }) {
  const [step, setStep] = useState("start"); // start | verify | reset | done
  const [otp, setOtp] = useState("");
  const [pw, setPw] = useState({ next: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const [requestOtp, { isLoading: sending }] = useRequestStudentPasswordResetMutation();
  const [verifyOtp, { isLoading: verifying }] = useVerifyStudentPasswordResetOtpMutation();
  const [resetPassword, { isLoading: resetting }] = useResetStudentPasswordMutation();

  const send = async () => {
    setError("");
    try {
      await requestOtp({ email }).unwrap();
      toast.success("We sent a 6-digit code to your email");
      setStep("verify");
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't send the code."));
    }
  };

  const verify = async (e) => {
    e.preventDefault();
    if (!otp.trim()) return setError("Enter the code from your email");
    setError("");
    try {
      await verifyOtp({ email, otp: otp.trim() }).unwrap();
      setStep("reset");
    } catch (err) {
      setError(getErrorMessage(err, "That code didn't work."));
    }
  };

  const reset = async (e) => {
    e.preventDefault();
    // The API never compares confirm_password with new_password, so we must.
    if (pw.next.length < 8) return setError("Use at least 8 characters");
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(pw.next)) return setError("Include an uppercase letter, a lowercase letter and a number");
    if (pw.next !== pw.confirm) return setError("Passwords don't match");
    setError("");
    try {
      await resetPassword({ email, new_password: pw.next, confirm_password: pw.confirm }).unwrap();
      toast.success("Password changed");
      setPw({ next: "", confirm: "" });
      setOtp("");
      setStep("done");
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't change your password."));
    }
  };

  return (
    <Card>
      <CardHeader title="Password" description="We confirm it's you with a code sent to your email." />
      <div className="p-5">
        {step === "start" && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-slate-600">Codes go to <strong className="text-[#0F2744]">{email}</strong>.</p>
            <Button variant="secondary" loading={sending} onClick={send}>
              <Icon name="mail" className="w-4 h-4" /> Email me a code
            </Button>
          </div>
        )}

        {step === "verify" && (
          <form onSubmit={verify} className="space-y-4 max-w-sm" noValidate>
            <Field label="6-digit code" htmlFor="otp" error={error} hint="The code is valid for 5 minutes.">
              <input id="otp" inputMode="numeric" autoComplete="one-time-code" className={inputClass(error)} value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={10} />
            </Field>
            <div className="flex items-center gap-3">
              <Button type="submit" loading={verifying}>Verify code</Button>
              <button type="button" onClick={send} disabled={sending} className="text-sm font-medium text-[#2B7FFF] hover:underline disabled:opacity-50">
                Send a new code
              </button>
            </div>
          </form>
        )}

        {step === "reset" && (
          <form onSubmit={reset} className="space-y-4 max-w-sm" noValidate>
            <Field label="New password" htmlFor="np" hint="At least 8 characters with upper, lower case and a number.">
              <div className="relative">
                <input id="np" type={show ? "text" : "password"} autoComplete="new-password" className={`${inputClass()} pr-10`} value={pw.next} onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))} />
                <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icon name={show ? "eyeOff" : "eye"} className="w-4 h-4" />
                </button>
              </div>
            </Field>
            <Field label="Confirm new password" htmlFor="cp" error={error}>
              <input id="cp" type={show ? "text" : "password"} autoComplete="new-password" className={inputClass(error)} value={pw.confirm} onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))} />
            </Field>
            <Button type="submit" loading={resetting}>Change password</Button>
          </form>
        )}

        {step === "done" && (
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-emerald-700 flex items-center gap-2">
              <Icon name="check" className="w-4 h-4" /> Your password has been changed.
            </p>
            <Button variant="ghost" size="sm" onClick={() => setStep("start")}>Done</Button>
          </div>
        )}
      </div>
    </Card>
  );
}

export default function StudentSettings() {
  const navigate = useNavigate();
  const me = useGetStudentDetailsQuery();
  const profile = useGetStudentProfileQuery();

  if (me.isLoading || profile.isLoading) return <PageLoader rows={2} />;
  if (me.isError) return <ErrorState error={me.error} onRetry={me.refetch} />;

  const s = me.data?.student ?? {};
  const email = s.email || profile.data?.profile?.email;

  const signOut = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.replace(appPath("/login")); // full reload clears the cached data too
  };

  return (
    <div className="max-w-3xl">
      <PageHeader title="Settings" description="Your account and sign-in." />
      <div className="space-y-6">
        <Card>
          <CardHeader
            title="Account"
            action={<Button variant="ghost" size="sm" onClick={() => navigate("/student/profile")}>Edit profile</Button>}
          />
          <dl className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
            {[
              ["Name", s.name],
              ["Student ID", s.student_id],
              ["Email", s.email],
              ["Mobile", s.mobile || profile.data?.profile?.phone],
              ["Member since", fmtDate(s.member_since)],
              ["Status", s.journey_status_label],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-slate-500">{k}</dt>
                <dd className="text-[#0F2744] font-medium mt-0.5 break-words">{v || "—"}</dd>
              </div>
            ))}
          </dl>
        </Card>

        {email && <PasswordCard email={email} />}

        <Card>
          <CardHeader title="Privacy" description="Choose how your profile and results are used." />
          <div className="p-5">
            <Button variant="secondary" onClick={() => navigate("/student/privacy")}>
              <Icon name="shield" className="w-4 h-4" /> Manage consent
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader title="Sign out" description="You'll need to log in again on this device." />
          <div className="p-5">
            <Button variant="danger" onClick={signOut}>
              <Icon name="logout" className="w-4 h-4" /> Sign out
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
