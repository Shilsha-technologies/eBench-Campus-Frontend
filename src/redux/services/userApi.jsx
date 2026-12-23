import { api } from './api';

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => {
        return {
          url: `/candidate/details`,
          method: "GET",
          credentials: "include",
        };
      },
      providesTags: ["User"],
    }),
    verifyUserOtp: builder.mutation({
      query: (data) => ({
        url: '/candidate/verify_otp',
        method: 'POST',
        body: data,
        credentials: "include",
      }),
    }),
    cookiesGenerate: builder.query({
      query: ({ token }) => ({
        url: `/candidate/start_test?t=${token}`,
        method: "GET",
        // no credentials here either
      }),
    }),
    beginTest: builder.mutation({
      query: () => ({
        url: `/candidate/begin_test`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),
    startTest: builder.query({
      query: () => ({
        url: `/candidate/test/questions`,
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        // credentials handled by base query (include)
      }),
    }),
    getAllQuestions: builder.query({
      query: () => ({
        url: `/candidate/test/questions`,
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        // credentials handled by base query (include)
      }),
    }),
    uploadTest: builder.mutation({
      query: (data) => {
        // console.log("uploadTest payload:", data);
        // debugger;
        return {
          url: "/candidate/upload_test",
          method: "POST",
          body: data,
        };
      },
    }),
    submitMcqAnswers: builder.mutation({
      query: (data) => ({
        url: `/candidate/test/submit-mcq`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: data,
      }),
    }),
    submitScenarioAnswer: builder.mutation({
      query: (data) => ({
        url: `/candidate/scenario/submit`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: data,
      }),
    }),
    submitCoding: builder.mutation({
      query: (data) => ({
        url: `/candidate/coding/submit`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data,
      }),
    }),
    submitTest: builder.mutation({
      query: (data) => ({
        url: `/candidate/test/submit`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data,
      }),
    }),
    runCodingStatus: builder.query({
      query: ({ submission_id }) => ({
        url: `/candidate/coding/run-status`,
        method: 'GET',
        params: { submission_id },
      }),
    }),
    runCoding: builder.mutation({
      query: (data) => ({
        url: `/candidate/coding/run`,
        method: 'POST',
        body: data,
      }),
    }),
      reportViolation: builder.mutation({
      query: (data) => ({
        url: '/candidate/violations',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: data,
      }),
    }),
    preTestVerification: builder.mutation({
      query: (data) => ({
        url: '/candidate/pre_test_verification',
        method: 'POST',
        body: data,
      }),
    }),
    getProctoringStatus: builder.query({
      query: () => ({
        url: '/candidate/proctoring/status',
        method: 'GET',
        credentials: 'include',
      }),
    }),
  }),
});

export const {
  useGetProfileQuery,
  useLazyGetProfileQuery,
  useUpdateProfileMutation,
  useStartTestQuery,
  useBeginTestMutation,
  useVerifyUserOtpMutation,
  useCookiesGenerateQuery,
  useGetAllQuestionsQuery,
  useSubmitScenarioAnswerMutation,
  useSubmitMcqAnswersMutation,
  useSubmitCodingMutation,
  useSubmitTestMutation,
  useRunCodingStatusQuery,
  useRunCodingMutation,
  useLazyRunCodingStatusQuery,
  useUploadTestMutation,
  useReportViolationMutation,
  usePreTestVerificationMutation,
  useGetProctoringStatusQuery
} = userApi;
