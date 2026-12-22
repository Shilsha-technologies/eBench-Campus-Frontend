import { api } from './api';

export const trainingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // ==================== STAFF AUTHENTICATION ENDPOINTS ====================

    // Staff login (for trainers and mentors)
    staffLogin: builder.mutation({
      query: (credentials) => ({
        url: '/staff/login',
        method: 'POST',
        body: credentials,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }),
    }),

    // Staff request password reset
    staffRequestPasswordReset: builder.mutation({
      query: (data) => ({
        url: '/staff/request-password-reset',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }),
    }),

    // Staff verify password reset OTP
    staffVerifyPasswordResetOtp: builder.mutation({
      query: (data) => ({
        url: '/staff/verify-password-reset-otp',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }),
    }),

    // Staff reset password
    staffResetPassword: builder.mutation({
      query: (data) => ({
        url: '/staff/reset-password',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }),
    }),

    // Staff set initial password
    staffSetInitialPassword: builder.mutation({
      query: (data) => ({
        url: '/staff/set-initial-password',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }),
    }),

    // Staff change password
    staffChangePassword: builder.mutation({
      query: (data) => ({
        url: '/staff/change-password',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
    }),

    // ==================== ADMIN ENDPOINTS ====================

    // Step 1: Admin Login
    adminLogin: builder.mutation({
      query: (credentials) => ({
        url: '/admin/login',
        method: 'POST',
        body: credentials,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }),
    }),

    // Step 2: Create trainer or mentor
    createStaff: builder.mutation({
      query: (data) => ({
        url: '/admin/training/staff',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Staff'],
    }),

    // Step 3: List staff
    listStaff: builder.query({
      query: (params) => ({
        url: '/admin/training/staff',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['Staff'],
    }),

    // Step 4: Get staff (new)
    getStaff: builder.query({
      query: (staffId) => ({
        url: `/admin/training/staff/${staffId}`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, staffId) => [{ type: 'Staff', id: staffId }],
    }),

    // Step 5: Update staff (new)
    updateStaff: builder.mutation({
      query: ({ staffId, ...data }) => ({
        url: `/admin/training/staff/${staffId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Staff'],
    }),

    // Step 6: Approve or reject staff
    approveStaff: builder.mutation({
      query: ({ staffId, action }) => ({
        url: `/admin/training/staff/${staffId}/approval`,
        method: 'PUT',
        body: { action },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Staff'],
    }),

    // Step 7: Enable or disable staff
    updateStaffStatus: builder.mutation({
      query: ({ staffId, isDisabled }) => ({
        url: `/admin/training/staff/${staffId}/status`,
        method: 'PUT',
        body: { is_disabled: isDisabled },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Staff'],
    }),

    // Step 20: Create program
    createProgram: builder.mutation({
      query: (data) => ({
        url: '/admin/training/programs',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Programs'],
    }),

    // Step 21: List programs
    listPrograms: builder.query({
      query: (params) => ({
        url: '/admin/training/programs',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['Programs'],
    }),

    // Step 22: Get program (new)
    getProgram: builder.query({
      query: (programId) => ({
        url: `/admin/training/programs/${programId}`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, programId) => [{ type: 'Programs', id: programId }],
    }),

    // Step 23: Update or deactivate program
    updateProgram: builder.mutation({
      query: ({ programId, ...data }) => ({
        url: `/admin/training/programs/${programId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Programs'],
    }),

    // Step 24: Delete program (new)
    deleteProgram: builder.mutation({
      query: (programId) => ({
        url: `/admin/training/programs/${programId}`,
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Programs'],
    }),

    // Step 25: Create batch
    createBatch: builder.mutation({
      query: (data) => ({
        url: '/admin/training/batches',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches'],
    }),

    // Step 26: List batches
    listBatches: builder.query({
      query: (params) => ({
        url: '/admin/training/batches',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['Batches'],
    }),

    // Step 27: Get batch (new)
    getBatch: builder.query({
      query: (batchId) => ({
        url: `/admin/training/batches/${batchId}`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, batchId) => [{ type: 'Batches', id: batchId }],
    }),

    // Step 28: Assign trainer to batch
    assignTrainerToBatch: builder.mutation({
      query: ({ batchId, trainerId }) => ({
        url: `/admin/training/batches/${batchId}/trainer`,
        method: 'PUT',
        body: { trainer_id: trainerId },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches'],
    }),

    // Step 29: Assign many batches
    bulkAssignBatches: builder.mutation({
      query: ({ trainerId, batchIds }) => ({
        url: `/admin/training/staff/${trainerId}/assign-batches`,
        method: 'POST',
        body: { batch_ids: batchIds },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches', 'Staff'],
    }),

    // Step 30: Update batch status or details
    updateBatch: builder.mutation({
      query: ({ batchId, ...data }) => ({
        url: `/admin/training/batches/${batchId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches'],
    }),

    // Step 31: Delete batch (new)
    deleteBatch: builder.mutation({
      query: (batchId) => ({
        url: `/admin/training/batches/${batchId}`,
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches'],
    }),

    // Step 32: Enroll students
    enrollStudents: builder.mutation({
      query: ({ batchId, students }) => ({
        url: `/admin/training/batches/${batchId}/enroll`,
        method: 'POST',
        body: { students },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Batches', 'Enrollments'],
    }),

    // Step 33: List enrollments
    getBatchEnrollments: builder.query({
      query: (batchId) => ({
        url: `/admin/training/batches/${batchId}/enrollments`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, batchId) => [{ type: 'Enrollments', id: batchId }],
    }),

    // Step 34: Drop student
    dropEnrollment: builder.mutation({
      query: (enrollmentId) => ({
        url: `/admin/training/enrollments/${enrollmentId}`,
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Enrollments'],
    }),

    // Step 35: Generate recommendations
    generateRecommendations: builder.mutation({
      query: (data = {}) => ({
        url: '/admin/training/recommendations/generate',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Recommendations'],
    }),

    // Step 36: List recommendations
    listRecommendations: builder.query({
      query: (params) => ({
        url: '/admin/training/recommendations',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['Recommendations'],
    }),

    // Step 37: Dismiss recommendation
    dismissRecommendation: builder.mutation({
      query: (recoId) => ({
        url: `/admin/training/recommendations/${recoId}/dismiss`,
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Recommendations'],
    }),

    // Step 38: Assign recommendation
    assignRecommendation: builder.mutation({
      query: ({ recoId, ...data }) => ({
        url: `/admin/training/recommendations/${recoId}/assign`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Recommendations'],
    }),

    // Step 39: Assign mentor (internship)
    assignMentor: builder.mutation({
      query: (data) => ({
        url: '/admin/training/mentor-assignments',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['MentorAssignments'],
    }),

    // Step 40: List mentor assignments (new)
    listMentorAssignments: builder.query({
      query: (params) => ({
        url: '/admin/training/mentor-assignments',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['MentorAssignments'],
    }),

    // Step 41: Get mentor assignment (new)
    getMentorAssignment: builder.query({
      query: (assignmentId) => ({
        url: `/admin/training/mentor-assignments/${assignmentId}`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, assignmentId) => [{ type: 'MentorAssignments', id: assignmentId }],
    }),

    // Step 42: Update, complete or cancel assignment (new)
    updateMentorAssignment: builder.mutation({
      query: ({ assignmentId, ...data }) => ({
        url: `/admin/training/mentor-assignments/${assignmentId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['MentorAssignments'],
    }),

    // Step 79: Admin dashboard
    getTrainingDashboard: builder.query({
      query: () => ({
        url: '/admin/training/dashboard',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['Dashboard'],
    }),

    // Step 80: Activity log
    getActivityLog: builder.query({
      query: (params) => ({
        url: '/admin/training/activity',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['ActivityLog'],
    }),

    // ==================== TRAINER ENDPOINTS ====================
    
    // Step 43: Trainer dashboard
    trainerDashboard: builder.query({
      query: () => ({
        url: '/trainer/dashboard',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['TrainerDashboard'],
    }),

    // Step 44: My batches
    trainerBatches: builder.query({
      query: (params) => ({
        url: '/trainer/batches',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['TrainerBatches'],
    }),

    // Step 45: Batch students
    trainerBatchStudents: builder.query({
      query: (batchId) => ({
        url: `/trainer/batches/${batchId}/students`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, batchId) => [{ type: 'TrainerBatches', id: batchId }],
    }),

    // Step 46: Create session
    createSession: builder.mutation({
      query: ({ batchId, ...data }) => ({
        url: `/trainer/batches/${batchId}/sessions`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerSessions'],
    }),

    // Step 47: List sessions
    trainerSessions: builder.query({
      query: (batchId) => ({
        url: `/trainer/batches/${batchId}/sessions`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, batchId) => [{ type: 'TrainerSessions', id: batchId }],
    }),

    // Step 48: Update, complete or cancel session
    updateSession: builder.mutation({
      query: ({ sessionId, ...data }) => ({
        url: `/trainer/sessions/${sessionId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerSessions'],
    }),

    // Step 49: Delete session (new)
    deleteSession: builder.mutation({
      query: (sessionId) => ({
        url: `/trainer/sessions/${sessionId}`,
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerSessions'],
    }),

    // Step 50: Mark or update attendance
    markAttendance: builder.mutation({
      query: ({ sessionId, ...data }) => ({
        url: `/trainer/sessions/${sessionId}/attendance`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerSessions'],
    }),

    // Step 51: Get attendance
    getSessionAttendance: builder.query({
      query: (sessionId) => ({
        url: `/trainer/sessions/${sessionId}/attendance`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, sessionId) => [{ type: 'TrainerSessions', id: sessionId }],
    }),

    // Step 52: Add material
    addMaterial: builder.mutation({
      query: ({ batchId, ...data }) => ({
        url: `/trainer/batches/${batchId}/materials`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerMaterials'],
    }),

    // Step 53: List materials
    trainerMaterials: builder.query({
      query: (batchId) => ({
        url: `/trainer/batches/${batchId}/materials`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, batchId) => [{ type: 'TrainerMaterials', id: batchId }],
    }),

    // Step 54: Update material (new)
    updateMaterial: builder.mutation({
      query: ({ materialId, ...data }) => ({
        url: `/trainer/materials/${materialId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerMaterials'],
    }),

    // Step 55: Delete material
    deleteMaterial: builder.mutation({
      query: (materialId) => ({
        url: `/trainer/materials/${materialId}`,
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerMaterials'],
    }),

    // Step 56: Create assignment or quiz
    createAssignment: builder.mutation({
      query: ({ batchId, ...data }) => ({
        url: `/trainer/batches/${batchId}/assignments`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerAssignments'],
    }),

    // Step 57: List assignments
    trainerAssignments: builder.query({
      query: (batchId) => ({
        url: `/trainer/batches/${batchId}/assignments`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, batchId) => [{ type: 'TrainerAssignments', id: batchId }],
    }),

    // Step 58: Update assignment (new)
    updateAssignment: builder.mutation({
      query: ({ assignmentId, ...data }) => ({
        url: `/trainer/assignments/${assignmentId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerAssignments'],
    }),

    // Step 59: Delete assignment (new)
    deleteAssignment: builder.mutation({
      query: (assignmentId) => ({
        url: `/trainer/assignments/${assignmentId}`,
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerAssignments'],
    }),

    // Step 60: List submissions
    assignmentSubmissions: builder.query({
      query: (assignmentId) => ({
        url: `/trainer/assignments/${assignmentId}/submissions`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, assignmentId) => [{ type: 'TrainerAssignments', id: assignmentId }],
    }),

    // Step 61: Grade submission
    gradeSubmission: builder.mutation({
      query: ({ submissionId, ...data }) => ({
        url: `/trainer/submissions/${submissionId}/grade`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['TrainerAssignments'],
    }),

    // Step 70: Complete training (trainer)
    completeEnrollment: builder.mutation({
      query: (enrollmentId) => ({
        url: `/trainer/enrollments/${enrollmentId}/complete`,
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['Enrollments'],
    }),

    // ==================== STUDENT ENDPOINTS ====================
    
    // Step 62: My trainings
    studentTrainings: builder.query({
      query: () => ({
        url: '/student/training/my',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['StudentTraining'],
    }),

    // Step 63: Training detail
    studentTrainingDetail: builder.query({
      query: (enrollmentId) => ({
        url: `/student/training/${enrollmentId}`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, enrollmentId) => [{ type: 'StudentTraining', id: enrollmentId }],
    }),

    // Step 64: Complete material
    completeMaterial: builder.mutation({
      query: ({ enrollmentId, materialId }) => ({
        url: `/student/training/${enrollmentId}/materials/${materialId}/complete`,
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['StudentTraining'],
    }),

    // Step 65: Submit assignment or quiz
    submitAssignment: builder.mutation({
      query: ({ enrollmentId, assignmentId, ...data }) => ({
        url: `/student/training/${enrollmentId}/assignments/${assignmentId}/submit`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['StudentTraining'],
    }),

    // Step 66: My certificates
    studentCertificates: builder.query({
      query: () => ({
        url: '/student/training/certificates/all',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['StudentCertificates'],
    }),

    // Step 67: My mentor internships (new)
    studentInternships: builder.query({
      query: () => ({
        url: '/student/training/internships',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['StudentInternships'],
    }),

    // Step 68: Submit work log (new)
    submitWorkLog: builder.mutation({
      query: ({ assignmentId, ...data }) => ({
        url: `/student/training/internships/${assignmentId}/logs`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['StudentInternships'],
    }),

    // Step 69: Resubmit work log (new)
    resubmitWorkLog: builder.mutation({
      query: ({ logId, ...data }) => ({
        url: `/student/training/internships/logs/${logId}`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['StudentInternships'],
    }),

    // ==================== MENTOR ENDPOINTS ====================
    
    // Step 71: Mentor dashboard
    mentorDashboard: builder.query({
      query: () => ({
        url: '/mentor/dashboard',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['MentorDashboard'],
    }),

    // Step 72: My interns
    mentorInterns: builder.query({
      query: (params) => ({
        url: '/mentor/interns',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['MentorInterns'],
    }),

    // Step 73: Work logs and reviews
    mentorInternLogs: builder.query({
      query: (assignmentId) => ({
        url: `/mentor/interns/${assignmentId}/logs`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: (result, error, assignmentId) => [{ type: 'MentorInterns', id: assignmentId }],
    }),

    // Step 74: Review work log
    reviewWorkLog: builder.mutation({
      query: ({ logId, ...data }) => ({
        url: `/mentor/logs/${logId}/review`,
        method: 'PUT',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['MentorInterns'],
    }),

    // Step 75: Submit mid or final review
    submitInternReview: builder.mutation({
      query: ({ assignmentId, ...data }) => ({
        url: `/mentor/interns/${assignmentId}/reviews`,
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      invalidatesTags: ['MentorInterns'],
    }),

    // ==================== CAMPUS ENDPOINTS ====================
    
    // Step 76: Campus summary
    campusTrainingSummary: builder.query({
      query: () => ({
        url: '/campus/training/summary',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['CampusTraining'],
    }),

    // Step 77: Campus students
    campusTrainingStudents: builder.query({
      query: (params) => ({
        url: '/campus/training/students',
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['CampusTraining'],
    }),

    // Step 78: Campus CSV report
    campusTrainingReport: builder.query({
      query: () => ({
        url: '/campus/training/report.csv',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }),
      providesTags: ['CampusTraining'],
    }),
  }),
});
export const {
  // Staff authentication hooks
  useStaffLoginMutation,
  useStaffRequestPasswordResetMutation,
  useStaffVerifyPasswordResetOtpMutation,
  useStaffResetPasswordMutation,
  useStaffSetInitialPasswordMutation,
  useStaffChangePasswordMutation,

  // Admin hooks
  useAdminLoginMutation,
  useCreateStaffMutation,
  useListStaffQuery,
  useGetStaffQuery,
  useUpdateStaffMutation,
  useApproveStaffMutation,
  useUpdateStaffStatusMutation,

  // Program hooks
  useCreateProgramMutation,
  useListProgramsQuery,
  useGetProgramQuery,
  useUpdateProgramMutation,
  useDeleteProgramMutation,

  // Batch hooks
  useCreateBatchMutation,
  useListBatchesQuery,
  useGetBatchQuery,
  useAssignTrainerToBatchMutation,
  useBulkAssignBatchesMutation,
  useUpdateBatchMutation,
  useDeleteBatchMutation,

  // Enrollment hooks
  useEnrollStudentsMutation,
  useGetBatchEnrollmentsQuery,
  useDropEnrollmentMutation,

  // Recommendation hooks
  useGenerateRecommendationsMutation,
  useListRecommendationsQuery,
  useDismissRecommendationMutation,
  useAssignRecommendationMutation,

  // Mentor assignment hooks
  useAssignMentorMutation,
  useListMentorAssignmentsQuery,
  useGetMentorAssignmentQuery,
  useUpdateMentorAssignmentMutation,

  // Dashboard & activity hooks
  useGetTrainingDashboardQuery,
  useGetActivityLogQuery,

  // Trainer hooks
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

  // Student hooks
  useStudentTrainingsQuery,
  useStudentTrainingDetailQuery,
  useCompleteMaterialMutation,
  useSubmitAssignmentMutation,
  useStudentCertificatesQuery,
  useStudentInternshipsQuery,
  useSubmitWorkLogMutation,
  useResubmitWorkLogMutation,

  // Mentor hooks
  useMentorDashboardQuery,
  useMentorInternsQuery,
  useMentorInternLogsQuery,
  useReviewWorkLogMutation,
  useSubmitInternReviewMutation,

  // Campus hooks
  useCampusTrainingSummaryQuery,
  useCampusTrainingStudentsQuery,
  useCampusTrainingReportQuery,
} = trainingApi;