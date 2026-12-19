// import { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import Card from "../../components/student/shared/Card";
// import Button from "../../components/student/shared/Button";
// import ProgressBar from "../../components/student/shared/ProgressBar";
// import Icon from "../../components/student/shared/Icon";
// import toast from "react-hot-toast";
// import { useGetStudentProfileQuery, useUpdateStudentProfileMutation, useUploadStudentResumeMutation } from "../../redux/services/studentApi";

// export default function StudentProfile() {
//   const [isEditing, setIsEditing] = useState(false);
//   const { user } = useSelector((state) => state.auth);
  
//   // API calls
//   const { data: profileData, isLoading: profileLoading, refetch: refetchProfile } = useGetStudentProfileQuery();
//   const [updateProfile, { isLoading: updateLoading }] = useUpdateStudentProfileMutation();
//   const [uploadResume, { isLoading: uploadLoading }] = useUploadStudentResumeMutation();

//   // Initialize form data from API or user data
//   const [formData, setFormData] = useState({
//     // Personal Information
//     firstName: user?.detail?.name?.split(" ")[0] || "",
//     lastName: user?.detail?.name?.split(" ")[1] || "",
//     dateOfBirth: "",
//     gender: profileData?.profile?.gender || "",
//     profilePhoto: null,

//     // Contact Information
//     email: user?.detail?.email || "",
//     phone: profileData?.profile?.phone || "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",

//     // Academic Information
//     studentId: user?.detail?.id || "",
//     college: profileData?.profile_data?.college || "",
//     department: profileData?.profile_data?.branch || "",
//     degree: profileData?.profile_data?.degree || "",
//     specialization: "",
//     currentYear: profileData?.profile_data?.academic_year || "",
//     graduationYear: "",
//     cgpa: "",

//     // Skills
//     technicalSkills: profileData?.profile_data?.skills || [],
//     softSkills: [],

//     // Resume
//     resume: profileData?.profile_data?.resume_url || null,
//   });

//   // Update form data when profile data loads
//   useEffect(() => {
//     if (profileData?.profile) {
//       setFormData(prev => ({
//         ...prev,
//         firstName: profileData.profile.name?.split(" ")[0] || prev.firstName,
//         lastName: profileData.profile.name?.split(" ")[1] || prev.lastName,
//         gender: profileData.profile.gender || prev.gender,
//         phone: profileData.profile.phone || prev.phone,
//         college: profileData?.profile_data?.college || prev.college,
//         department: profileData?.profile_data?.branch || prev.department,
//         degree: profileData?.profile_data?.degree || prev.degree,
//         currentYear: profileData?.profile_data?.academic_year || prev.currentYear,
//         technicalSkills: profileData?.profile_data?.skills || prev.technicalSkills,
//         resume: profileData?.profile_data?.resume_url || prev.resume,
//       }));
//     }
//   }, [profileData]);

//   const [newSkill, setNewSkill] = useState("");
//   const [newSoftSkill, setNewSoftSkill] = useState("");

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleAddTechnicalSkill = () => {
//     if (newSkill.trim() && !formData.technicalSkills.includes(newSkill.trim())) {
//       setFormData((prev) => ({
//         ...prev,
//         technicalSkills: [...prev.technicalSkills, newSkill.trim()],
//       }));
//       setNewSkill("");
//     }
//   };

//   const handleRemoveTechnicalSkill = (skill) => {
//     setFormData((prev) => ({
//       ...prev,
//       technicalSkills: prev.technicalSkills.filter((s) => s !== skill),
//     }));
//   };

//   const handleAddSoftSkill = () => {
//     if (newSoftSkill.trim() && !formData.softSkills.includes(newSoftSkill.trim())) {
//       setFormData((prev) => ({
//         ...prev,
//         softSkills: [...prev.softSkills, newSoftSkill.trim()],
//       }));
//       setNewSoftSkill("");
//     }
//   };

//   const handleRemoveSoftSkill = (skill) => {
//     setFormData((prev) => ({
//       ...prev,
//       softSkills: prev.softSkills.filter((s) => s !== skill),
//     }));
//   };

//   const handleResumeUpload = async (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const formData = new FormData();
//       formData.append("file", file);
      
//       try {
//         const result = await uploadResume(formData).unwrap();
//         if (result?.resume_url) {
//           setFormData((prev) => ({ ...prev, resume: result.resume_url }));
//           toast.success("Resume uploaded successfully");
//           refetchProfile();
//         }
//       } catch (error) {
//         toast.error(error?.data?.detail || "Failed to upload resume");
//       }
//     }
//   };

//   const handleSave = async () => {
//     const profilePayload = {
//       phone: formData.phone,
//       gender: formData.gender,
//       college: formData.college,
//       degree: formData.degree,
//       branch: formData.department,
//       year: formData.currentYear,
//       skills: formData.technicalSkills,
//       resume: formData.resume,
//     };

//     const formDataToSend = new FormData();
//     formDataToSend.append("student", JSON.stringify(profilePayload));

//     try {
//       const result = await updateProfile(formDataToSend).unwrap();
//       if (result?.status) {
//         setIsEditing(false);
//         toast.success("Profile updated successfully");
//         refetchProfile();
//       }
//     } catch (error) {
//       toast.error(error?.data?.detail || "Failed to update profile");
//     }
//   };

//   const handleCancel = () => {
//     setIsEditing(false);
//   };

//   const calculateProfileCompletion = () => {
//     // Use API profile_complete_percentage if available
//     if (profileData?.profile_complete_percentage !== undefined) {
//       return profileData.profile_complete_percentage;
//     }
    
//     // Fallback to localStorage value
//     if (user?.detail?.profile_complete_percentage !== undefined) {
//       return user.detail.profile_complete_percentage;
//     }

//     // Manual calculation as fallback
//     let filled = 0;
//     let total = 0;

//     // Personal info (5 fields)
//     total += 5;
//     if (formData.firstName) filled++;
//     if (formData.lastName) filled++;
//     if (formData.dateOfBirth) filled++;
//     if (formData.gender) filled++;
//     if (formData.profilePhoto) filled++;

//     // Contact info (4 fields)
//     total += 4;
//     if (formData.email) filled++;
//     if (formData.phone) filled++;
//     if (formData.city) filled++;
//     if (formData.state) filled++;

//     // Academic info (5 fields)
//     total += 5;
//     if (formData.college) filled++;
//     if (formData.department) filled++;
//     if (formData.degree) filled++;
//     if (formData.currentYear) filled++;
//     if (formData.graduationYear) filled++;

//     // Skills (2 categories)
//     total += 2;
//     if (formData.technicalSkills.length > 0) filled++;
//     if (formData.softSkills.length > 0) filled++;

//     // Resume
//     total += 1;
//     if (formData.resume) filled++;

//     return Math.round((filled / total) * 100);
//   };

//   const profileCompletion = calculateProfileCompletion();

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
//           <p className="text-slate-500 mt-1">
//             Manage your personal information and academic details
//           </p>
//         </div>
//         {!isEditing ? (
//           <Button variant="primary" onClick={() => setIsEditing(true)}>
//             <Icon name="edit" className="w-4 h-4" />
//             Edit Profile
//           </Button>
//         ) : (
//           <div className="flex gap-2">
//             <Button variant="secondary" onClick={handleCancel}>
//               Cancel
//             </Button>
//             <Button variant="primary" onClick={handleSave}>
//               Save Changes
//             </Button>
//           </div>
//         )}
//       </div>

//       {/* Profile Completion */}
//       <Card className="p-5">
//         <div className="flex items-center justify-between mb-3">
//           <div className="flex items-center gap-3">
//             <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-lg font-bold">
//               {formData.firstName[0]}
//               {formData.lastName[0]}
//             </div>
//             <div>
//               <p className="font-semibold text-slate-900">
//                 {formData.firstName} {formData.lastName}
//               </p>
//               <p className="text-sm text-slate-500">{formData.studentId}</p>
//             </div>
//           </div>
//           <div className="text-right">
//             <p className="text-2xl font-bold text-indigo-600">
//               {profileCompletion}%
//             </p>
//             <p className="text-sm text-slate-500">Profile Complete</p>
//           </div>
//         </div>
//         <ProgressBar value={profileCompletion} color="indigo" showLabel />
//       </Card>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Left Column - Personal & Contact */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* Personal Information */}
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">
//               Personal Information
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   First Name
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="firstName"
//                     value={formData.firstName}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.firstName}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Last Name
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="lastName"
//                     value={formData.lastName}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.lastName}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Date of Birth
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="date"
//                     name="dateOfBirth"
//                     value={formData.dateOfBirth}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.dateOfBirth}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Gender
//                 </label>
//                 {isEditing ? (
//                   <select
//                     name="gender"
//                     value={formData.gender}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   >
//                     <option value="Male">Male</option>
//                     <option value="Female">Female</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 ) : (
//                   <p className="text-slate-900">{formData.gender}</p>
//                 )}
//               </div>
//             </div>
//           </Card>

//           {/* Contact Information */}
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">
//               Contact Information
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Email
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.email}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Phone
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.phone}</p>
//                 )}
//               </div>
//               <div className="md:col-span-2">
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Address
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="address"
//                     value={formData.address}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.address}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   City
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="city"
//                     value={formData.city}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.city}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   State
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="state"
//                     value={formData.state}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.state}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Pincode
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="pincode"
//                     value={formData.pincode}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.pincode}</p>
//                 )}
//               </div>
//             </div>
//           </Card>

//           {/* Academic Information */}
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">
//               Academic Information
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Student ID
//                 </label>
//                 <p className="text-slate-900">{formData.studentId}</p>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   College
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="college"
//                     value={formData.college}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.college}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Department
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="department"
//                     value={formData.department}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.department}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Degree
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="degree"
//                     value={formData.degree}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.degree}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Specialization
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="specialization"
//                     value={formData.specialization}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.specialization}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Current Year
//                 </label>
//                 {isEditing ? (
//                   <select
//                     name="currentYear"
//                     value={formData.currentYear}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   >
//                     <option value="1st Year">1st Year</option>
//                     <option value="2nd Year">2nd Year</option>
//                     <option value="3rd Year">3rd Year</option>
//                     <option value="4th Year">4th Year</option>
//                   </select>
//                 ) : (
//                   <p className="text-slate-900">{formData.currentYear}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   Graduation Year
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="graduationYear"
//                     value={formData.graduationYear}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.graduationYear}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1">
//                   CGPA
//                 </label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     name="cgpa"
//                     value={formData.cgpa}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
//                   />
//                 ) : (
//                   <p className="text-slate-900">{formData.cgpa}</p>
//                 )}
//               </div>
//             </div>
//           </Card>
//         </div>

//         {/* Right Column - Skills & Resume */}
//         <div className="space-y-6">
//           {/* Technical Skills */}
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Technical Skills</h3>
//             <div className="flex flex-wrap gap-2 mb-3">
//               {formData.technicalSkills.map((skill) => (
//                 <span
//                   key={skill}
//                   className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
//                 >
//                   {skill}
//                   {isEditing && (
//                     <button
//                       onClick={() => handleRemoveTechnicalSkill(skill)}
//                       className="hover:text-indigo-900"
//                     >
//                       <Icon name="close" className="w-3 h-3" />
//                     </button>
//                   )}
//                 </span>
//               ))}
//             </div>
//             {isEditing && (
//               <div className="flex gap-2">
//                 <input
//                   type="text"
//                   value={newSkill}
//                   onChange={(e) => setNewSkill(e.target.value)}
//                   onKeyPress={(e) => e.key === "Enter" && handleAddTechnicalSkill()}
//                   placeholder="Add skill"
//                   className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
//                 />
//                 <Button size="sm" onClick={handleAddTechnicalSkill}>
//                   <Icon name="plus" className="w-4 h-4" />
//                 </Button>
//               </div>
//             )}
//           </Card>

//           {/* Soft Skills */}
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Soft Skills</h3>
//             <div className="flex flex-wrap gap-2 mb-3">
//               {formData.softSkills.map((skill) => (
//                 <span
//                   key={skill}
//                   className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm"
//                 >
//                   {skill}
//                   {isEditing && (
//                     <button
//                       onClick={() => handleRemoveSoftSkill(skill)}
//                       className="hover:text-emerald-900"
//                     >
//                       <Icon name="close" className="w-3 h-3" />
//                     </button>
//                   )}
//                 </span>
//               ))}
//             </div>
//             {isEditing && (
//               <div className="flex gap-2">
//                 <input
//                   type="text"
//                   value={newSoftSkill}
//                   onChange={(e) => setNewSoftSkill(e.target.value)}
//                   onKeyPress={(e) => e.key === "Enter" && handleAddSoftSkill()}
//                   placeholder="Add skill"
//                   className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
//                 />
//                 <Button size="sm" onClick={handleAddSoftSkill}>
//                   <Icon name="plus" className="w-4 h-4" />
//                 </Button>
//               </div>
//             )}
//           </Card>

//           {/* Resume Upload */}
//           <Card className="p-5">
//             <h3 className="font-semibold text-slate-900 mb-4">Resume</h3>
//             {formData.resume ? (
//               <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
//                 <Icon name="file" className="w-8 h-8 text-indigo-500" />
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-medium text-slate-900 truncate">
//                     {formData.resume}
//                   </p>
//                   <p className="text-xs text-slate-500">Uploaded</p>
//                 </div>
//                 {isEditing && (
//                   <Button variant="ghost" size="sm">
//                     <Icon name="edit" className="w-4 h-4" />
//                   </Button>
//                 )}
//               </div>
//             ) : (
//               <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
//                 <Icon name="upload" className="w-10 h-10 text-slate-400 mx-auto mb-2" />
//                 <p className="text-sm text-slate-600 mb-2">
//                   Upload your resume (PDF, DOCX)
//                 </p>
//                 {isEditing && (
//                   <>
//                     <input
//                       type="file"
//                       id="resume-upload"
//                       accept=".pdf,.doc,.docx"
//                       onChange={handleResumeUpload}
//                       className="hidden"
//                     />
//                     <label
//                       htmlFor="resume-upload"
//                       className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg cursor-pointer hover:bg-indigo-700"
//                     >
//                       Choose File
//                     </label>
//                   </>
//                 )}
//               </div>
//             )}
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }


//============================

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Card, { CardHeader } from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { Field, inputClass } from "../../components/student/shared/Field";
import { ErrorState, PageLoader } from "../../components/student/shared/States";
import { fmtDate, getErrorMessage, initials } from "../../components/student/shared/format";
import {
  useGetStudentDetailsQuery,
  useGetStudentProfileQuery,
  useUpdateStudentProfileMutation,
  useUploadStudentResumeMutation,
} from "../../redux/services/studentApi";

const GENDERS = [
  ["female", "Female"],
  ["male", "Male"],
  ["other", "Other"],
];
const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduated"];
const MAX_RESUME_BYTES = 5 * 1024 * 1024; // API limit: 5 MB
const RESUME_EXT = /\.(pdf|docx?)$/i; // API accepts .pdf .doc .docx

const toForm = (profile, data) => ({
  phone: profile?.phone ?? "",
  gender: profile?.gender ?? "",
  college: data?.college ?? "",
  degree: data?.degree ?? "",
  branch: data?.branch ?? "",
  year: data?.academic_year ?? "",
  skills: Array.isArray(data?.skills) ? data.skills : [],
});

export default function StudentProfile() {
  const profileQ = useGetStudentProfileQuery();
  const meQ = useGetStudentDetailsQuery();
  const [updateProfile, { isLoading: saving }] = useUpdateStudentProfileMutation();
  const [uploadResume, { isLoading: uploading }] = useUploadStudentResumeMutation();

  const profile = profileQ.data?.profile;
  const data = profileQ.data?.profile_data; // null until Step 4 / 5 has created the row
  const completion = profileQ.data?.profile_complete_percentage ?? 0;
  const academic = meQ.data?.academic;

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(toForm());
  const [errors, setErrors] = useState({});
  const [skillInput, setSkillInput] = useState("");
  const fileRef = useRef(null);

  // Keep the form in sync with the server whenever we're not mid-edit.
  useEffect(() => {
    if (!editing && profileQ.data) setForm(toForm(profile, data));
  }, [profileQ.data, editing]); // eslint-disable-line react-hooks/exhaustive-deps

  if (profileQ.isLoading) return <PageLoader rows={2} />;
  if (profileQ.isError) return <ErrorState error={profileQ.error} onRetry={profileQ.refetch} />;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const addSkill = () => {
    const s = skillInput.trim();
    if (!s) return;
    if (form.skills.some((x) => x.toLowerCase() === s.toLowerCase())) {
      toast.error(`"${s}" is already in your skills`);
      return;
    }
    setForm((f) => ({ ...f, skills: [...f.skills, s] }));
    setSkillInput("");
  };

  const validate = () => {
    const e = {};
    if (form.phone && !/^\+?[0-9\s-]{7,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    // The API keeps the old value for any field that's missing (COALESCE), so blank
    // fields are left out rather than sent as "" — a field can be changed, not cleared.
    const payload = { skills: form.skills };
    ["phone", "gender", "college", "degree", "branch", "year"].forEach((k) => {
      const v = String(form[k] ?? "").trim();
      if (v) payload[k] = v;
    });
    const body = new FormData();
    body.append("student", JSON.stringify(payload)); // multipart field holding a JSON string
    try {
      await updateProfile(body).unwrap();
      toast.success("Profile saved");
      setEditing(false);
    } catch (err) {
      const hint =
        err?.status === 500 && !data
          ? "Upload your resume first, then save your profile."
          : getErrorMessage(err, "Couldn't save your profile.");
      toast.error(hint);
    }
  };

  const handleCancel = () => {
    setForm(toForm(profile, data));
    setErrors({});
    setSkillInput("");
    setEditing(false);
  };

  const handleResume = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow picking the same file again
    if (!file) return;
    if (!RESUME_EXT.test(file.name)) return toast.error("Resume must be a PDF, DOC or DOCX file");
    if (file.size === 0) return toast.error("That file is empty");
    if (file.size > MAX_RESUME_BYTES) return toast.error("Resume must be 5 MB or smaller");

    const body = new FormData();
    body.append("file", file);
    try {
      await uploadResume(body).unwrap();
      toast.success("Resume uploaded");
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't upload your resume."));
    }
  };

  const resumeUrl = data?.resume_url;
  const genderOptions = form.gender && !GENDERS.some(([v]) => v === form.gender) ? [...GENDERS, [form.gender, form.gender]] : GENDERS;
  const yearOptions = form.year && !YEARS.includes(form.year) ? [...YEARS, form.year] : YEARS;

  const readOnly = (v) => <p className="text-sm text-[#0F2744] py-2">{v || <span className="text-slate-400">Not added</span>}</p>;

  return (
    <div>
      <PageHeader
        title="Profile"
        description="Keep this up to date. Recruiters and your campus see these details."
        actions={
          editing ? (
            <>
              <Button variant="secondary" onClick={handleCancel} disabled={saving}>Cancel</Button>
              <Button onClick={handleSave} loading={saving}>Save changes</Button>
            </>
          ) : (
            <Button onClick={() => setEditing(true)}>
              <Icon name="edit" className="w-4 h-4" /> Edit profile
            </Button>
          )
        }
      />

      {/* Identity strip */}
      <Card className="p-5 mb-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-[#2B7FFF] text-white text-lg font-bold flex items-center justify-center shrink-0">
          {initials(profile?.name)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-semibold text-[#0F2744] truncate">{profile?.name}</p>
          <p className="text-sm text-slate-500 truncate">
            {[meQ.data?.student?.student_id, profile?.email].filter(Boolean).join("  ·  ")}
          </p>
        </div>
        <div className="sm:w-60">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="text-slate-600">Profile completion</span>
            <span className="font-semibold tabular-nums">{completion}%</span>
          </div>
          <ProgressBar value={completion} color={completion >= 100 ? "emerald" : "brand"} label="Profile completion" />
        </div>
      </Card>

      {!data && (
        <div className="mb-6 flex gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
          <Icon name="info" className="w-5 h-5 shrink-0 mt-0.5" />
          <p>Your student profile hasn't been created yet. Upload your resume first, then fill in the rest.</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader title="Personal details" />
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full name" hint="Set at signup. Contact support to change it.">
                {readOnly(profile?.name)}
              </Field>
              <Field label="Email" hint="Used to sign in.">
                {readOnly(profile?.email)}
              </Field>
              <Field label="Phone" htmlFor="phone" error={errors.phone}>
                {editing ? (
                  <input id="phone" inputMode="tel" className={inputClass(errors.phone)} value={form.phone} onChange={set("phone")} placeholder="9876543210" />
                ) : (
                  readOnly(profile?.phone)
                )}
              </Field>
              <Field label="Gender" htmlFor="gender">
                {editing ? (
                  <select id="gender" className={inputClass()} value={form.gender} onChange={set("gender")}>
                    <option value="">Select</option>
                    {genderOptions.map(([v, l]) => (
                      <option key={v} value={v}>{l}</option>
                    ))}
                  </select>
                ) : (
                  readOnly(genderOptions.find(([v]) => v === profile?.gender)?.[1])
                )}
              </Field>
            </div>
          </Card>

          <Card>
            <CardHeader title="Education" />
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="College" htmlFor="college" className="sm:col-span-2">
                {editing ? <input id="college" className={inputClass()} value={form.college} onChange={set("college")} /> : readOnly(data?.college)}
              </Field>
              <Field label="Degree" htmlFor="degree">
                {editing ? <input id="degree" className={inputClass()} value={form.degree} onChange={set("degree")} placeholder="B.Tech" /> : readOnly(data?.degree)}
              </Field>
              <Field label="Branch" htmlFor="branch">
                {editing ? <input id="branch" className={inputClass()} value={form.branch} onChange={set("branch")} placeholder="Computer Science" /> : readOnly(data?.branch)}
              </Field>
              <Field label="Current year" htmlFor="year">
                {editing ? (
                  <select id="year" className={inputClass()} value={form.year} onChange={set("year")}>
                    <option value="">Select</option>
                    {yearOptions.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                ) : (
                  readOnly(data?.academic_year)
                )}
              </Field>
            </div>
          </Card>

          <Card>
            <CardHeader title="Skills" description={editing ? "Press Enter to add a skill." : undefined} />
            <div className="p-5">
              {editing && (
                <div className="flex gap-2 mb-4">
                  <input
                    className={inputClass()}
                    placeholder="e.g. Python"
                    value={skillInput}
                    maxLength={40}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    aria-label="Add a skill"
                  />
                  <Button variant="secondary" onClick={addSkill}>
                    <Icon name="plus" className="w-4 h-4" /> Add
                  </Button>
                </div>
              )}
              {form.skills.length === 0 ? (
                <p className="text-sm text-slate-400">No skills added yet.</p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {form.skills.map((s) => (
                    <li key={s} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF3FF] text-[#1F6FEA] text-sm font-medium">
                      {s}
                      {editing && (
                        <button
                          onClick={() => setForm((f) => ({ ...f, skills: f.skills.filter((x) => x !== s) }))}
                          aria-label={`Remove ${s}`}
                          className="hover:text-rose-600"
                        >
                          <Icon name="close" className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Resume" description="PDF, DOC or DOCX, up to 5 MB." />
            <div className="p-5">
              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[#D3E3F5] p-3 hover:bg-[#F4F8FD] transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#EAF3FF] text-[#2B7FFF] flex items-center justify-center shrink-0">
                    <Icon name="file" className="w-5 h-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-[#0F2744]">Current resume</span>
                    <span className="block text-xs text-slate-500">
                      {data?.updated_at ? `Updated ${fmtDate(data.updated_at)}` : "Open in a new tab"}
                    </span>
                  </span>
                  <Icon name="link" className="w-4 h-4 text-slate-400" />
                </a>
              ) : (
                <p className="text-sm text-slate-500 mb-1">No resume uploaded yet.</p>
              )}
              <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleResume} />
              <Button variant="outline" className="w-full mt-3" loading={uploading} onClick={() => fileRef.current?.click()}>
                <Icon name="upload" className="w-4 h-4" /> {resumeUrl ? "Replace resume" : "Upload resume"}
              </Button>
            </div>
          </Card>

          <Card>
            <CardHeader title="From your campus" description="Added by your college. Read only." />
            <dl className="p-5 space-y-3 text-sm">
              {meQ.isLoading ? (
                <p className="text-slate-400">Loading…</p>
              ) : (
                [
                  ["Campus", (academic?.campuses ?? []).join(", ")],
                  ["University", academic?.university],
                  ["Department", academic?.department],
                  ["Specialization", academic?.specialization],
                  ["Enrolled", academic?.enrollment_year],
                  ["Graduating", academic?.graduation_year],
                  ["CGPA", academic?.cgpa],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="text-right text-[#0F2744] font-medium">{v || <span className="text-slate-300">—</span>}</dd>
                  </div>
                ))
              )}
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
}

