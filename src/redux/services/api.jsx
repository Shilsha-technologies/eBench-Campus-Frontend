import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import toast from 'react-hot-toast';
import { appPath } from '../../libs/appPath';

// Base API instance
export const base = import.meta.env.VITE_BASE_URL;

const baseQueryWith401Handling = async (args, api, extraOptions) => {
  // debugger;
  const result = await rawBaseQuery(args, api, extraOptions);
  let localValue = null
  const currentPath = window.location.pathname.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '') || '/';
  if ((result?.error?.status === 401 || result?.error?.status === 403) && (currentPath !== "/login" && currentPath !== '/admin-login' && currentPath !== '/employee/login' && currentPath !== '/record' &&currentPath !== '/mentor/login' && currentPath !=="/trainer/login" )) {
    // toast.error("Your session has expired. Please sign in again.")
    if (localStorage.getItem('role') == "sub_vendor") {
      localValue = "sub_vendor"
    }
    localStorage.clear();
    sessionStorage.clear();
    // ✅ Redirect to login
    if (localValue == "sub_vendor") {
      setTimeout(() => {
        window.location.replace(appPath("/employee/login"));
      }, 500)
    } else {
      setTimeout(() => {
        window.location.replace(appPath("/"));
      }, 500)
    }
  }

  return result;
};

export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWith401Handling,
  tagTypes: ['Auth', 'User', 'Admin', 'Vendor', 'Student', 'StudentProfile', 'StudentConsents', 'StudentDetails', 'StudentDashboard', 'StudentJourney', 'TestRequestHistory', 'StudentAssessments', 'StudentTraining', 'StudentInternships', 'StudentCertificates', 'StudentTimeline', 'Staff', 'Programs', 'Batches', 'Enrollments', 'Dashboard', 'Recommendations', 'MentorAssignments', 'ActivityLog'],
  endpoints: () => ({}), // endpoints will be injected
});


const rawBaseQuery = fetchBaseQuery({
  baseUrl: base,
  credentials: "include",
});


