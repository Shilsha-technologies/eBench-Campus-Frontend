import { useState } from "react";
import Card from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import ProgressBar from "../../components/student/shared/ProgressBar";
import Icon from "../../components/student/shared/Icon";
import toast from "react-hot-toast";

export default function StudentProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "Aryan",
    lastName: "Mehta",
    dateOfBirth: "2002-05-15",
    gender: "Male",
    profilePhoto: null,

    // Contact Information
    email: "aryan.mehta@gmail.com",
    phone: "+91 9876543210",
    address: "123, Street Name, City",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",

    // Academic Information
    studentId: "STU2024001",
    college: "Bombay College of Engineering",
    department: "Computer Science",
    degree: "B.Tech",
    specialization: "Software Engineering",
    currentYear: "3rd Year",
    graduationYear: "2027",
    cgpa: "8.5",

    // Skills
    technicalSkills: ["React", "Node.js", "Python", "JavaScript", "SQL"],
    softSkills: ["Communication", "Teamwork", "Problem Solving", "Leadership"],

    // Resume
    resume: null,
  });

  const [newSkill, setNewSkill] = useState("");
  const [newSoftSkill, setNewSoftSkill] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTechnicalSkill = () => {
    if (newSkill.trim() && !formData.technicalSkills.includes(newSkill.trim())) {
      setFormData((prev) => ({
        ...prev,
        technicalSkills: [...prev.technicalSkills, newSkill.trim()],
      }));
      setNewSkill("");
    }
  };

  const handleRemoveTechnicalSkill = (skill) => {
    setFormData((prev) => ({
      ...prev,
      technicalSkills: prev.technicalSkills.filter((s) => s !== skill),
    }));
  };

  const handleAddSoftSkill = () => {
    if (newSoftSkill.trim() && !formData.softSkills.includes(newSoftSkill.trim())) {
      setFormData((prev) => ({
        ...prev,
        softSkills: [...prev.softSkills, newSoftSkill.trim()],
      }));
      setNewSoftSkill("");
    }
  };

  const handleRemoveSoftSkill = (skill) => {
    setFormData((prev) => ({
      ...prev,
      softSkills: prev.softSkills.filter((s) => s !== skill),
    }));
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, resume: file.name }));
      toast.success("Resume uploaded successfully");
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully");
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const calculateProfileCompletion = () => {
    let filled = 0;
    let total = 0;

    // Personal info (5 fields)
    total += 5;
    if (formData.firstName) filled++;
    if (formData.lastName) filled++;
    if (formData.dateOfBirth) filled++;
    if (formData.gender) filled++;
    if (formData.profilePhoto) filled++;

    // Contact info (4 fields)
    total += 4;
    if (formData.email) filled++;
    if (formData.phone) filled++;
    if (formData.city) filled++;
    if (formData.state) filled++;

    // Academic info (5 fields)
    total += 5;
    if (formData.college) filled++;
    if (formData.department) filled++;
    if (formData.degree) filled++;
    if (formData.currentYear) filled++;
    if (formData.graduationYear) filled++;

    // Skills (2 categories)
    total += 2;
    if (formData.technicalSkills.length > 0) filled++;
    if (formData.softSkills.length > 0) filled++;

    // Resume
    total += 1;
    if (formData.resume) filled++;

    return Math.round((filled / total) * 100);
  };

  const profileCompletion = calculateProfileCompletion();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
          <p className="text-slate-500 mt-1">
            Manage your personal information and academic details
          </p>
        </div>
        {!isEditing ? (
          <Button variant="primary" onClick={() => setIsEditing(true)}>
            <Icon name="edit" className="w-4 h-4" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Profile Completion */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-lg font-bold">
              {formData.firstName[0]}
              {formData.lastName[0]}
            </div>
            <div>
              <p className="font-semibold text-slate-900">
                {formData.firstName} {formData.lastName}
              </p>
              <p className="text-sm text-slate-500">{formData.studentId}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-indigo-600">
              {profileCompletion}%
            </p>
            <p className="text-sm text-slate-500">Profile Complete</p>
          </div>
        </div>
        <ProgressBar value={profileCompletion} color="indigo" showLabel />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Personal & Contact */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  First Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.firstName}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Last Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.lastName}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Date of Birth
                </label>
                {isEditing ? (
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.dateOfBirth}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Gender
                </label>
                {isEditing ? (
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <p className="text-slate-900">{formData.gender}</p>
                )}
              </div>
            </div>
          </Card>

          {/* Contact Information */}
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.email}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Phone
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.phone}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Address
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.address}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  City
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.city}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  State
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.state}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Pincode
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.pincode}</p>
                )}
              </div>
            </div>
          </Card>

          {/* Academic Information */}
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">
              Academic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Student ID
                </label>
                <p className="text-slate-900">{formData.studentId}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  College
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="college"
                    value={formData.college}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.college}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Department
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.department}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Degree
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="degree"
                    value={formData.degree}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.degree}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Specialization
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.specialization}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Current Year
                </label>
                {isEditing ? (
                  <select
                    name="currentYear"
                    value={formData.currentYear}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                ) : (
                  <p className="text-slate-900">{formData.currentYear}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Graduation Year
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.graduationYear}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  CGPA
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="cgpa"
                    value={formData.cgpa}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-slate-900">{formData.cgpa}</p>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Skills & Resume */}
        <div className="space-y-6">
          {/* Technical Skills */}
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Technical Skills</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {formData.technicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                >
                  {skill}
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveTechnicalSkill(skill)}
                      className="hover:text-indigo-900"
                    >
                      <Icon name="close" className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddTechnicalSkill()}
                  placeholder="Add skill"
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                />
                <Button size="sm" onClick={handleAddTechnicalSkill}>
                  <Icon name="plus" className="w-4 h-4" />
                </Button>
              </div>
            )}
          </Card>

          {/* Soft Skills */}
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Soft Skills</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {formData.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm"
                >
                  {skill}
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveSoftSkill(skill)}
                      className="hover:text-emerald-900"
                    >
                      <Icon name="close" className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSoftSkill}
                  onChange={(e) => setNewSoftSkill(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddSoftSkill()}
                  placeholder="Add skill"
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                />
                <Button size="sm" onClick={handleAddSoftSkill}>
                  <Icon name="plus" className="w-4 h-4" />
                </Button>
              </div>
            )}
          </Card>

          {/* Resume Upload */}
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Resume</h3>
            {formData.resume ? (
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Icon name="file" className="w-8 h-8 text-indigo-500" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {formData.resume}
                  </p>
                  <p className="text-xs text-slate-500">Uploaded</p>
                </div>
                {isEditing && (
                  <Button variant="ghost" size="sm">
                    <Icon name="edit" className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ) : (
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                <Icon name="upload" className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-600 mb-2">
                  Upload your resume (PDF, DOCX)
                </p>
                {isEditing && (
                  <>
                    <input
                      type="file"
                      id="resume-upload"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="resume-upload"
                      className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg cursor-pointer hover:bg-indigo-700"
                    >
                      Choose File
                    </label>
                  </>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
