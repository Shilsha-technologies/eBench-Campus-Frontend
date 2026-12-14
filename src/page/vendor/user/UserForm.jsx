// import { useState, useEffect, useRef } from "react";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import PhoneInput from "react-phone-input-2";
// import Select from "react-select";
// import { motion } from 'framer-motion'
// import { useGetCountryDataQuery } from "../../../redux/services/externalApi";
// import { X } from "lucide-react";
// import { useGetDegreeCampusDetailsQuery, useGetDepartmentCampusDetailsQuery, useGetSpecializationByDepartmentQuery } from "../../../redux/services/vendorApi";
// import { isValidPhoneNumber } from "libphonenumber-js";

// const validationSchema = yup.object().shape({
//     firstName: yup.string().required("First Name is required").max(50, "First Name cannot exceed 50 characters.").min(2, "First Name must be at least 2 characters.")
//         .matches(/^\S+$/, "First Name cannot contain spaces."),
//     lastName: yup.string().required("Last Name is required").min(2, "Last Name must be at least 2 characters.")
//         .max(50, "Last Name cannot exceed 50 characters.").matches(/^\S+$/, "Last Name cannot contain spaces."),

//     // birthCountry: yup.object().nullable().required("Birth Country is required"),
//     nationality: yup.object().nullable().required("Nationality is required"),
//     countryOfResidence: yup.object().nullable().required("Country of Residence is required"),

//     email: yup.string().email("Invalid email").required("Email is required"),

//     mobileNumber: yup
//         .string()
//         .required("Mobile number is required")
//         .test(
//             "no-leading-zero",
//             "Mobile number cannot start with 0",
//             (value) => !!value && !value.startsWith("0")
//         )
//         .test(
//             "valid-phone-for-country",
//             "Enter a valid mobile number",
//             function (value) {
//                 const { selectedCountry } = this.options.context || {};
//                 if (!value || !selectedCountry?.countryCode) return true;

//                 const fullNumber = `+${selectedCountry.dialCode}${value}`;
//                 return isValidPhoneNumber(fullNumber, selectedCountry.countryCode.toUpperCase());
//             }
//         ),
//     degree: yup.string().when([], {
//         then: (schema) => schema.required("Degree is required"),
//     }),
//     enrollmentYear: yup
//         .string()
//         .required("Enrollment Year is required"),

//     specialization: yup.string().when([], {
//         then: (schema) => schema.required("Specialization is required"),
//     }),

//     graduationYear: yup.string().when("isPursuing", {
//         is: true,
//         then: (schema) => schema.notRequired(),
//         otherwise: (schema) => schema.required("Graduation year is required"),
//     }),


//     // cgpa: yup.string().when([], {
//     //     then: (schema) => schema.required("CGPA required"),
//     // }),

//     cgpa: yup
//         .string()
//         .required("CGPA is required")
//         .test(
//             "valid-cgpa",
//             "CGPA must be between 1.0 and 10",
//             (value) => {
//                 if (!value) return false;
//                 const num = Number(value);
//                 return !isNaN(num) && num >= 1.0 && num <= 10;
//             }
//         )
//         .test(
//             "valid-format",
//             "Enter a valid CGPA (e.g. 8.5)",
//             (value) => !!value && /^\d{1,2}(\.\d{1,2})?$/.test(value)
//         ),


//     department: yup.string().when([], {
//         then: (schema) => schema.required("Department required"),
//     }),
//     skills: yup.array().of(yup.string()).when([], {
//         then: (schema) => schema.min(1, "Skills required").required("Skills required"),
//     }),
// });

// // const moduleType = localStorage.getItem('module')

// export default function UserForm({ onSubmit, isVendorAdding, onClose }) {
//     const [skills, setSkills] = useState([]);
//     const [skillInput, setSkillInput] = useState("");
//     const [selectedCountry, setSelectedCountry] = useState({});

//     const addSkill = (e) => {
//         if (e) e.preventDefault();
//         const trimmed = skillInput.trim();
//         if (trimmed && !skills.includes(trimmed)) {
//             setSkills([...skills, trimmed]);
//             setSkillInput("");
//         }
//     };

//     // console.log("ff", sele)

//     const removeSkill = (skillToRemove) => {
//         setSkills(skills.filter((s) => s !== skillToRemove));
//     };

//     const handleSkillKeyDown = (e) => {
//         if (e.key === "Enter") {
//             e.preventDefault();
//             addSkill();
//         }
//     };

//     const {
//         register,
//         control,
//         handleSubmit,
//         setValue,
//         watch,
//         formState: { errors },
//     } = useForm({
//         resolver: yupResolver(validationSchema),
//         mode: "onBlur",
//         context: { selectedCountry }
//     });

//     const isFirstRender = useRef(true);

//     useEffect(() => {
//         register("skills");
//     }, [register]);

//     useEffect(() => {
//         if (isFirstRender.current) {
//             isFirstRender.current = false;
//             setValue("skills", skills);
//             return;
//         }
//         setValue("skills", skills, { shouldValidate: true });
//     }, [skills, setValue]);

//     // When a graduation month/year is selected, ensure "isPursuing" is false
//     useEffect(() => {
//         const gradYear = watch('graduationYear');
//         if (gradYear) {
//             setValue('isPursuing', false);
//         }
//     }, [watch('graduationYear')]);

//     const countryCode = watch("countryCode") || "in";
//     const { data: countryData, isLoading: countryLoading } = useGetCountryDataQuery();
//     // const 
//     const countryOptions =
//         countryData?.data?.map((item) => ({
//             label: item?.name,
//             value: item?.name,
//         })) || [];

//     const {
//         data: degrees = [],
//         isLoading: degLoading,
//     } = useGetDegreeCampusDetailsQuery();
//     const selectedDegreeId = watch('degree');

//     const {
//         data: departments = [],
//         isLoading: deptLoading,
//     } = useGetDepartmentCampusDetailsQuery(selectedDegreeId, { skip: !selectedDegreeId });

//     const selectedDepartmentId = watch('department');
//     const {
//         data: specializations = [],
//         isLoading: specLoading,
//     } = useGetSpecializationByDepartmentQuery(selectedDepartmentId, { skip: !selectedDepartmentId });


//     const handleFormSubmit = (data) => {
//         // console.log("koko", data)
//         // console.log("data ", skills, skillInput)
//         const payload = {
//             first_name: data.firstName,
//             last_name: data.lastName,
//             email: data.email,
//             mobile: data.mobileNumber,
//             birth_country: data.birthCountry?.value,
//             nationality: data.nationality?.value,
//             country_of_residence: data.countryOfResidence?.value,
//             country_code: countryCode,
//             university_name: data.universityName,
//             college_name: data.collegeName,
//             degree: data.degree,
//             specialization: data.specialization,
//             enrollment_year: data.enrollmentYear,
//             graduation_year: data.graduationYear,
//             cgpa: data.cgpa,
//             roll_number: data.rollNumber,
//             department: data.department,
//             is_persuing: data?.isPursuing,
//             skills: skills
//         };

//         onSubmit(payload, false);
//     };

//     // console.log("specializations",specializations)

//     // console.log("errr", errors)

//     return (
//         <motion.div
//             className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//             <motion.div
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 className="bg-white rounded-2xl h-96 md:h-128 overflow-auto shadow-xl w-full max-w-5xl p-6">
//                 <div className=" mb-5 border-b border-gray-300 pb-3 flex justify-between items-center">
//                     <h2 className="text-2xl font-semibold text-gray-500 ">
//                         Add New User
//                     </h2>
//                     <div>
//                         <X className=" cursor-pointer" onClick={onClose} />
//                     </div>
//                 </div>



//                 <form
//                     onSubmit={handleSubmit((data) => handleFormSubmit(data, false))}
//                     className="grid grid-cols-2 md:grid-cols-3  gap-5">
//                     {/* First Name */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             First Name <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <input
//                             {...register("firstName")}
//                             placeholder="Enter first name"
//                             className={`w-full border rounded-lg p-2 outline-none ${errors.firstName ? "border-red-500" : "border-gray-300"
//                                 }`}
//                         />
//                         {errors.firstName && (
//                             <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>
//                         )}
//                     </div>

//                     {/* Last Name */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Last Name <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <input
//                             {...register("lastName")}
//                             placeholder="Enter last name"
//                             className={`w-full border rounded-lg p-2 outline-none ${errors.lastName ? "border-red-500" : "border-gray-300"
//                                 }`}
//                         />
//                         {errors.lastName && (
//                             <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>
//                         )}
//                     </div>



//                     {/* Nationality */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Nationality <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <Controller
//                             name="nationality"
//                             control={control}
//                             render={({ field }) => (
//                                 <Select
//                                     {...field}
//                                     options={countryOptions}
//                                     placeholder="Select Nationality"
//                                     classNamePrefix="react-select"
//                                     styles={{
//                                         control: (base, state) => ({
//                                             ...base,
//                                             borderColor: errors.nationality ? "#ef4444" : "#d1d5db",
//                                         }),
//                                     }}
//                                 />
//                             )}
//                         />
//                         {errors.nationality && (
//                             <p className="text-sm text-red-500 mt-1">{errors.nationality.message}</p>
//                         )}
//                     </div>

//                     {/* Country of Residence */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Country of Residence <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <Controller
//                             name="countryOfResidence"
//                             control={control}
//                             render={({ field }) => (
//                                 <Select
//                                     {...field}
//                                     options={countryOptions}
//                                     placeholder="Select Country of Residence"
//                                     classNamePrefix="react-select"
//                                     className=" outline-none"
//                                     styles={{
//                                         control: (base, state) => ({
//                                             ...base,
//                                             borderColor: errors.countryOfResidence ? "#ef4444" : "#d1d5db",
//                                         }),
//                                     }}
//                                 />
//                             )}
//                         />
//                         {errors.countryOfResidence && (
//                             <p className="text-sm text-red-500 mt-1">
//                                 {errors.countryOfResidence.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Email */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Email <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <input
//                             {...register("email")}
//                             type="email"
//                             placeholder="Enter email"
//                             className={`w-full border rounded-lg p-2 outline-none ${errors.email ? "border-red-500" : "border-gray-300"
//                                 }`}
//                         />
//                         {errors.email && (
//                             <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
//                         )}
//                     </div>

//                     {/* Mobile Number */}
//                     <Controller
//                         name="mobileNumber"
//                         control={control}
//                         rules={{
//                             required: "Mobile number is required",
//                             validate: (value) => {
//                                 const mobile = String(value || "").trim();

//                                 if (!mobile) {
//                                     return "Mobile number is required";
//                                 }

//                                 if (mobile.startsWith("0")) {
//                                     return "Mobile number cannot start with 0";
//                                 }

//                                 return true;
//                             },
//                         }}
//                         render={({ field }) => (
//                             <div className="flex flex-col gap-1">
//                                 <label className="text-sm font-medium text-gray-700">
//                                     Mobile Number{" "}
//                                     <span className="text-red-500 ml-0.5">*</span>
//                                 </label>

//                                 <PhoneInput
//                                     country="in"
//                                     value={
//                                         field.value
//                                             ? `${watch("countryCode") || "+91"}${field.value}`
//                                             : ""
//                                     }
//                                     inputStyle={{ width: "100%" }}
//                                     onMount={(value, countryData) => {
//                                         setSelectedCountry(countryData);
//                                         setValue("countryCode", `+${countryData.dialCode}`);
//                                     }}
//                                     onChange={(val, countryData) => {
//                                         const localNumber = val.startsWith(countryData.dialCode)
//                                             ? val.substring(countryData.dialCode.length)
//                                             : val;

//                                         field.onChange(localNumber);
//                                         setValue("countryCode", `+${countryData.dialCode}`);
//                                         setSelectedCountry(countryData);
//                                     }}
//                                     inputProps={{
//                                         required: true,
//                                         name: "mobileNumber",
//                                     }}
//                                 />

//                                 {errors.mobileNumber && (
//                                     <span className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
//                                         <span>⚠</span>
//                                         {errors.mobileNumber.message}
//                                     </span>
//                                 )}
//                             </div>
//                         )}
//                     />

//                     <div>
//                         <label className="font-medium text-sm text-gray-700 mb-1">Degree <span className="text-red-500 ml-0.5">*</span></label>
//                         <select
//                             {...register("degree")}
//                             className={`w-full border rounded-lg p-2 outline-none ${errors.degree ? "border-red-500" : "border-gray-300"
//                                 }`}
//                         >
//                             <option value="">
//                                 {degLoading ? "Loading..." : "Select Degree"}
//                             </option>

//                             {degrees?.data?.length > 0 && degrees?.data?.map((deg) => (
//                                 <option key={deg.id} value={deg.id}>
//                                     {deg.name}
//                                 </option>
//                             ))}
//                         </select>

//                         {errors.degree && (
//                             <p className="text-sm text-red-500 mt-1">{errors.degree.message}</p>
//                         )}
//                     </div>

//                     {/* Department */}
//                     {/* <div>
//                                 <label className="font-medium text-sm text-gray-700 mb-1">Department</label>
//                                 <input {...register("department")}

//                                     className={`w-full border rounded-lg p-2 outline-none  ${errors.department ? "border-red-500" : "border-gray-300"
//                                         }`}
//                                     placeholder="Department Name"
//                                 />
//                                 {errors.department && <p className="text-sm text-red-500 mt-1">{errors.department.message}</p>}
//                             </div> */}
//                     <div>
//                         <label className="font-medium text-sm text-gray-700 mb-1">Department <span className="text-red-500 ml-0.5">*</span></label>
//                         <select
//                             {...register("department")}
//                             className={`w-full border text-gray-500 rounded-lg p-2 outline-none ${errors.department ? "border-red-500" : "border-gray-300"
//                                 }`}
//                         >
//                             <option value="">
//                                 {deptLoading ? "Loading..." : "Select Department"}
//                             </option>

//                             {departments?.data?.length > 0 && departments?.data?.map((dept) => (
//                                 <option key={dept.id} value={dept.id}>
//                                     {dept.name}
//                                 </option>
//                             ))}
//                         </select>

//                         {errors.department && (
//                             <p className="text-sm text-red-500 mt-1">{errors.department.message}</p>
//                         )}
//                     </div>

//                     {/* Specialization */}
//                     {/* <div>
//                                 <label className="font-medium text-sm text-gray-700 mb-1">Specialization</label>
//                                 <input {...register("specialization")}
//                                     className={`w-full border rounded-lg p-2 outline-none ${errors.specialization ? "border-red-500" : "border-gray-300"
//                                         }`}
//                                     placeholder="Specialization"
//                                 />
//                                 {errors.specialization && <p className="text-sm text-red-500 mt-1">{errors.specialization.message}</p>}
//                             </div> */}
//                     <div>
//                         <label className="font-medium text-sm text-gray-700 mb-1">
//                             Specialization <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <select
//                             {...register("specialization")}
//                             className={`w-full border text-gray-500 rounded-lg p-2 outline-none ${errors.specialization ? "border-red-500" : "border-gray-300"
//                                 }`}
//                         >
//                             <option value="">
//                                 {specLoading ? "Loading..." : "Select Specialization"}
//                             </option>

//                             {specializations?.data?.length > 0 && specializations?.data?.map((spec) => (
//                                 <option key={spec.id} value={spec.id}>
//                                     {spec.name}
//                                 </option>
//                             ))}
//                         </select>

//                         {errors.specialization && (
//                             <p className="text-sm text-red-500 mt-1">
//                                 {errors.specialization.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Enrollment Year */}
//                     <div>
//                         <label className="font-medium text-sm text-gray-700 mb-1">
//                             Enrollment (Month / Year) <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <MonthInput name="enrollmentYear" register={register} watch={watch} error={errors.enrollmentYear} />
//                         {errors.enrollmentYear && (
//                             <p className="text-sm text-red-500 mt-1">{errors.enrollmentYear.message}</p>
//                         )}
//                     </div>

//                     <div className="space-y-2">
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Graduation (Month / Year)
//                             <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <MonthInput
//                             name="graduationYear"
//                             register={register}
//                             watch={watch}
//                             error={errors.graduationYear}
//                             disabled={watch("isPursuing")}
//                         />
//                         <div className="flex items-center gap-2">
//                             <input
//                                 type="checkbox"
//                                 id="pursuing"
//                                 checked={watch("isPursuing")}
//                                 onChange={(e) => {
//                                     const checked = e.target.checked;
//                                     setValue("isPursuing", checked);
//                                     if (checked) setValue("graduationYear", "");
//                                 }}
//                             />
//                             <label htmlFor="pursuing" className="text-sm text-gray-600">Still Pursuing</label>
//                         </div>
//                         {errors.graduationYear && (
//                             <p className="text-sm text-red-500 mt-1">{errors.graduationYear.message}</p>
//                         )}
//                     </div>

//                     {/* CGPA */}
//                     <div>
//                         <label className="font-medium text-sm text-gray-700 mb-1">CGPA
//                             <span className="text-red-500 ml-0.5">*</span>
//                         </label>
//                         <input {...register("cgpa")}
//                             className={`w-full border rounded-lg p-2 outline-none ${errors.cgpa ? "border-red-500" : "border-gray-300"
//                                 }`}
//                             placeholder="CGPA"
//                         />
//                         {errors.cgpa && <p className="text-sm text-red-500 mt-1">{errors.cgpa.message}</p>}
//                     </div>

//                     {/* Roll Number */}
//                     <div>
//                         <label className="font-medium text-sm text-gray-700 mb-1">Roll Number (Optional)</label>
//                         <input {...register("rollNumber")}
//                             className={`w-full border rounded-lg p-2 outline-none ${errors.rollNumber ? "border-red-500" : "border-gray-300"
//                                 }`}
//                             placeholder="Roll Number"
//                         />
//                         {errors.rollNumber && <p className="text-sm text-red-500 mt-1">{errors.rollNumber.message}</p>}
//                     </div>

//                     {/* Skills */}
//                     <div className="col-span-2  md:col-span-2 space-y-1.5">
//                         <label className="block text-sm font-medium text-gray-700">
//                             Skills
//                             <span className="text-red-500 ml-0.5">*</span>
//                         </label>

//                         <div className="flex gap-2 max-w-md">
//                             <input
//                                 placeholder="Type skill (e.g. React) and click '+'"
//                                 value={skillInput}
//                                 onChange={(e) => setSkillInput(e.target.value)}
//                                 onKeyDown={handleSkillKeyDown}
//                                 className="flex-1 border border-gray-300 rounded-lg p-2 outline-none text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                             />
//                             <button
//                                 type="button"
//                                 onClick={addSkill}
//                                 className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all active:scale-95 cursor-pointer shadow-sm"
//                             >
//                                 +
//                             </button>
//                         </div>
//                         {errors.skills && <p className="text-sm text-red-500 mt-1">{errors.skills.message}</p>}
//                         <div className="flex gap-2 mb-2 flex-wrap">
//                             {skills.map((s) => (
//                                 <span key={s} className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold border border-blue-200 shadow-sm animate-fade-in">
//                                     {s}
//                                     <button
//                                         type="button"
//                                         onClick={() => removeSkill(s)}
//                                         className="hover:text-red-500 font-bold cursor-pointer transition-colors"
//                                     >
//                                         ✕
//                                     </button>
//                                 </span>
//                             ))}
//                         </div>
//                     </div>




//                     {/* Buttons */}
//                     <div className="col-span-3 flex justify-end gap-4 pt-4">
//                         <button
//                             type="submit"
//                             disabled={isVendorAdding}
//                             className="px-4 cursor-pointer py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//                         >
//                             {isVendorAdding ? 'Saving...' : 'Save User'}
//                         </button>
//                     </div>
//                 </form>
//             </motion.div>
//         </motion.div >
//     );
// }



// const MonthInput = ({ name, register, watch, error, disabled, placeholder = "MM/YYYY" }) => {
//     const [focused, setFocused] = useState(false);
//     const value = watch(name);
//     const showPlaceholder = !value && !focused;

//     const { onBlur, ...rest } = register(name);

//     return (
//         <input
//             type={showPlaceholder ? "text" : "month"}
//             placeholder={placeholder}
//             disabled={disabled}
//             {...rest}
//             onFocus={() => setFocused(true)}
//             onBlur={(e) => {
//                 setFocused(false);
//                 onBlur(e);
//             }}
//             className={`w-full border rounded-lg p-2 outline-none text-gray-500
//         ${error ? "border-red-500" : "border-gray-300"}
//         ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
//         />
//     );
// };


import { useState, useEffect, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import PhoneInput from "react-phone-input-2";
import Select from "react-select";
import { motion } from 'framer-motion'
import { useGetCountryDataQuery } from "../../../redux/services/externalApi";
import { X } from "lucide-react";
import { useGetDegreeCampusDetailsQuery, useGetDepartmentCampusDetailsQuery, useGetSpecializationByDepartmentQuery } from "../../../redux/services/vendorApi";
import { isValidPhoneNumber } from "libphonenumber-js";

const validationSchema = yup.object().shape({
    firstName: yup.string().required("First Name is required").max(50, "First Name cannot exceed 50 characters.").min(2, "First Name must be at least 2 characters.")
        .matches(/^\S+$/, "First Name cannot contain spaces."),
    lastName: yup.string().required("Last Name is required").min(2, "Last Name must be at least 2 characters.")
        .max(50, "Last Name cannot exceed 50 characters.").matches(/^\S+$/, "Last Name cannot contain spaces."),

    // birthCountry: yup.object().nullable().required("Birth Country is required"),
    nationality: yup.object().nullable().required("Nationality is required"),
    countryOfResidence: yup.object().nullable().required("Country of Residence is required"),

    email: yup.string().email("Invalid email").required("Email is required"),

    mobileNumber: yup
        .string()
        .required("Mobile number is required")
        .test(
            "no-leading-zero",
            "Mobile number cannot start with 0",
            (value) => !!value && !value.startsWith("0")
        )
        .test(
            "valid-phone-for-country",
            "Enter a valid mobile number",
            function (value) {
                const { selectedCountry } = this.options.context || {};
                if (!value || !selectedCountry?.countryCode) return true;

                const fullNumber = `+${selectedCountry.dialCode}${value}`;
                return isValidPhoneNumber(fullNumber, selectedCountry.countryCode.toUpperCase());
            }
        ),
    degree: yup.string().when([], {
        then: (schema) => schema.required("Degree is required"),
    }),
    enrollmentYear: yup
        .string()
        .required("Enrollment Year is required"),

    specialization: yup.string().when([], {
        then: (schema) => schema.required("Specialization is required"),
    }),

    graduationYear: yup.string().when("isPursuing", {
        is: true,
        then: (schema) => schema.notRequired(),
        otherwise: (schema) => schema.required("Graduation year is required"),
    }),


    // cgpa: yup.string().when([], {
    //     then: (schema) => schema.required("CGPA required"),
    // }),

    cgpa: yup
        .string()
        .required("CGPA is required")
        .test(
            "valid-cgpa",
            "CGPA must be between 1.0 and 10",
            (value) => {
                if (!value) return false;
                const num = Number(value);
                return !isNaN(num) && num >= 1.0 && num <= 10;
            }
        )
        .test(
            "valid-format",
            "Enter a valid CGPA (e.g. 8.5)",
            (value) => !!value && /^\d{1,2}(\.\d{1,2})?$/.test(value)
        ),


    department: yup.string().when([], {
        then: (schema) => schema.required("Department required"),
    }),
    skills: yup.array().of(yup.string()).when([], {
        then: (schema) => schema.min(1, "Skills required").required("Skills required"),
    }),
});

// const moduleType = localStorage.getItem('module')

export default function UserForm({ onSubmit, isVendorAdding, onClose }) {
    const [skills, setSkills] = useState([]);
    const [skillInput, setSkillInput] = useState("");
    const [selectedCountry, setSelectedCountry] = useState({});

    const addSkill = (e) => {
        if (e) e.preventDefault();
        const trimmed = skillInput.trim();
        if (trimmed && !skills.includes(trimmed)) {
            setSkills([...skills, trimmed]);
            setSkillInput("");
        }
    };

    // console.log("ff", sele)

    const removeSkill = (skillToRemove) => {
        setSkills(skills.filter((s) => s !== skillToRemove));
    };

    const handleSkillKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            addSkill();
        }
    };

    const {
        register,
        control,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(validationSchema),
        mode: "onBlur",
        context: { selectedCountry }
    });

    const isFirstRender = useRef(true);

    useEffect(() => {
        register("skills");
    }, [register]);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            setValue("skills", skills);
            return;
        }
        setValue("skills", skills, { shouldValidate: true });
    }, [skills, setValue]);

    // When a graduation month/year is selected, ensure "isPursuing" is false
    useEffect(() => {
        const gradYear = watch('graduationYear');
        if (gradYear) {
            setValue('isPursuing', false);
        }
    }, [watch('graduationYear')]);

    const countryCode = watch("countryCode") || "in";
    const { data: countryData, isLoading: countryLoading } = useGetCountryDataQuery();
    // const 
    const countryOptions =
        countryData?.data?.map((item) => ({
            label: item?.name,
            value: item?.name,
        })) || [];

    const {
        data: degrees = [],
        isLoading: degLoading,
    } = useGetDegreeCampusDetailsQuery();
    const selectedDegreeId = watch('degree');

    const {
        data: departments = [],
        isLoading: deptLoading,
    } = useGetDepartmentCampusDetailsQuery(selectedDegreeId, { skip: !selectedDegreeId });

    const selectedDepartmentId = watch('department');
    const {
        data: specializations = [],
        isLoading: specLoading,
    } = useGetSpecializationByDepartmentQuery(selectedDepartmentId, { skip: !selectedDepartmentId });


    const handleFormSubmit = (data) => {
        // console.log("koko", data)
        // console.log("data ", skills, skillInput)
        const payload = {
            first_name: data.firstName,
            last_name: data.lastName,
            email: data.email,
            mobile: data.mobileNumber,
            birth_country: data.birthCountry?.value,
            nationality: data.nationality?.value,
            country_of_residence: data.countryOfResidence?.value,
            country_code: countryCode,
            university_name: data.universityName,
            college_name: data.collegeName,
            degree: data.degree,
            specialization: data.specialization,
            enrollment_year: data.enrollmentYear,
            graduation_year: data.graduationYear,
            cgpa: data.cgpa,
            roll_number: data.rollNumber,
            department: data.department,
            is_persuing: data?.isPursuing,
            skills: skills
        };

        onSubmit(payload, false);
    };

    // console.log("specializations",specializations)

    // console.log("errr", errors)

    return (
        <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1002] p-2 sm:p-4">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-2xl max-h-[80vh] md:max-h-[90vh] overflow-y-auto shadow-xl w-full max-w-5xl p-4 sm:p-6">
                <div className="mb-4 sm:mb-5 border-b border-gray-300 pb-3 flex justify-between items-center gap-3">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-500">
                        Add New User
                    </h2>
                    <div className="shrink-0">
                        <X className="cursor-pointer" onClick={onClose} />
                    </div>
                </div>



                <form
                    onSubmit={handleSubmit((data) => handleFormSubmit(data, false))}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                    {/* First Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            First Name <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <input
                            {...register("firstName")}
                            placeholder="Enter first name"
                            className={`w-full border rounded-lg p-2 outline-none ${errors.firstName ? "border-red-500" : "border-gray-300"
                                }`}
                        />
                        {errors.firstName && (
                            <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>
                        )}
                    </div>

                    {/* Last Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Last Name <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <input
                            {...register("lastName")}
                            placeholder="Enter last name"
                            className={`w-full border rounded-lg p-2 outline-none ${errors.lastName ? "border-red-500" : "border-gray-300"
                                }`}
                        />
                        {errors.lastName && (
                            <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>
                        )}
                    </div>



                    {/* Nationality */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nationality <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <Controller
                            name="nationality"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={countryOptions}
                                    placeholder="Select Nationality"
                                    classNamePrefix="react-select"
                                    styles={{
                                        control: (base, state) => ({
                                            ...base,
                                            borderColor: errors.nationality ? "#ef4444" : "#d1d5db",
                                        }),
                                    }}
                                />
                            )}
                        />
                        {errors.nationality && (
                            <p className="text-sm text-red-500 mt-1">{errors.nationality.message}</p>
                        )}
                    </div>

                    {/* Country of Residence */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Country of Residence <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <Controller
                            name="countryOfResidence"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={countryOptions}
                                    placeholder="Select Country of Residence"
                                    classNamePrefix="react-select"
                                    className=" outline-none"
                                    styles={{
                                        control: (base, state) => ({
                                            ...base,
                                            borderColor: errors.countryOfResidence ? "#ef4444" : "#d1d5db",
                                        }),
                                    }}
                                />
                            )}
                        />
                        {errors.countryOfResidence && (
                            <p className="text-sm text-red-500 mt-1">
                                {errors.countryOfResidence.message}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <input
                            {...register("email")}
                            type="email"
                            placeholder="Enter email"
                            className={`w-full border rounded-lg p-2 outline-none ${errors.email ? "border-red-500" : "border-gray-300"
                                }`}
                        />
                        {errors.email && (
                            <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Mobile Number */}
                    <Controller
                        name="mobileNumber"
                        control={control}
                        rules={{
                            required: "Mobile number is required",
                            validate: (value) => {
                                const mobile = String(value || "").trim();

                                if (!mobile) {
                                    return "Mobile number is required";
                                }

                                if (mobile.startsWith("0")) {
                                    return "Mobile number cannot start with 0";
                                }

                                return true;
                            },
                        }}
                        render={({ field }) => (
                            <div className="flex flex-col gap-1 min-w-0">
                                <label className="text-sm font-medium text-gray-700">
                                    Mobile Number{" "}
                                    <span className="text-red-500 ml-0.5">*</span>
                                </label>

                                <div className="w-full min-w-0">
                                    <PhoneInput
                                        country="in"
                                        value={
                                            field.value
                                                ? `${watch("countryCode") || "+91"}${field.value}`
                                                : ""
                                        }
                                        containerStyle={{ width: "100%" }}
                                        inputStyle={{ width: "100%" }}
                                        onMount={(value, countryData) => {
                                            setSelectedCountry(countryData);
                                            setValue("countryCode", `+${countryData.dialCode}`);
                                        }}
                                        onChange={(val, countryData) => {
                                            const localNumber = val.startsWith(countryData.dialCode)
                                                ? val.substring(countryData.dialCode.length)
                                                : val;

                                            field.onChange(localNumber);
                                            setValue("countryCode", `+${countryData.dialCode}`);
                                            setSelectedCountry(countryData);
                                        }}
                                        inputProps={{
                                            required: true,
                                            name: "mobileNumber",
                                        }}
                                    />
                                </div>

                                {errors.mobileNumber && (
                                    <span className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
                                        <span>⚠</span>
                                        {errors.mobileNumber.message}
                                    </span>
                                )}
                            </div>
                        )}
                    />

                    <div>
                        <label className="font-medium text-sm text-gray-700 mb-1">Degree <span className="text-red-500 ml-0.5">*</span></label>
                        <select
                            {...register("degree")}
                            className={`w-full border rounded-lg p-2 outline-none ${errors.degree ? "border-red-500" : "border-gray-300"
                                }`}
                        >
                            <option value="">
                                {degLoading ? "Loading..." : "Select Degree"}
                            </option>

                            {degrees?.data?.length > 0 && degrees?.data?.map((deg) => (
                                <option key={deg.id} value={deg.id}>
                                    {deg.name}
                                </option>
                            ))}
                        </select>

                        {errors.degree && (
                            <p className="text-sm text-red-500 mt-1">{errors.degree.message}</p>
                        )}
                    </div>

                    {/* Department */}
                    <div>
                        <label className="font-medium text-sm text-gray-700 mb-1">Department <span className="text-red-500 ml-0.5">*</span></label>
                        <select
                            {...register("department")}
                            className={`w-full border text-gray-500 rounded-lg p-2 outline-none ${errors.department ? "border-red-500" : "border-gray-300"
                                }`}
                        >
                            <option value="">
                                {deptLoading ? "Loading..." : "Select Department"}
                            </option>

                            {departments?.data?.length > 0 && departments?.data?.map((dept) => (
                                <option key={dept.id} value={dept.id}>
                                    {dept.name}
                                </option>
                            ))}
                        </select>

                        {errors.department && (
                            <p className="text-sm text-red-500 mt-1">{errors.department.message}</p>
                        )}
                    </div>

                    {/* Specialization */}
                    <div>
                        <label className="font-medium text-sm text-gray-700 mb-1">
                            Specialization <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <select
                            {...register("specialization")}
                            className={`w-full border text-gray-500 rounded-lg p-2 outline-none ${errors.specialization ? "border-red-500" : "border-gray-300"
                                }`}
                        >
                            <option value="">
                                {specLoading ? "Loading..." : "Select Specialization"}
                            </option>

                            {specializations?.data?.length > 0 && specializations?.data?.map((spec) => (
                                <option key={spec.id} value={spec.id}>
                                    {spec.name}
                                </option>
                            ))}
                        </select>

                        {errors.specialization && (
                            <p className="text-sm text-red-500 mt-1">
                                {errors.specialization.message}
                            </p>
                        )}
                    </div>

                    {/* Enrollment Year */}
                    <div>
                        <label className="font-medium text-sm text-gray-700 mb-1">
                            Enrollment (Month / Year) <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <MonthInput name="enrollmentYear" register={register} watch={watch} error={errors.enrollmentYear} />
                        {errors.enrollmentYear && (
                            <p className="text-sm text-red-500 mt-1">{errors.enrollmentYear.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Graduation (Month / Year)
                            <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <MonthInput
                            name="graduationYear"
                            register={register}
                            watch={watch}
                            error={errors.graduationYear}
                            disabled={watch("isPursuing")}
                        />
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="pursuing"
                                checked={watch("isPursuing")}
                                onChange={(e) => {
                                    const checked = e.target.checked;
                                    setValue("isPursuing", checked);
                                    if (checked) setValue("graduationYear", "");
                                }}
                            />
                            <label htmlFor="pursuing" className="text-sm text-gray-600">Still Pursuing</label>
                        </div>
                        {errors.graduationYear && (
                            <p className="text-sm text-red-500 mt-1">{errors.graduationYear.message}</p>
                        )}
                    </div>

                    {/* CGPA */}
                    <div>
                        <label className="font-medium text-sm text-gray-700 mb-1">CGPA
                            <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <input {...register("cgpa")}
                            className={`w-full border rounded-lg p-2 outline-none ${errors.cgpa ? "border-red-500" : "border-gray-300"
                                }`}
                            placeholder="CGPA"
                        />
                        {errors.cgpa && <p className="text-sm text-red-500 mt-1">{errors.cgpa.message}</p>}
                    </div>

                    {/* Roll Number */}
                    <div>
                        <label className="font-medium text-sm text-gray-700 mb-1">Roll Number (Optional)</label>
                        <input {...register("rollNumber")}
                            className={`w-full border rounded-lg p-2 outline-none ${errors.rollNumber ? "border-red-500" : "border-gray-300"
                                }`}
                            placeholder="Roll Number"
                        />
                        {errors.rollNumber && <p className="text-sm text-red-500 mt-1">{errors.rollNumber.message}</p>}
                    </div>

                    {/* Skills */}
                    <div className="col-span-1 sm:col-span-2 md:col-span-2 space-y-1.5">
                        <label className="block text-sm font-medium text-gray-700">
                            Skills
                            <span className="text-red-500 ml-0.5">*</span>
                        </label>

                        <div className="flex gap-2 w-full sm:max-w-md">
                            <input
                                placeholder="Type skill (e.g. React) and click '+'"
                                value={skillInput}
                                onChange={(e) => setSkillInput(e.target.value)}
                                onKeyDown={handleSkillKeyDown}
                                className="flex-1 min-w-0 border border-gray-300 rounded-lg p-2 outline-none text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                            <button
                                type="button"
                                onClick={addSkill}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all active:scale-95 cursor-pointer shadow-sm shrink-0"
                            >
                                +
                            </button>
                        </div>
                        {errors.skills && <p className="text-sm text-red-500 mt-1">{errors.skills.message}</p>}
                        <div className="flex gap-2 mb-2 flex-wrap">
                            {skills.map((s) => (
                                <span key={s} className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold border border-blue-200 shadow-sm animate-fade-in">
                                    {s}
                                    <button
                                        type="button"
                                        onClick={() => removeSkill(s)}
                                        className="hover:text-red-500 font-bold cursor-pointer transition-colors"
                                    >
                                        ✕
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>




                    {/* Buttons */}
                    <div className="col-span-1 sm:col-span-2 md:col-span-3 flex justify-end gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={isVendorAdding}
                            className="w-full sm:w-auto px-4 cursor-pointer py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            {isVendorAdding ? 'Saving...' : 'Save User'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div >
    );
}



const MonthInput = ({ name, register, watch, error, disabled, placeholder = "MM/YYYY" }) => {
    const [focused, setFocused] = useState(false);
    const value = watch(name);
    const showPlaceholder = !value && !focused;

    const { onBlur, ...rest } = register(name);

    return (
        <input
            type={showPlaceholder ? "text" : "month"}
            placeholder={placeholder}
            disabled={disabled}
            {...rest}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
                setFocused(false);
                onBlur(e);
            }}
            className={`w-full border rounded-lg p-2 outline-none text-gray-500
        ${error ? "border-red-500" : "border-gray-300"}
        ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
        />
    );
};