import { api } from "./api";

// Same pattern as SubvendorApi: read the token at request time so it is
// always the current one (a module-level constant would go stale after login/logout).
const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});


export const studentApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // ==================== Authentication APIs ====================

    // API 1 - Student Signup
    studentSignup: builder.mutation({
      query: (data) => ({ url: "/student-signup", method: "POST", body: data }),
    }),

    // API 2 - Verify Signup OTP (shared with vendor)
    verifyStudentOtp: builder.mutation({
      query: (data) => ({ url: "/vendor/verify-otp", method: "POST", body: data }),
    }),

    // API 3 - Resend OTP (shared with vendor)
    resendStudentOtp: builder.mutation({
      query: (data) => ({
        url: "/vendor/resend-otp",
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      }),
    }),

    // API 4 - Student Login (shared with vendor)
    studentLogin: builder.mutation({
      query: (data) => ({ url: "/vendor/login", method: "POST", body: data }),
    }),

    // API 5 - Request Password Reset OTP (shared with vendor)
    requestStudentPasswordReset: builder.mutation({
      query: (data) => ({ url: "/vendor/request_password_reset", method: "POST", body: data }),
    }),

    // API 6 - Verify Password Reset OTP (shared with vendor)
    verifyStudentPasswordResetOtp: builder.mutation({
      query: (data) => ({ url: "/vendor/verify_password_reset_otp", method: "POST", body: data }),
    }),

    // API 7 - Reset Password (shared with vendor)
    resetStudentPassword: builder.mutation({
      query: (data) => ({ url: "/vendor/reset_password", method: "POST", body: data }),
    }),

    // ==================== Student Profile APIs ====================

    // API 8 - Upload Resume
    uploadStudentResume: builder.mutation({
      query: (formData) => ({ url: "/student/resume", method: "POST", headers: authHeaders(), body: formData, formData: true }),
      invalidatesTags: ["StudentProfile", "StudentDetails", "StudentDashboard", "StudentJourney", "StudentTimeline"],
    }),

    // API 9 - Update Student Profile
    updateStudentProfile: builder.mutation({
      query: (formData) => ({ url: "/student/profile", method: "PUT", headers: authHeaders(), body: formData, formData: true }),
      invalidatesTags: ["StudentProfile", "StudentDetails", "StudentDashboard", "StudentJourney"],
    }),

    // API 10 - Get Student Profile
    getStudentProfile: builder.query({
      query: () => ({ url: "/student/profile", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentProfile"],
    }),

    // ==================== Student Consent APIs ====================

    // API 11 - Grant Consent
    grantStudentConsent: builder.mutation({
      query: (data) => ({ url: "/student/consents", method: "POST", headers: authHeaders(), body: data }),
      invalidatesTags: ["StudentConsents", "StudentJourney", "StudentTimeline"],
    }),

    // API 12 - Get Consent History
    getStudentConsents: builder.query({
      query: () => ({ url: "/student/consents", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentConsents"],
    }),

    // API 13 - Revoke Consent
    revokeStudentConsent: builder.mutation({
      query: (consentType) => ({ url: `/student/consents/${consentType}/revoke`, method: "POST", headers: authHeaders() }),
      invalidatesTags: ["StudentConsents", "StudentJourney", "StudentTimeline"],
    }),

    // ==================== Student Dashboard and Journey APIs ====================

    // API 14 - Get Student Details
    getStudentDetails: builder.query({
      query: () => ({ url: "/student/me", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentDetails"],
    }),

    // API 15 - Student Dashboard
    getStudentDashboard: builder.query({
      query: () => ({ url: "/student/dashboard", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentDashboard"],
    }),

    // API 16 - Student Journey
    getStudentJourney: builder.query({
      query: () => ({ url: "/student/journey", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentJourney"],
    }),

    // ==================== Assessment APIs ====================

    // API 17 - Request Test Link
    requestTestLink: builder.mutation({
      query: (data) => ({ url: "/student/request-test-link", method: "POST", headers: authHeaders(), body: data }),
      invalidatesTags: ["StudentDashboard", "TestRequestHistory", "StudentTimeline"],
    }),

    // API 18 - Test Request History
    getTestRequestHistory: builder.query({
      query: () => ({ url: "/student/test-request-history", method: "GET", headers: authHeaders() }),
      providesTags: ["TestRequestHistory"],
    }),

    // API 19 - Assessment Results
    getStudentAssessments: builder.query({
      query: () => ({ url: "/student/assessments", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentAssessments"],
    }),

    // ==================== Training API (LEGACY - Use trainingApi for Postman flow endpoints) ====================

    // API 20 - Get Assigned Training (LEGACY - use trainingApi studentTrainings for /student/training/my)
    getStudentTraining: builder.query({
      query: () => ({ url: "/student/training", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentTraining"],
    }),

    // ==================== Internship APIs (LEGACY - Use trainingApi for Postman flow endpoints) ====================

    // API 21 - Get Student Internships (LEGACY - use trainingApi studentInternships for /student/training/internships)
    getStudentInternships: builder.query({
      query: () => ({ url: "/student/internship", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentInternships"],
    }),

    // API 22 - Submit Internship Work Log (LEGACY - use trainingApi submitWorkLog for /student/training/internships/{assignment_id}/logs)
    submitInternshipWorkLog: builder.mutation({
      query: (data) => ({ url: "/student/internship/work-logs", method: "POST", headers: authHeaders(), body: data }),
      invalidatesTags: ["StudentInternships", "StudentJourney", "StudentTimeline"],
    }),

    // ==================== Certificate API (LEGACY - Use trainingApi studentCertificates for /student/training/certificates/all) ====================

    // API 23 - Get Certificates (LEGACY)
    getStudentCertificates: builder.query({
      query: () => ({ url: "/student/certificates", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentCertificates"],
    }),

    // ==================== Activity Timeline API ====================

    // API 24 - Get Student Timeline
    getStudentTimeline: builder.query({
      query: (limit = 20) => ({ url: `/student/timeline?limit=${limit}`, method: "GET", headers: authHeaders() }),
      providesTags: ["StudentTimeline"],
    }),

    // ==================== First Login APIs (Campus-added students) ====================

    // API 25 - Request First Login OTP
    requestFirstLoginOtp: builder.mutation({
      query: (data) => ({ url: "/student/first-login/request-otp", method: "POST", body: data }),
    }),

    // API 26 - Complete First Login (Verify OTP and Set Password)
    completeFirstLogin: builder.mutation({
      query: (data) => ({ url: "/student/first-login/complete", method: "POST", body: data }),
    }),

    // ==================== Campus Student APIs ====================

    // API 27 - Get Student Campuses
    getStudentCampuses: builder.query({
      query: () => ({ url: "/student/campuses", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentCampuses"],
    }),

    // API 28 - Get Assigned Tests
    getAssignedTests: builder.query({
      query: () => ({ url: "/student/assigned-tests", method: "GET", headers: authHeaders() }),
      providesTags: ["AssignedTests"],
    }),

    // API 29 - Start Assigned Test
    startAssignedTest: builder.mutation({
      query: ({ flow, sessionId }) => ({
        url: `/student/assigned-tests/${flow}/${sessionId}/start`,
        method: "POST",
        headers: authHeaders(),
      }),
      invalidatesTags: ["AssignedTests"],
    }),

    // API 30 - Get Student Lifecycle
    getStudentLifecycle: builder.query({
      query: () => ({ url: "/student/lifecycle", method: "GET", headers: authHeaders() }),
      providesTags: ["StudentLifecycle"],
    }),

    // API 31 - Get Assessment Report
    getAssessmentReport: builder.query({
      query: ({ flow, attemptId }) => ({
        url: `/student/assessments/${flow}/${attemptId}`,
        method: "GET",
        headers: authHeaders(),
      }),
      providesTags: ["AssessmentReport"],
    }),
  }),
});

export const {
  // Authentication
  useStudentSignupMutation,
  useVerifyStudentOtpMutation,
  useResendStudentOtpMutation,
  useStudentLoginMutation,
  useRequestStudentPasswordResetMutation,
  useVerifyStudentPasswordResetOtpMutation,
  useResetStudentPasswordMutation,

  // Profile
  useUploadStudentResumeMutation,
  useUpdateStudentProfileMutation,
  useGetStudentProfileQuery,

  // Consent
  useGrantStudentConsentMutation,
  useGetStudentConsentsQuery,
  useRevokeStudentConsentMutation,

  // Dashboard & Journey
  useGetStudentDetailsQuery,
  useGetStudentDashboardQuery,
  useGetStudentJourneyQuery,

  // Assessment
  useRequestTestLinkMutation,
  useGetTestRequestHistoryQuery,
  useGetStudentAssessmentsQuery,

  // Training
  useGetStudentTrainingQuery,

  // Internship (LEGACY - use trainingApi for Postman flow endpoints)
  useGetStudentInternshipsQuery,
  useSubmitInternshipWorkLogMutation,

  // Certificate (LEGACY - use trainingApi for Postman flow endpoints)
  useGetStudentCertificatesQuery,

  // Timeline
  useGetStudentTimelineQuery,

  // First Login APIs
  useRequestFirstLoginOtpMutation,
  useCompleteFirstLoginMutation,

  // Campus Student APIs
  useGetStudentCampusesQuery,
  useGetAssignedTestsQuery,
  useStartAssignedTestMutation,
  useGetStudentLifecycleQuery,
  useGetAssessmentReportQuery,
} = studentApi;