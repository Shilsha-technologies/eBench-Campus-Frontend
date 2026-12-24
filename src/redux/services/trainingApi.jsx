// import { api } from './api';

// export const trainingApi = api.injectEndpoints({
//   endpoints: (builder) => ({
//     // ==================== STAFF AUTHENTICATION (Steps 8–19) ====================

//     staffSignup: builder.mutation({
//       query: (data) => ({
//         url: '/staff/signup',
//         method: 'POST',
//         body: data,
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//       }),
//     }),

//     staffVerifyOtp: builder.mutation({
//       query: (data) => ({
//         url: '/staff/verify-otp',
//         method: 'POST',
//         body: data,
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//       }),
//     }),

//     staffResendOtp: builder.mutation({
//       query: (data) => ({
//         url: '/staff/resend-otp',
//         method: 'POST',
//         body: data,
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//       }),
//     }),

//     staffLogin: builder.mutation({
//       query: (credentials) => ({
//         url: '/staff/login',
//         method: 'POST',
//         body: credentials,
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//       }),
//     }),

//     staffRequestPasswordReset: builder.mutation({
//       query: (data) => ({
//         url: '/staff/request-password-reset',
//         method: 'POST',
//         body: data,
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//       }),
//     }),

//     staffVerifyPasswordResetOtp: builder.mutation({
//       query: (data) => ({
//         url: '/staff/verify-password-reset-otp',
//         method: 'POST',
//         body: data,
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//       }),
//     }),

//     staffResetPassword: builder.mutation({
//       query: (data) => ({
//         url: '/staff/reset-password',
//         method: 'POST',
//         body: data,
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//       }),
//     }),

//     staffSetInitialPassword: builder.mutation({
//       query: (data) => ({
//         url: '/staff/set-initial-password',
//         method: 'POST',
//         body: data,
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//       }),
//     }),

//     staffProfile: builder.query({
//       query: () => ({
//         url: '/staff/profile',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['StaffProfile'],
//     }),

//     updateStaffProfile: builder.mutation({
//       query: (data) => ({
//         url: '/staff/profile',
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['StaffProfile'],
//     }),

//     staffChangePassword: builder.mutation({
//       query: (data) => ({
//         url: '/staff/change-password',
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//     }),

//     staffLogout: builder.mutation({
//       query: () => ({
//         url: '/staff/logout',
//         method: 'POST',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//     }),

//     // ==================== ADMIN (Steps 1–7, 20–42, 79–80) ====================


//     createStaff: builder.mutation({
//       query: (data) => ({
//         url: '/admin/training/staff',
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Staff'],
//     }),

//     listStaff: builder.query({
//       query: (params) => ({
//         url: '/admin/training/staff',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['Staff'],
//     }),

//     getStaff: builder.query({
//       query: (staffId) => ({
//         url: `/admin/training/staff/${staffId}`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, staffId) => [{ type: 'Staff', id: staffId }],
//     }),

//     updateStaff: builder.mutation({
//       query: ({ staffId, ...data }) => ({
//         url: `/admin/training/staff/${staffId}`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Staff'],
//     }),

//     approveStaff: builder.mutation({
//       query: ({ staffId, action }) => ({
//         url: `/admin/training/staff/${staffId}/approval`,
//         method: 'PUT',
//         body: { action },
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Staff'],
//     }),

//     updateStaffStatus: builder.mutation({
//       query: ({ staffId, isDisabled }) => ({
//         url: `/admin/training/staff/${staffId}/status`,
//         method: 'PUT',
//         body: { is_disabled: isDisabled },
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Staff'],
//     }),

//     createProgram: builder.mutation({
//       query: (data) => ({
//         url: '/admin/training/programs',
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Programs'],
//     }),

//     listPrograms: builder.query({
//       query: (params) => ({
//         url: '/admin/training/programs',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['Programs'],
//     }),

//     getProgram: builder.query({
//       query: (programId) => ({
//         url: `/admin/training/programs/${programId}`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, programId) => [{ type: 'Programs', id: programId }],
//     }),

//     updateProgram: builder.mutation({
//       query: ({ programId, ...data }) => ({
//         url: `/admin/training/programs/${programId}`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Programs'],
//     }),

//     deleteProgram: builder.mutation({
//       query: (programId) => ({
//         url: `/admin/training/programs/${programId}`,
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['Programs'],
//     }),

//     createBatch: builder.mutation({
//       query: (data) => ({
//         url: '/admin/training/batches',
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Batches'],
//     }),

//     listBatches: builder.query({
//       query: (params) => ({
//         url: '/admin/training/batches',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['Batches'],
//     }),

//     getBatch: builder.query({
//       query: (batchId) => ({
//         url: `/admin/training/batches/${batchId}`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, batchId) => [{ type: 'Batches', id: batchId }],
//     }),

//     assignTrainerToBatch: builder.mutation({
//       query: ({ batchId, trainerId }) => ({
//         url: `/admin/training/batches/${batchId}/trainer`,
//         method: 'PUT',
//         body: { trainer_id: trainerId },
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Batches'],
//     }),

//     bulkAssignBatches: builder.mutation({
//       query: ({ trainerId, batchIds }) => ({
//         url: `/admin/training/staff/${trainerId}/assign-batches`,
//         method: 'POST',
//         body: { batch_ids: batchIds },
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Batches', 'Staff'],
//     }),

//     updateBatch: builder.mutation({
//       query: ({ batchId, ...data }) => ({
//         url: `/admin/training/batches/${batchId}`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Batches'],
//     }),

//     deleteBatch: builder.mutation({
//       query: (batchId) => ({
//         url: `/admin/training/batches/${batchId}`,
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['Batches'],
//     }),

//     enrollStudents: builder.mutation({
//       query: ({ batchId, students }) => ({
//         url: `/admin/training/batches/${batchId}/enroll`,
//         method: 'POST',
//         body: { students },
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Batches', 'Enrollments'],
//     }),

//     getBatchEnrollments: builder.query({
//       query: (batchId) => ({
//         url: `/admin/training/batches/${batchId}/enrollments`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, batchId) => [{ type: 'Enrollments', id: batchId }],
//     }),

//     dropEnrollment: builder.mutation({
//       query: (enrollmentId) => ({
//         url: `/admin/training/enrollments/${enrollmentId}`,
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['Enrollments'],
//     }),

//     generateRecommendations: builder.mutation({
//       query: (data = {}) => ({
//         url: '/admin/training/recommendations/generate',
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Recommendations'],
//     }),

//     listRecommendations: builder.query({
//       query: (params) => ({
//         url: '/admin/training/recommendations',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['Recommendations'],
//     }),

//     dismissRecommendation: builder.mutation({
//       query: (recoId) => ({
//         url: `/admin/training/recommendations/${recoId}/dismiss`,
//         method: 'PUT',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['Recommendations'],
//     }),

//     assignRecommendation: builder.mutation({
//       query: ({ recoId, ...data }) => ({
//         url: `/admin/training/recommendations/${recoId}/assign`,
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['Recommendations'],
//     }),

//     assignMentor: builder.mutation({
//       query: (data) => ({
//         url: '/admin/training/mentor-assignments',
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['MentorAssignments'],
//     }),

//     listMentorAssignments: builder.query({
//       query: (params) => ({
//         url: '/admin/training/mentor-assignments',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['MentorAssignments'],
//     }),

//     getMentorAssignment: builder.query({
//       query: (assignmentId) => ({
//         url: `/admin/training/mentor-assignments/${assignmentId}`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, assignmentId) => [
//         { type: 'MentorAssignments', id: assignmentId },
//       ],
//     }),

//     updateMentorAssignment: builder.mutation({
//       query: ({ assignmentId, ...data }) => ({
//         url: `/admin/training/mentor-assignments/${assignmentId}`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['MentorAssignments'],
//     }),

//     getTrainingDashboard: builder.query({
//       query: () => ({
//         url: '/admin/training/dashboard',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['Dashboard'],
//     }),

//     getActivityLog: builder.query({
//       query: (params) => ({
//         url: '/admin/training/activity',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['ActivityLog'],
//     }),

//     // ==================== TRAINER (Steps 43–61, 70) ====================

//     trainerDashboard: builder.query({
//       query: () => ({
//         url: '/trainer/dashboard',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['TrainerDashboard'],
//     }),

//     trainerBatches: builder.query({
//       query: (params) => ({
//         url: '/trainer/batches',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['TrainerBatches'],
//     }),

//     trainerBatchStudents: builder.query({
//       query: (batchId) => ({
//         url: `/trainer/batches/${batchId}/students`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, batchId) => [{ type: 'TrainerBatches', id: batchId }],
//     }),

//     createSession: builder.mutation({
//       query: ({ batchId, ...data }) => ({
//         url: `/trainer/batches/${batchId}/sessions`,
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['TrainerSessions'],
//     }),

//     trainerSessions: builder.query({
//       query: (batchId) => ({
//         url: `/trainer/batches/${batchId}/sessions`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, batchId) => [{ type: 'TrainerSessions', id: batchId }],
//     }),

//     updateSession: builder.mutation({
//       query: ({ sessionId, ...data }) => ({
//         url: `/trainer/sessions/${sessionId}`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['TrainerSessions'],
//     }),

//     deleteSession: builder.mutation({
//       query: (sessionId) => ({
//         url: `/trainer/sessions/${sessionId}`,
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['TrainerSessions'],
//     }),

//     markAttendance: builder.mutation({
//       query: ({ sessionId, ...data }) => ({
//         url: `/trainer/sessions/${sessionId}/attendance`,
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['TrainerSessions'],
//     }),

//     getSessionAttendance: builder.query({
//       query: (sessionId) => ({
//         url: `/trainer/sessions/${sessionId}/attendance`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, sessionId) => [{ type: 'TrainerSessions', id: sessionId }],
//     }),

//     addMaterial: builder.mutation({
//       query: ({ batchId, ...data }) => ({
//         url: `/trainer/batches/${batchId}/materials`,
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['TrainerMaterials'],
//     }),

//     trainerMaterials: builder.query({
//       query: (batchId) => ({
//         url: `/trainer/batches/${batchId}/materials`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, batchId) => [{ type: 'TrainerMaterials', id: batchId }],
//     }),

//     updateMaterial: builder.mutation({
//       query: ({ materialId, ...data }) => ({
//         url: `/trainer/materials/${materialId}`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['TrainerMaterials'],
//     }),

//     deleteMaterial: builder.mutation({
//       query: (materialId) => ({
//         url: `/trainer/materials/${materialId}`,
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['TrainerMaterials'],
//     }),

//     createAssignment: builder.mutation({
//       query: ({ batchId, ...data }) => ({
//         url: `/trainer/batches/${batchId}/assignments`,
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['TrainerAssignments'],
//     }),

//     trainerAssignments: builder.query({
//       query: (batchId) => ({
//         url: `/trainer/batches/${batchId}/assignments`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, batchId) => [{ type: 'TrainerAssignments', id: batchId }],
//     }),

//     updateAssignment: builder.mutation({
//       query: ({ assignmentId, ...data }) => ({
//         url: `/trainer/assignments/${assignmentId}`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['TrainerAssignments'],
//     }),

//     deleteAssignment: builder.mutation({
//       query: (assignmentId) => ({
//         url: `/trainer/assignments/${assignmentId}`,
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['TrainerAssignments'],
//     }),

//     assignmentSubmissions: builder.query({
//       query: (assignmentId) => ({
//         url: `/trainer/assignments/${assignmentId}/submissions`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, assignmentId) => [
//         { type: 'TrainerAssignments', id: assignmentId },
//       ],
//     }),

//     gradeSubmission: builder.mutation({
//       query: ({ submissionId, ...data }) => ({
//         url: `/trainer/submissions/${submissionId}/grade`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['TrainerAssignments'],
//     }),

//     completeEnrollment: builder.mutation({
//       query: (enrollmentId) => ({
//         url: `/trainer/enrollments/${enrollmentId}/complete`,
//         method: 'POST',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['Enrollments'],
//     }),

//     // ==================== STUDENT (Steps 62–69) ====================

//     studentTrainings: builder.query({
//       query: () => ({
//         url: '/student/training',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['StudentTraining'],
//     }),

//     studentTrainingDetail: builder.query({
//       query: (enrollmentId) => ({
//         url: `/student/training/${enrollmentId}`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, enrollmentId) => [
//         { type: 'StudentTraining', id: enrollmentId },
//       ],
//     }),

//     completeMaterial: builder.mutation({
//       query: ({ enrollmentId, materialId }) => ({
//         url: `/student/training/${enrollmentId}/materials/${materialId}/complete`,
//         method: 'POST',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       invalidatesTags: ['StudentTraining'],
//     }),

//     submitAssignment: builder.mutation({
//       query: ({ enrollmentId, assignmentId, ...data }) => ({
//         url: `/student/training/${enrollmentId}/assignments/${assignmentId}/submit`,
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['StudentTraining'],
//     }),

//     studentCertificates: builder.query({
//       query: () => ({
//         url: '/student/certificates',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['StudentCertificates'],
//     }),

//     studentInternships: builder.query({
//       query: () => ({
//         url: '/student/internship',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['StudentInternships'],
//     }),

//     submitTrainingWorkLog: builder.mutation({
//       query: ({ assignmentId, ...data }) => ({
//         url: `/student/training/internships/${assignmentId}/logs`,
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['StudentInternships'],
//     }),

//     resubmitWorkLog: builder.mutation({
//       query: ({ logId, ...data }) => ({
//         url: `/student/training/internships/logs/${logId}`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['StudentInternships'],
//     }),

//     // ==================== MENTOR (Steps 71–75) ====================

//     mentorDashboard: builder.query({
//       query: () => ({
//         url: '/mentor/dashboard',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['MentorDashboard'],
//     }),

//     mentorInterns: builder.query({
//       query: (params) => ({
//         url: '/mentor/interns',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['MentorInterns'],
//     }),

//     mentorInternLogs: builder.query({
//       query: (assignmentId) => ({
//         url: `/mentor/interns/${assignmentId}/logs`,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: (result, error, assignmentId) => [{ type: 'MentorInterns', id: assignmentId }],
//     }),

//     reviewWorkLog: builder.mutation({
//       query: ({ logId, ...data }) => ({
//         url: `/mentor/logs/${logId}/review`,
//         method: 'PUT',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['MentorInterns'],
//     }),

//     submitInternReview: builder.mutation({
//       query: ({ assignmentId, ...data }) => ({
//         url: `/mentor/interns/${assignmentId}/reviews`,
//         method: 'POST',
//         body: data,
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       }),
//       invalidatesTags: ['MentorInterns'],
//     }),

//     // ==================== CAMPUS (Steps 76–78) ====================

//     campusTrainingSummary: builder.query({
//       query: () => ({
//         url: '/campus/training/summary',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['CampusTraining'],
//     }),

//     campusTrainingStudents: builder.query({
//       query: (params) => ({
//         url: '/campus/training/students',
//         params,
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['CampusTraining'],
//     }),

//     campusTrainingReport: builder.query({
//       query: () => ({
//         url: '/campus/training/report.csv',
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       }),
//       providesTags: ['CampusTraining'],
//     }),
//   }),
// });

// export const {
//   // Staff auth
//   useStaffSignupMutation,
//   useStaffVerifyOtpMutation,
//   useStaffResendOtpMutation,
//   useStaffLoginMutation,
//   useStaffRequestPasswordResetMutation,
//   useStaffVerifyPasswordResetOtpMutation,
//   useStaffResetPasswordMutation,
//   useStaffSetInitialPasswordMutation,
//   useStaffProfileQuery,
//   useUpdateStaffProfileMutation,
//   useStaffChangePasswordMutation,
//   useStaffLogoutMutation,

//   useCreateStaffMutation,
//   useListStaffQuery,
//   useGetStaffQuery,
//   useUpdateStaffMutation,
//   useApproveStaffMutation,
//   useUpdateStaffStatusMutation,

//   // Programs
//   useCreateProgramMutation,
//   useListProgramsQuery,
//   useGetProgramQuery,
//   useUpdateProgramMutation,
//   useDeleteProgramMutation,

//   // Batches
//   useCreateBatchMutation,
//   useListBatchesQuery,
//   useGetBatchQuery,
//   useAssignTrainerToBatchMutation,
//   useBulkAssignBatchesMutation,
//   useUpdateBatchMutation,
//   useDeleteBatchMutation,

//   // Enrollments
//   useEnrollStudentsMutation,
//   useGetBatchEnrollmentsQuery,
//   useDropEnrollmentMutation,

//   // Recommendations
//   useGenerateRecommendationsMutation,
//   useListRecommendationsQuery,
//   useDismissRecommendationMutation,
//   useAssignRecommendationMutation,

//   // Mentor assignments
//   useAssignMentorMutation,
//   useListMentorAssignmentsQuery,
//   useGetMentorAssignmentQuery,
//   useUpdateMentorAssignmentMutation,

//   // Dashboard & activity
//   useGetTrainingDashboardQuery,
//   useGetActivityLogQuery,

//   // Trainer
//   useTrainerDashboardQuery,
//   useTrainerBatchesQuery,
//   useTrainerBatchStudentsQuery,
//   useCreateSessionMutation,
//   useTrainerSessionsQuery,
//   useUpdateSessionMutation,
//   useDeleteSessionMutation,
//   useMarkAttendanceMutation,
//   useGetSessionAttendanceQuery,
//   useAddMaterialMutation,
//   useTrainerMaterialsQuery,
//   useUpdateMaterialMutation,
//   useDeleteMaterialMutation,
//   useCreateAssignmentMutation,
//   useTrainerAssignmentsQuery,
//   useUpdateAssignmentMutation,
//   useDeleteAssignmentMutation,
//   useAssignmentSubmissionsQuery,
//   useGradeSubmissionMutation,
//   useCompleteEnrollmentMutation,

//   // Student
//   useStudentTrainingsQuery,
//   useStudentTrainingDetailQuery,
//   useCompleteMaterialMutation,
//   useSubmitAssignmentMutation,
//   useStudentCertificatesQuery,
//   useStudentInternshipsQuery,
//   useSubmitTrainingWorkLogMutation,
//   useResubmitWorkLogMutation,

//   // Mentor
//   useMentorDashboardQuery,
//   useMentorInternsQuery,
//   useMentorInternLogsQuery,
//   useReviewWorkLogMutation,
//   useSubmitInternReviewMutation,

//   // Campus
//   useCampusTrainingSummaryQuery,
//   useCampusTrainingStudentsQuery,
//   useCampusTrainingReportQuery,
// } = trainingApi;



//=================================  ===============================================


// src/redux/services/trainingApi.js
import { api } from './api';

export const trainingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // ==================== STAFF AUTHENTICATION ====================

    staffSignup: builder.mutation({
      query: (data) => ({
        url: '/staff/signup',
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      }),
    }),

    staffVerifyOtp: builder.mutation({
      query: (data) => ({
        url: '/staff/verify-otp',
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      }),
    }),

    staffResendOtp: builder.mutation({
      query: (data) => ({
        url: '/staff/resend-otp',
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      }),
    }),

    staffLogin: builder.mutation({
      query: (credentials) => ({
        url: '/staff/login',
        method: 'POST',
        body: credentials,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      }),
    }),

    staffRequestPasswordReset: builder.mutation({
      query: (data) => ({
        url: '/staff/request-password-reset',
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      }),
    }),

    staffVerifyPasswordResetOtp: builder.mutation({
      query: (data) => ({
        url: '/staff/verify-password-reset-otp',
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      }),
    }),

    staffResetPassword: builder.mutation({
      query: (data) => ({
        url: '/staff/reset-password',
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      }),
    }),

    staffSetInitialPassword: builder.mutation({
      query: (data) => ({
        url: '/staff/set-initial-password',
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      }),
    }),

    staffProfile: builder.query({
      query: () => ({
        url: '/staff/profile',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['StaffProfile'],
    }),

    updateStaffProfile: builder.mutation({
      query: (data) => ({
        url: '/staff/profile',
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['StaffProfile'],
    }),

    staffChangePassword: builder.mutation({
      query: (data) => ({
        url: '/staff/change-password',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
    }),

    staffLogout: builder.mutation({
      query: () => ({
        url: '/staff/logout',
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
    }),

    // ==================== ADMIN — STAFF ====================

    createStaff: builder.mutation({
      query: (data) => ({
        url: '/admin/training/staff',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Staff'],
    }),

    listStaff: builder.query({
      query: (params) => ({
        url: '/admin/training/staff',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['Staff'],
    }),

    getStaff: builder.query({
      query: (staffId) => ({
        url: `/admin/training/staff/${staffId}`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, staffId) => [{ type: 'Staff', id: staffId }],
    }),

    updateStaff: builder.mutation({
      query: ({ staffId, ...data }) => ({
        url: `/admin/training/staff/${staffId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Staff'],
    }),

    approveStaff: builder.mutation({
      query: ({ staffId, action }) => ({
        url: `/admin/training/staff/${staffId}/approval`,
        method: 'PUT',
        body: { action },
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Staff'],
    }),

    updateStaffStatus: builder.mutation({
      query: ({ staffId, isDisabled }) => ({
        url: `/admin/training/staff/${staffId}/status`,
        method: 'PUT',
        body: { is_disabled: isDisabled },
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Staff'],
    }),

    // ==================== ADMIN — PROGRAMS ====================

    createProgram: builder.mutation({
      query: (data) => ({
        url: '/admin/training/programs',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Programs'],
    }),

    listPrograms: builder.query({
      query: (params) => ({
        url: '/admin/training/programs',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['Programs'],
    }),

    getProgram: builder.query({
      query: (programId) => ({
        url: `/admin/training/programs/${programId}`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, programId) => [{ type: 'Programs', id: programId }],
    }),

    updateProgram: builder.mutation({
      query: ({ programId, ...data }) => ({
        url: `/admin/training/programs/${programId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Programs'],
    }),

    deleteProgram: builder.mutation({
      query: (programId) => ({
        url: `/admin/training/programs/${programId}`,
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['Programs'],
    }),

    // ==================== ADMIN — BATCHES ====================

    createBatch: builder.mutation({
      query: (data) => ({
        url: '/admin/training/batches',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches'],
    }),

    listBatches: builder.query({
      query: (params) => ({
        url: '/admin/training/batches',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['Batches'],
    }),

    getBatch: builder.query({
      query: (batchId) => ({
        url: `/admin/training/batches/${batchId}`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, batchId) => [{ type: 'Batches', id: batchId }],
    }),

    assignTrainerToBatch: builder.mutation({
      query: ({ batchId, trainerId }) => ({
        url: `/admin/training/batches/${batchId}/trainer`,
        method: 'PUT',
        body: { trainer_id: trainerId },
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches'],
    }),

    // Step 1 — Assign many batches to a trainer (skips rather than fails per batch)
    bulkAssignBatches: builder.mutation({
      query: ({ trainerId, batchIds }) => ({
        url: `/admin/training/staff/${trainerId}/assign-batches`,
        method: 'POST',
        body: { batch_ids: batchIds },
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches', 'Staff'],
    }),

    updateBatch: builder.mutation({
      query: ({ batchId, ...data }) => ({
        url: `/admin/training/batches/${batchId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches'],
    }),

    deleteBatch: builder.mutation({
      query: (batchId) => ({
        url: `/admin/training/batches/${batchId}`,
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['Batches'],
    }),

    // ==================== ADMIN — ENROLLMENTS ====================

    enrollStudents: builder.mutation({
      query: ({ batchId, students }) => ({
        url: `/admin/training/batches/${batchId}/enroll`,
        method: 'POST',
        body: { students },
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches', 'Enrollments'],
    }),

    getBatchEnrollments: builder.query({
      query: (batchId) => ({
        url: `/admin/training/batches/${batchId}/enrollments`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, batchId) => [{ type: 'Enrollments', id: batchId }],
    }),

    dropEnrollment: builder.mutation({
      query: (enrollmentId) => ({
        url: `/admin/training/enrollments/${enrollmentId}`,
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['Enrollments'],
    }),

    // Step 30 — Admin manual completion of an enrollment
    adminCompleteEnrollment: builder.mutation({
      query: (enrollmentId) => ({
        url: `/admin/training/enrollments/${enrollmentId}/complete`,
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Enrollments'],
    }),

    // ==================== ADMIN — RECOMMENDATIONS ====================

    generateRecommendations: builder.mutation({
      query: (data = {}) => ({
        url: '/admin/training/recommendations/generate',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Recommendations'],
    }),

    listRecommendations: builder.query({
      query: (params) => ({
        url: '/admin/training/recommendations',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['Recommendations'],
    }),

    dismissRecommendation: builder.mutation({
      query: (recoId) => ({
        url: `/admin/training/recommendations/${recoId}/dismiss`,
        method: 'PUT',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['Recommendations'],
    }),

    assignRecommendation: builder.mutation({
      query: ({ recoId, ...data }) => ({
        url: `/admin/training/recommendations/${recoId}/assign`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Recommendations'],
    }),

    // ==================== ADMIN — MENTOR ASSIGNMENTS ====================

    assignMentor: builder.mutation({
      query: (data) => ({
        url: '/admin/training/mentor-assignments',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['MentorAssignments'],
    }),

    listMentorAssignments: builder.query({
      query: (params) => ({
        url: '/admin/training/mentor-assignments',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['MentorAssignments'],
    }),

    getMentorAssignment: builder.query({
      query: (assignmentId) => ({
        url: `/admin/training/mentor-assignments/${assignmentId}`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, assignmentId) => [
        { type: 'MentorAssignments', id: assignmentId },
      ],
    }),

    updateMentorAssignment: builder.mutation({
      query: ({ assignmentId, ...data }) => ({
        url: `/admin/training/mentor-assignments/${assignmentId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['MentorAssignments'],
    }),

    // ==================== ADMIN — DASHBOARD & ACTIVITY ====================

    getTrainingDashboard: builder.query({
      query: () => ({
        url: '/admin/training/dashboard',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['Dashboard'],
    }),

    getActivityLog: builder.query({
      query: (params) => ({
        url: '/admin/training/activity',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['ActivityLog'],
    }),

    // ==================== ADMIN — EXTERNAL COURSES (Steps 27–29) ====================

    // Step 27 — Assign external course
    assignExternalCourse: builder.mutation({
      query: ({ programId, ...data }) => ({
        url: `/admin/training/programs/${programId}/enroll`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Enrollments'],
    }),

    // Step 28 — List external enrollments
    programEnrollments: builder.query({
      query: (programId) => ({
        url: `/admin/training/programs/${programId}/enrollments`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, programId) => [
        { type: 'Enrollments', id: programId },
      ],
    }),

    // Step 29 — Sync vendor progress
    syncVendorProgress: builder.mutation({
      query: (programId) => ({
        url: `/admin/training/programs/${programId}/sync`,
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Enrollments'],
    }),

    // ==================== TRAINER — DASHBOARD & BATCHES ====================

    // Step 2
    trainerDashboard: builder.query({
      query: () => ({
        url: '/trainer/dashboard',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['TrainerDashboard'],
    }),

    // Step 3
    trainerBatches: builder.query({
      query: (params) => ({
        url: '/trainer/batches',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['TrainerBatches'],
    }),

    // Step 4
    trainerBatchStudents: builder.query({
      query: (batchId) => ({
        url: `/trainer/batches/${batchId}/students`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, batchId) => [
        { type: 'TrainerBatches', id: batchId },
      ],
    }),

    // ==================== TRAINER — SESSIONS (Steps 5–10) ====================

    // Step 5
    createSession: builder.mutation({
      query: ({ batchId, ...data }) => ({
        url: `/trainer/batches/${batchId}/sessions`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerSessions'],
    }),

    // Step 6
    trainerSessions: builder.query({
      query: (batchId) => ({
        url: `/trainer/batches/${batchId}/sessions`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, batchId) => [
        { type: 'TrainerSessions', id: batchId },
      ],
    }),

    // Step 7
    updateSession: builder.mutation({
      query: ({ sessionId, ...data }) => ({
        url: `/trainer/sessions/${sessionId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerSessions'],
    }),

    // Step 8
    deleteSession: builder.mutation({
      query: (sessionId) => ({
        url: `/trainer/sessions/${sessionId}`,
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['TrainerSessions'],
    }),

    // Step 9
    markAttendance: builder.mutation({
      query: ({ sessionId, ...data }) => ({
        url: `/trainer/sessions/${sessionId}/attendance`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerSessions'],
    }),

    // Step 10
    getSessionAttendance: builder.query({
      query: (sessionId) => ({
        url: `/trainer/sessions/${sessionId}/attendance`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, sessionId) => [
        { type: 'TrainerSessions', id: sessionId },
      ],
    }),

    // ==================== TRAINER — MATERIALS (Steps 11–14) ====================

    // Step 11
    addMaterial: builder.mutation({
      query: ({ batchId, ...data }) => ({
        url: `/trainer/batches/${batchId}/materials`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerMaterials'],
    }),

    // Step 12
    trainerMaterials: builder.query({
      query: (batchId) => ({
        url: `/trainer/batches/${batchId}/materials`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, batchId) => [
        { type: 'TrainerMaterials', id: batchId },
      ],
    }),

    // Step 13
    updateMaterial: builder.mutation({
      query: ({ materialId, ...data }) => ({
        url: `/trainer/materials/${materialId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerMaterials'],
    }),

    // Step 14
    deleteMaterial: builder.mutation({
      query: (materialId) => ({
        url: `/trainer/materials/${materialId}`,
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['TrainerMaterials'],
    }),

    // ==================== TRAINER — ASSIGNMENTS (Steps 15–21) ====================

    // Step 15
    createAssignment: builder.mutation({
      query: ({ batchId, ...data }) => ({
        url: `/trainer/batches/${batchId}/assignments`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerAssignments'],
    }),

    // Step 16
    trainerAssignments: builder.query({
      query: (batchId) => ({
        url: `/trainer/batches/${batchId}/assignments`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, batchId) => [
        { type: 'TrainerAssignments', id: batchId },
      ],
    }),

    // Step 17
    updateAssignment: builder.mutation({
      query: ({ assignmentId, ...data }) => ({
        url: `/trainer/assignments/${assignmentId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerAssignments'],
    }),

    // Step 18
    deleteAssignment: builder.mutation({
      query: (assignmentId) => ({
        url: `/trainer/assignments/${assignmentId}`,
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['TrainerAssignments'],
    }),

    // Step 19
    assignmentSubmissions: builder.query({
      query: (assignmentId) => ({
        url: `/trainer/assignments/${assignmentId}/submissions`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, assignmentId) => [
        { type: 'TrainerAssignments', id: assignmentId },
      ],
    }),

    // Step 20
    gradeSubmission: builder.mutation({
      query: ({ submissionId, ...data }) => ({
        url: `/trainer/submissions/${submissionId}/grade`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerAssignments'],
    }),

    // Step 21
    completeEnrollment: builder.mutation({
      query: (enrollmentId) => ({
        url: `/trainer/enrollments/${enrollmentId}/complete`,
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['Enrollments'],
    }),

    // ==================== STUDENT (Steps 22–26) ====================

    // Step 22 — FIXED path: /student/training/my
    studentTrainings: builder.query({
      query: () => ({
        url: '/student/training',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['StudentTraining'],
    }),

    studentTrainingDetail: builder.query({
      query: (enrollmentId) => ({
        url: `/student/training/${enrollmentId}`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, enrollmentId) => [
        { type: 'StudentTraining', id: enrollmentId },
      ],
    }),

    completeMaterial: builder.mutation({
      query: ({ enrollmentId, materialId }) => ({
        url: `/student/training/${enrollmentId}/materials/${materialId}/complete`,
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      invalidatesTags: ['StudentTraining'],
    }),

    // Step 23
    submitAssignment: builder.mutation({
      query: ({ enrollmentId, assignmentId, ...data }) => ({
        url: `/student/training/${enrollmentId}/assignments/${assignmentId}/submit`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['StudentTraining'],
    }),

    // Step 24 — FIXED path: /student/training/certificates/all
    studentCertificates: builder.query({
      query: () => ({
        url: '/student/certificates',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['StudentCertificates'],
    }),

    // Step 25 — FIXED path: /student/training/internships
    studentInternships: builder.query({
      query: () => ({
        url: '/student/internships',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['StudentInternships'],
    }),

    submitTrainingWorkLog: builder.mutation({
      query: ({ assignmentId, ...data }) => ({
        url: `/student/training/internships/${assignmentId}/logs`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['StudentInternships'],
    }),

    // Step 26
    resubmitWorkLog: builder.mutation({
      query: ({ logId, ...data }) => ({
        url: `/student/training/internships/logs/${logId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['StudentInternships'],
    }),

    // ==================== MENTOR ====================

    mentorDashboard: builder.query({
      query: () => ({
        url: '/mentor/dashboard',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['MentorDashboard'],
    }),

    mentorInterns: builder.query({
      query: (params) => ({
        url: '/mentor/interns',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['MentorInterns'],
    }),

    mentorInternLogs: builder.query({
      query: (assignmentId) => ({
        url: `/mentor/interns/${assignmentId}/logs`,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: (result, error, assignmentId) => [
        { type: 'MentorInterns', id: assignmentId },
      ],
    }),

    reviewWorkLog: builder.mutation({
      query: ({ logId, ...data }) => ({
        url: `/mentor/logs/${logId}/review`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['MentorInterns'],
    }),

    submitInternReview: builder.mutation({
      query: ({ assignmentId, ...data }) => ({
        url: `/mentor/interns/${assignmentId}/reviews`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['MentorInterns'],
    }),

    // ==================== CAMPUS (Step 31) ====================

    campusTrainingSummary: builder.query({
      query: () => ({
        url: '/campus/training/summary',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['CampusTraining'],
    }),

    campusTrainingStudents: builder.query({
      query: (params) => ({
        url: '/campus/training/students',
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['CampusTraining'],
    }),

    // Step 31
    campusTrainingReport: builder.query({
      query: () => ({
        url: '/campus/training/report.csv',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }),
      providesTags: ['CampusTraining'],
    }),
  }),
});

export const {
  // Staff auth
  useStaffSignupMutation,
  useStaffVerifyOtpMutation,
  useStaffResendOtpMutation,
  useStaffLoginMutation,
  useStaffRequestPasswordResetMutation,
  useStaffVerifyPasswordResetOtpMutation,
  useStaffResetPasswordMutation,
  useStaffSetInitialPasswordMutation,
  useStaffProfileQuery,
  useUpdateStaffProfileMutation,
  useStaffChangePasswordMutation,
  useStaffLogoutMutation,

  // Admin — staff
  useCreateStaffMutation,
  useListStaffQuery,
  useGetStaffQuery,
  useUpdateStaffMutation,
  useApproveStaffMutation,
  useUpdateStaffStatusMutation,

  // Programs
  useCreateProgramMutation,
  useListProgramsQuery,
  useGetProgramQuery,
  useUpdateProgramMutation,
  useDeleteProgramMutation,

  // Batches
  useCreateBatchMutation,
  useListBatchesQuery,
  useGetBatchQuery,
  useAssignTrainerToBatchMutation,
  useBulkAssignBatchesMutation,
  useUpdateBatchMutation,
  useDeleteBatchMutation,

  // Enrollments
  useEnrollStudentsMutation,
  useGetBatchEnrollmentsQuery,
  useDropEnrollmentMutation,
  useAdminCompleteEnrollmentMutation,

  // Recommendations
  useGenerateRecommendationsMutation,
  useListRecommendationsQuery,
  useDismissRecommendationMutation,
  useAssignRecommendationMutation,

  // Mentor assignments
  useAssignMentorMutation,
  useListMentorAssignmentsQuery,
  useGetMentorAssignmentQuery,
  useUpdateMentorAssignmentMutation,

  // Dashboard & activity
  useGetTrainingDashboardQuery,
  useGetActivityLogQuery,

  // Admin — external courses (Steps 27–29)
  useAssignExternalCourseMutation,
  useProgramEnrollmentsQuery,
  useSyncVendorProgressMutation,

  // Trainer
  useTrainerDashboardQuery,
  useTrainerBatchesQuery,
  useTrainerBatchStudentsQuery,
  useCreateSessionMutation,
  useTrainerSessionsQuery,
  useUpdateSessionMutation,
  useDeleteSessionMutation,
  useMarkAttendanceMutation,
  useGetSessionAttendanceQuery,
  useAddMaterialMutation,
  useTrainerMaterialsQuery,
  useUpdateMaterialMutation,
  useDeleteMaterialMutation,
  useCreateAssignmentMutation,
  useTrainerAssignmentsQuery,
  useUpdateAssignmentMutation,
  useDeleteAssignmentMutation,
  useAssignmentSubmissionsQuery,
  useGradeSubmissionMutation,
  useCompleteEnrollmentMutation,

  // Student
  useStudentTrainingsQuery,
  useStudentTrainingDetailQuery,
  useCompleteMaterialMutation,
  useSubmitAssignmentMutation,
  useStudentCertificatesQuery,
  useStudentInternshipsQuery,
  useSubmitTrainingWorkLogMutation,
  useResubmitWorkLogMutation,

  // Mentor
  useMentorDashboardQuery,
  useMentorInternsQuery,
  useMentorInternLogsQuery,
  useReviewWorkLogMutation,
  useSubmitInternReviewMutation,

  // Campus
  useCampusTrainingSummaryQuery,
  useCampusTrainingStudentsQuery,
  useCampusTrainingReportQuery,
} = trainingApi;