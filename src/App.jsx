import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { lazy, useEffect } from "react";
import "./App.css";
import ProtectedRoute from "./libs/ProtectedRoute";
import SubVendorLogin from "./page/subVendor/Login";
import DashboardHome from "./page/subVendor/DashboardHome";
import { onMessage } from "firebase/messaging";
import { initializeMessaging } from "./Firebase/Firebase";
import toast from "react-hot-toast";
import AdminForgetPassword from "./components/admin/AdminForgetPassword";
import { AuthProvider } from "./libs/AuthProvider";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { StudentProvider } from "./context/StudentContext";
import AssessmentManagement from "./page/admin/Assessment";
import CodingTest from "./page/coding/CodingTest";
import ComingSoon from "./libs/ComingSoon";

/* =========================
  Lazy Loaded Layout
========================= */
const DashboardLayout = lazy(() =>
  import("./components/ui/Layout/DashboardLayout")
);

/* =========================
   Lazy Loaded Admin Pages
========================= */
const AdminDashboard = lazy(() => import("./page/AdminboardPage"));
const AdminSubscription = lazy(() => import("./page/AdminSubscription"));

const RoleManagement = lazy(() => import("./page/vendor/role/RoleManagement"));
const SubscriptionList = lazy(() =>
  import("./components/admin/SubscriptionList")
);
const AdminLoginPage = lazy(() => import("./components/admin/Login"));
const CampusManagement = lazy(() =>
  import("./components/admin/CampusManagement")
);

const CampusDetail = lazy(() =>
  import("./components/admin/CampusDetail")
);

/* =========================
   Lazy Loaded SuperAdmin Pages
========================= */
const SuperAdminLayout = lazy(() =>
  import("./components/admin/superadmin/SuperAdminLayout")
);
const SuperAdminDashboard = lazy(() =>
  import("./components/admin/superadmin/SuperAdminDashboard")
);
const StudentManagement = lazy(() =>
  import("./components/admin/StudentManagement")
);

/* =========================
   Lazy Loaded Training Pages
========================= */
const TrainingDashboard = lazy(() =>
  import("./page/admin/training/TrainingDashboard")
);
const StaffManagement = lazy(() =>
  import("./page/admin/training/StaffManagement")
);
const ProgramsManagement = lazy(() =>
  import("./page/admin/training/ProgramsManagement")
);
const BatchesManagement = lazy(() =>
  import("./page/admin/training/BatchesManagement")
);
const StudentEnrollment = lazy(() =>
  import("./page/admin/training/StudentEnrollment")
);
const TrainingRecommendations = lazy(() =>
  import("./page/admin/training/TrainingRecommendations")
);
const MentorAssignment = lazy(() =>
  import("./page/admin/training/MentorAssignment")
);
const ActivityLog = lazy(() =>
  import("./page/admin/training/ActivityLog")
);

const AdminSetting = lazy(() =>
  import("./components/admin/AdminSetting")
);

/* =========================
   Lazy Loaded Vendor Pages
========================= */
const VendorDashboard = lazy(() => import("./page/vendor/VendorDashboard"));
const UserManagement = lazy(() =>
  import("./page/vendor/user/UserManagement")
);
const Subscription = lazy(() =>
  import("./page/vendor/subscription/Subscription")
);
const ViewSubscription = lazy(() =>
  import("./page/vendor/subscription/ViewSubscription")
);
const CreditConsumptionHistory = lazy(() =>
  import("./page/vendor/subscription/CreditConsumptionHistory")
);
const Profile = lazy(() => import("./page/vendor/Profile"));
const ResultManagement = lazy(() =>
  import("./page/vendor/result/ResultManagement")
);
const CandidateDetailsPage = lazy(() =>
  import("./page/vendor/user/CandidateDetailsPage")
);

/* =========================
   Lazy Loaded Public Pages
========================= */
const LandingPage = lazy(() => import("./page/LandingPage"));

const Login = lazy(() => import("./page/Login-Updated"));
const Signup = lazy(() => import("./page/Signup"));
const OtpVerification = lazy(() => import("./page/OtpVerification"));
// const IntroAnalysisApp = lazy(() => import("./page/REsult"));
const IntroAnalysisApp = lazy(() => import("./page/Result"));

const IntroAnalysis = lazy(() => import("./page/IntroductionResult"));
const RecordPage = lazy(() => import("./page/Record"));
const VendorForgotPassword = lazy(() =>
  import("./page/ForgotPassword")
);
const ResetPassword = lazy(() => import("./page/ResetPassword"));
const CheckoutPage = lazy(() => import("./libs/CheckoutPage"));
const Cancel = lazy(() => import("./libs/Cancel"));
const Success = lazy(() => import("./libs/PaymentSuccess"));
const SuccessPageTest = lazy(() => import("./page/TestSuccess"));
const CheatingMessage = lazy(() => import("./page/CheatingMessage"));
const ProcessingPayment = lazy(() =>
  import("./page/vendor/subscription/VerifyPayments")
);
const PaymentSuccess = lazy(() =>
  import("./page/vendor/subscription/PaymentSucessPage")
);
const PaymentFailed = lazy(() =>
  import("./page/vendor/subscription/PaymentFailed")
);
const Unauthorized = lazy(() => import("./libs/UnauthorizedPage"));
const NotFound = lazy(() => import("./page/NotFound"));
const SubvendorResetPassword = lazy(() => import("./page/subVendor/SubvendorResetPassword"));
const ViewSubVendorDetails = lazy(() => import('./page/vendor/role/ViewSubVendor'));

const DashboardSubVendorLayout = lazy(() => import('./components/subvendor/DashboardLayout/DashboardLayout'));
const ProfileSection = lazy(() => import('./page/subVendor/SubVendorProfile'));

/* =========================
   Lazy Loaded Mentor Pages
========================= */
const MentorLogin = lazy(() => import('./page/mentor/Login'));
const MentorDashboard = lazy(() => import('./page/mentor/MentorDashboard'));
const MentorInterns = lazy(() => import('./page/mentor/MentorInterns'));

/* =========================
   Lazy Loaded Trainer Pages
========================= */
const TrainerLogin = lazy(() => import('./page/trainer/Login'));
const TrainerDashboard = lazy(() => import('./page/trainer/TrainerDashboard'));
const TrainerBatches = lazy(() => import('./page/trainer/TrainerBatches'));
const TrainerSessions = lazy(() => import('./page/trainer/TrainerSessions'));
const TrainerAttendance = lazy(() => import('./page/trainer/TrainerAttendance')); // ← ADDED
const TrainerMaterials = lazy(() => import('./page/trainer/TrainerMaterials'));
const TrainerAssignments = lazy(() => import('./page/trainer/TrainerAssignments'));
const TrainerResetPassword = lazy(() => import('./page/trainer/ResetPassword'));
const TrainerProfile = lazy(() => import('./page/trainer/TrainerProfile'));
const TrainerSettings = lazy(() => import('./page/trainer/TrainerSettings'));

/* =========================
   Lazy Loaded Campus Pages
========================= */
const CampusTrainingSummary = lazy(() => import('./page/campus/CampusTrainingSummary'));
const CampusResetPassword = lazy(() => import('./page/campus/ResetPassword'));
const CampusStudentManagement = lazy(() => import('./page/campus/StudentManagement'));

const MentorResetPassword = lazy(() => import('./page/mentor/ResetPassword'));

/* =========================
   Lazy Loaded Student Pages
========================= */
const StudentDashboardLayout = lazy(() => import('./components/student/DashboardLayout'));
const StudentDashboard = lazy(() => import('./page/student/Dashboard'));
const StudentProfile = lazy(() => import('./page/student/Profile'));
const StudentAssessments = lazy(() => import('./page/student/Assessments'));
const StudentTraining = lazy(() => import('./page/student/Training'));
const StudentAssignments = lazy(() => import('./page/student/Assignments'));
const StudentInternship = lazy(() => import('./page/student/Internship'));
const StudentWorkLogs = lazy(() => import('./page/student/WorkLogs'));
const StudentCertificates = lazy(() => import('./page/student/Certificates'));
const StudentProgress = lazy(() => import('./page/student/Progress'));
const StudentPrivacy = lazy(() => import('./page/student/Privacy'));
const StudentNotifications = lazy(() => import('./page/student/Notifications'));
const StudentSettings = lazy(() => import('./page/student/Settings'));
// First Login pages
const StudentFirstLoginOtp = lazy(() => import('./page/student/FirstLoginOtp'));
const StudentFirstLoginSetup = lazy(() => import('./page/student/FirstLoginSetup'));
// Legacy pages - kept for backward compatibility
const StudentRequestTest = lazy(() => import('./page/student/RequestTest'));
const StudentTestHistory = lazy(() => import('./page/student/TestHistory'));
const StudentResults = lazy(() => import('./page/student/Results'));
const StudentCredits = lazy(() => import('./page/student/Credits'));

/* =========================
   App Component
========================= */ //110011

const MentorDashboardLayout = lazy(() => import('./components/mentor/MentorDashboardLayout'));
const MentorSettings = lazy(() => import('./page/mentor/MentorSettings'));
const MentorProfile = lazy(() => import('./page/mentor/MentorProfile'));
const MentorReviews = lazy(() => import('./page/mentor/MentorReviews'));
const MentorWorkLogs = lazy(() => import('./page/mentor/MentorWorkLogs'));

const TrainerDashboardLayout = lazy(() => import('./components/trainer/TrainerDashboardLayout'));
const CampusDashboardLayout = lazy(() => import('./components/campus/CampusDashboardLayout'));


function App() {


  useEffect(() => {
    let unsubscribe;
    let isMounted = true;

    const setupNotifications = async () => {
      try {
        const messaging = await initializeMessaging();

        if (!messaging || !isMounted) return;

        unsubscribe = onMessage(messaging, (payload) => {
          toast.custom(
            (t) => (
              <div
                className={`bg-[#6090e2] text-white shadow-xl rounded-lg p-4 w-[260px]
              transform transition-all duration-500
              ${t.visible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0"
                  }`}
              >
                <p className="font-semibold text-sm">
                  {payload?.notification?.title}
                </p>

                <p className="text-xs mt-1 opacity-90">
                  {payload?.notification?.body}
                </p>
              </div>
            ),
            { position: "bottom-right" }
          );
        });
      } catch (error) {
        console.error("Notification setup failed:", error);
      }
    };

    setupNotifications();

    return () => {
      isMounted = false;
      unsubscribe?.();
    };
  }, []);

  return (
    <Provider store={store}>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Routes>

          {/* ===== Public Routes (Outside AuthProvider) ===== */}
          <Route
            path="/login"
            element={
              <Login />
            }
          />
          <Route
            path="/"
            element={
              <LandingPage />
            }
          />
          <Route
            path="/code-test"
            element={
              <CodingTest />
            }
          />
          <Route path="/reset-password/mentor" element={<MentorResetPassword />} />
          <Route path="/reset-password/trainer" element={<TrainerResetPassword />} />
          <Route path="/campus/reset-password/trainer" element={<CampusResetPassword />} />
          <Route path="/res" element={<IntroAnalysis />} />
          <Route path="/admin/forget-password" element={<AdminForgetPassword />} />
          <Route path="/admin-login" element={<AdminLoginPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/otp-verify" element={<OtpVerification />} />
          <Route path="/admin/otp-verify" element={<OtpVerification />} />
          <Route
            path="/candidate/start_test"
            element={<IntroAnalysisApp />}
          />
          <Route path="/admin-reset-password" element={<ResetPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/admin/reset-password" element={<ResetPassword />} />
          <Route path="/record" element={<RecordPage />} />
          <Route path="/success" element={<Success />} />
          <Route path="/test-success" element={<SuccessPageTest />} />
          <Route path="/cheating" element={<CheatingMessage />} />
          <Route path="/cancel" element={<Cancel />} />
          <Route path="/payment/cancel" element={<Cancel />} />
          <Route path="/checkout-page" element={<CheckoutPage />} />
          <Route
            path="/verify-payments"
            element={<ProcessingPayment />}
          />
          <Route
            path="/payment-success"
            element={<PaymentSuccess />}
          />
          <Route
            path="/forgot-password"
            element={<VendorForgotPassword />}
          />
          <Route
            path="/payment-failed"
            element={<PaymentFailed />}
          />
          <Route path="/employee/login" element={<SubVendorLogin />} />
          <Route path="/reset-password/subvendor" element={<SubvendorResetPassword />} />
          <Route path="/mentor/login" element={<MentorLogin />} />
          <Route path="/trainer/login" element={<TrainerLogin />} />
          <Route path="/student/first-login/otp" element={<StudentFirstLoginOtp />} />
          <Route path="/student/first-login/setup-password" element={<StudentFirstLoginSetup />} />

          {/* ===== Protected Routes (Inside AuthProvider) ===== */}
          <Route
            path="/*"
            element={
              <AuthProvider>
                <Routes>
                  {/* ===== SuperAdmin Routes ===== */}
                  <Route
                    path="/superadmin/*"
                    element={
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <SuperAdminLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="dashboard" element={<ComingSoon feature="SuperAdmin Dashboard" />} />
                    <Route path="users" element={<ComingSoon feature="Student Management" />} />
                    <Route path="campuses" element={<CampusManagement />} />
                    <Route path="campuses/:campusId" element={<CampusDetail />} />
                    <Route path="subscription" element={<SubscriptionList />} />
                    <Route path="Assesement" element={<AssessmentManagement />} />
                    <Route path="system" element={<SuperAdminDashboard />} />
                    <Route path="database" element={<SuperAdminDashboard />} />
                    <Route path="logs" element={<SuperAdminDashboard />} />
                    <Route path="settings" element={<AdminSetting />} />
                    {/* Training Module Routes */}
                    <Route path="training-dashboard" element={<TrainingDashboard />} />
                    <Route path="training-staff" element={<StaffManagement />} />
                    <Route path="training-programs" element={<ProgramsManagement />} />
                    <Route path="training-batches" element={<BatchesManagement />} />
                    <Route path="training-enrollment" element={<StudentEnrollment />} />
                    <Route path="training-recommendations" element={<TrainingRecommendations />} />
                    <Route path="training-mentor" element={<MentorAssignment />} />
                    <Route path="training-activity" element={<ActivityLog />} />
                  </Route>

                  {/* ===== Vendor Routes ===== */}
                  <Route
                    path="/vendor/*"
                    element={
                      <ProtectedRoute allowedRoles={["vendor"]}>
                        <DashboardLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="dashboard" element={<VendorDashboard />} />
                    <Route
                      path="candidates"
                      element={<UserManagement />}
                    />
                    <Route path="employee" element={<RoleManagement />} />
                    <Route
                      path="subscription/plan"
                      element={<Subscription />}
                    />
                    <Route
                      path="subscription/view"
                      element={<ViewSubscription />}
                    />
                    <Route
                      path="credit-consumption-history"
                      element={<CreditConsumptionHistory />}
                    />
                    <Route path="profile" element={<Profile />} />
                    <Route
                      path="results"
                      element={<ResultManagement />}
                    />
                    <Route
                      path="results/view"
                      element={<IntroAnalysis />}
                    />
                    <Route
                      path="candidates/:candidateId"
                      element={<CandidateDetailsPage />}
                    />
                    <Route path="employee/view" element={<ViewSubVendorDetails />} />
                  </Route>

                  {/* ===== Sub Vendor Routes ===== */}
                  <Route
                    path="/subvendor/*"
                    element={
                      <ProtectedRoute allowedRoles={["sub_vendor"]}>
                        <DashboardSubVendorLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="dashboard" element={<DashboardHome />} />
                    <Route path="user-management" element={<UserManagement />} />
                    <Route
                      path="result-management"
                      element={<ResultManagement />}
                    />
                    <Route
                      path="results/view"
                      element={<IntroAnalysis />}
                    />
                    <Route
                      path="user-management/:candidateId"
                      element={<CandidateDetailsPage />}
                    />
                    <Route
                      path="profile"
                      element={<ProfileSection />}
                    />
                  </Route>

                  {/* ===== Student Routes ===== */}
                  <Route
                    path="/student/*"
                    element={
                      <ProtectedRoute allowedRoles={["student"]}>
                        <StudentProvider>
                          <StudentDashboardLayout />
                        </StudentProvider>
                      </ProtectedRoute>
                    }
                  >
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="profile" element={<StudentProfile />} />
                    <Route path="assessments" element={<StudentAssessments />} />
                    <Route path="training" element={<StudentTraining />} />
                    <Route path="assignments" element={<StudentAssignments />} />
                    <Route path="internship" element={<StudentInternship />} />
                    <Route path="worklogs" element={<StudentWorkLogs />} />
                    <Route path="certificates" element={<StudentCertificates />} />
                    <Route path="progress" element={<StudentProgress />} />
                    <Route path="privacy" element={<StudentPrivacy />} />
                    <Route path="notifications" element={<StudentNotifications />} />
                    <Route path="settings" element={<StudentSettings />} />
                    {/* Legacy routes - kept for backward compatibility */}
                    <Route path="request" element={<StudentRequestTest />} />
                    <Route path="history" element={<StudentTestHistory />} />
                    <Route path="results" element={<StudentResults />} />
                    <Route path="credits" element={<StudentCredits />} />
                  </Route>

                  {/* ===== Mentor Routes ===== */}
                  <Route
                    path="/mentor/*"
                    element={
                      <ProtectedRoute allowedRoles={["mentor"]}>
                        <MentorDashboardLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="dashboard" element={<MentorDashboard />} />
                    <Route path="interns" element={<MentorInterns />} />
                    <Route path="logs" element={<MentorWorkLogs />} />
                    <Route path="reviews" element={<MentorReviews />} />
                    <Route path="profile" element={<MentorProfile />} />
                    <Route path="settings" element={<MentorSettings />} />
                  </Route>

                  {/* ===== Trainer Routes ===== */}
                  <Route
                    path="/trainer/*"
                    element={
                      <ProtectedRoute allowedRoles={["trainer"]}>
                        <TrainerDashboardLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<TrainerDashboard />} />
                    <Route path="batches" element={<TrainerBatches />} />
                    <Route path="sessions" element={<TrainerSessions />} />
                    <Route path="attendance" element={<TrainerAttendance />} />
                    <Route path="materials" element={<TrainerMaterials />} />
                    <Route path="assignments" element={<TrainerAssignments />} />
                    <Route path="profile" element={<TrainerProfile />} />
                    <Route path="settings" element={<TrainerSettings />} />
                  </Route>

                  {/* ===== Campus Training Routes ===== */}
                  <Route
                    path="/campus/*"
                    element={
                      <ProtectedRoute allowedRoles={["campus"]}>
                        <CampusDashboardLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="training-summary" element={<CampusTrainingSummary />} />
                    <Route path="students" element={<CampusStudentManagement />} />
                  </Route>
                </Routes>
              </AuthProvider>
            }
          />

          {/* ===== Fallback Routes ===== */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;