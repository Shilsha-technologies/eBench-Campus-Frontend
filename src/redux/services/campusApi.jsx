import { api } from "./api";

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const campusApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // ==================== Campus Student Management APIs ====================

    // Get Campus Students List
    getCampusStudents: builder.query({
      query: ({ search, status, department, degree, academicYear, page = 1, limit = 20 }) => ({
        url: "/campus/candidates",
        method: "GET",
        params: {
          search,
          status_filter: status,
          department,
          degree,
          academic_year: academicYear,
          page,
          limit,
        },
        headers: authHeaders(),
      }),
      providesTags: ["CampusStudents"],
    }),

    // Get Campus Student Details
    getCampusStudentDetails: builder.query({
      query: (candidateId) => ({
        url: `/campus/candidate/${candidateId}`,
        method: "GET",
        headers: authHeaders(),
      }),
      providesTags: ["CampusStudent"],
    }),

    // Get Campus Student Lifecycle
    getCampusStudentLifecycle: builder.query({
      query: (candidateId) => ({
        url: `/campus/student/${candidateId}/lifecycle`,
        method: "GET",
        headers: authHeaders(),
      }),
      providesTags: ["CampusStudentLifecycle"],
    }),

    // Add Campus Student
    addCampusStudent: builder.mutation({
      query: (formData) => ({
        url: "/campus/add_candidate",
        method: "POST",
        body: formData,
        headers: authHeaders(),
      }),
      invalidatesTags: ["CampusStudents"],
    }),

    // Update Campus Student
    updateCampusStudent: builder.mutation({
      query: ({ candidateId, formData }) => ({
        url: `/campus/candidate/${candidateId}`,
        method: "PUT",
        body: formData,
        headers: authHeaders(),
      }),
      invalidatesTags: ["CampusStudents", "CampusStudent"],
    }),

    // Activate/Deactivate Campus Student
    toggleCampusStudentStatus: builder.mutation({
      query: ({ candidateId, status }) => ({
        url: `/campus/student/${candidateId}/status`,
        method: "PATCH",
        body: { status },
        headers: authHeaders(),
      }),
      invalidatesTags: ["CampusStudents", "CampusStudent"],
    }),

    // Resend Credentials to Campus Student
    resendCampusStudentCredentials: builder.mutation({
      query: (candidateId) => ({
        url: `/campus/student/${candidateId}/resend-credentials`,
        method: "POST",
        headers: authHeaders(),
      }),
    }),

    // Bulk Import Campus Students
    bulkImportCampusStudents: builder.mutation({
      query: (formData) => ({
        url: "/campus/import_candidates",
        method: "POST",
        body: formData,
        headers: authHeaders(),
      }),
      invalidatesTags: ["CampusStudents"],
    }),

    // Get Degrees (filtered by level)
    getDegrees: builder.query({
      query: (level = "UG") => ({
        url: "/campus/degrees",
        method: "GET",
        params: { level },
      }),
    }),

    // Get Departments (filtered by degreeId)
    getDepartments: builder.query({
      query: (degreeId) => ({
        url: "/campus/departments",
        method: "GET",
        params: degreeId ? { degree_id: degreeId } : undefined,
      }),
    }),

    // Get Specializations (filtered by departmentId)
    getSpecializations: builder.query({
      query: (departmentId) => ({
        url: "/campus/specializations",
        method: "GET",
        params: departmentId ? { department_id: departmentId } : undefined,
      }),
    }),
  }),
});

export const {
  useGetCampusStudentsQuery,
  useGetCampusStudentDetailsQuery,
  useGetCampusStudentLifecycleQuery,
  useAddCampusStudentMutation,
  useUpdateCampusStudentMutation,
  useToggleCampusStudentStatusMutation,
  useResendCampusStudentCredentialsMutation,
  useBulkImportCampusStudentsMutation,
  useGetDegreesQuery,
  useGetDepartmentsQuery,
  useGetSpecializationsQuery,
} = campusApi;
