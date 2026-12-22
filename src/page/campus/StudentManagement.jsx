import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Users,
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  Send,
  CheckCircle,
  XCircle,
  MoreVertical,
  Download,
  Upload,
} from "lucide-react";
import {
  useGetCampusStudentsQuery,
  useGetCampusStudentDetailsQuery,
  useAddCampusStudentMutation,
  useUpdateCampusStudentMutation,
  useToggleCampusStudentStatusMutation,
  useResendCampusStudentCredentialsMutation,
  useGetDegreesQuery,
  useGetDepartmentsQuery,
  useGetSpecializationsQuery,
} from "../../redux/services/campusApi";

const STATUS_CONFIG = {
  active: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200", dot: "bg-green-400" },
  inactive: { bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200", dot: "bg-gray-400" },
  pending: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-400" },
};

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
}

export default function CampusStudentManagement() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [degreeFilter, setDegreeFilter] = useState("");
  const [academicYearFilter, setAcademicYearFilter] = useState("");
  const [page, setPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // API queries
  const { data: studentsData, isLoading, refetch } = useGetCampusStudentsQuery({
    search,
    status: statusFilter,
    department: departmentFilter,
    degree: degreeFilter,
    academicYear: academicYearFilter,
    page,
    limit: 20,
  });

  const { data: degreesData } = useGetDegreesQuery("UG");
  const { data: departmentsData } = useGetDepartmentsQuery(degreeFilter);
  const { data: specializationsData } = useGetSpecializationsQuery(departmentFilter);

  // Mutations
  const [addStudent] = useAddCampusStudentMutation();
  const [updateStudent] = useUpdateCampusStudentMutation();
  const [toggleStatus] = useToggleCampusStudentStatusMutation();
  const [resendCredentials] = useResendCampusStudentCredentialsMutation();

  const students = studentsData?.candidates || [];
  const totalPages = studentsData?.total_pages || 1;

  const degrees = degreesData?.degrees || [];
  const departments = departmentsData?.departments || [];
  const specializations = specializationsData?.specializations || [];

  const handleAddStudent = async (formData) => {
    try {
      await addStudent(formData).unwrap();
      toast.success("Student added successfully");
      setShowAddModal(false);
      refetch();
    } catch (err) {
      toast.error(err?.data?.detail || "Failed to add student");
    }
  };

  const handleUpdateStudent = async (candidateId, formData) => {
    try {
      await updateStudent({ candidateId, formData }).unwrap();
      toast.success("Student updated successfully");
      setShowEditModal(false);
      refetch();
    } catch (err) {
      toast.error(err?.data?.detail || "Failed to update student");
    }
  };

  const handleToggleStatus = async (candidateId, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await toggleStatus({ candidateId, status: newStatus }).unwrap();
      toast.success(`Student ${newStatus === "active" ? "activated" : "deactivated"}`);
      refetch();
    } catch (err) {
      toast.error(err?.data?.detail || "Failed to update status");
    }
  };

  const handleResendCredentials = async (candidateId) => {
    try {
      await resendCredentials(candidateId).unwrap();
      toast.success("Credentials sent successfully");
    } catch (err) {
      toast.error(err?.data?.detail || "Failed to send credentials");
    }
  };

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setShowDetailDrawer(true);
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setShowEditModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage students associated with your campus</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-linear-to-r from-[#2B7FFF] to-[#0FA8E0] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            Add Student
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Name, email, roll number..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Degree</label>
              <select
                value={degreeFilter}
                onChange={(e) => setDegreeFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              >
                <option value="">All Degrees</option>
                {degrees.map((deg) => (
                  <option key={deg.id} value={deg.id}>{deg.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Academic Year</label>
              <select
                value={academicYearFilter}
                onChange={(e) => setAcademicYearFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              >
                <option value="">All Years</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("");
                setDegreeFilter("");
                setAcademicYearFilter("");
                setDepartmentFilter("");
              }}
              className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Clear Filters
            </button>
            <button
              onClick={() => refetch()}
              className="px-4 py-2 rounded-xl bg-[#2B7FFF] text-white text-sm font-medium hover:bg-[#1E5ACC] transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Roll Number</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Degree</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Academic Year</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-gray-500">
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#2B7FFF]" />
                      Loading students...
                    </div>
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-3">
                      <Users className="w-12 h-12 text-gray-300" />
                      <p className="text-sm">No students found</p>
                      <button
                        onClick={() => setShowAddModal(true)}
                        className="text-sm text-[#2B7FFF] font-medium hover:underline"
                      >
                        Add your first student
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#2B7FFF] text-white text-sm font-bold flex items-center justify-center">
                          {student.first_name?.[0]}{student.last_name?.[0]}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{student.first_name} {student.last_name}</p>
                          <p className="text-sm text-gray-500">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{student.roll_number || "—"}</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{student.degree || "—"}</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{student.department || "—"}</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{student.academic_year || "—"}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={student.status || "pending"} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(student)}
                          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(student)}
                          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(student.id, student.status)}
                          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
                          title={student.status === "active" ? "Deactivate" : "Activate"}
                        >
                          {student.status === "active" ? (
                            <XCircle className="w-4 h-4" />
                          ) : (
                            <CheckCircle className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={() => handleResendCredentials(student.id)}
                          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
                          title="Resend Credentials"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Page {page} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <AddStudentModal
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddStudent}
          degrees={degrees}
          departments={departments}
          specializations={specializations}
        />
      )}

      {/* Edit Student Modal */}
      {showEditModal && selectedStudent && (
        <EditStudentModal
          student={selectedStudent}
          onClose={() => setShowEditModal(false)}
          onSubmit={handleUpdateStudent}
          degrees={degrees}
          departments={departments}
          specializations={specializations}
        />
      )}

      {/* Student Detail Drawer */}
      {showDetailDrawer && selectedStudent && (
        <StudentDetailDrawer
          student={selectedStudent}
          onClose={() => setShowDetailDrawer(false)}
        />
      )}
    </div>
  );
}

// Add Student Modal Component
function AddStudentModal({ onClose, onSubmit, degrees, departments, specializations }) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile: "",
    country_of_residence: "india",
    degree: "",
    department: "",
    specialization: "",
    enrollment_year: "",
    graduation_year: "",
    is_pursuing: true,
    skills: "",
    roll_number: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new URLSearchParams();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) formDataToSend.append(key, value);
    });
    await onSubmit(formDataToSend);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="bg-linear-to-r from-[#2B7FFF] to-[#0FA8E0] p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Add New Student</h2>
              <p className="text-blue-200 text-sm mt-0.5">Create a student account and send login credentials</p>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">First Name *</label>
              <input
                type="text"
                required
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Last Name *</label>
              <input
                type="text"
                required
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Email Address *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Mobile Number</label>
            <input
              type="tel"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Degree</label>
              <select
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              >
                <option value="">Select Degree</option>
                {degrees.map((deg) => (
                  <option key={deg.id} value={deg.id}>{deg.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Enrollment Year</label>
              <input
                type="month"
                value={formData.enrollment_year}
                onChange={(e) => setFormData({ ...formData, enrollment_year: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Graduation Year</label>
              <input
                type="number"
                placeholder="YYYY"
                value={formData.graduation_year}
                onChange={(e) => setFormData({ ...formData, graduation_year: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Roll Number</label>
            <input
              type="text"
              value={formData.roll_number}
              onChange={(e) => setFormData({ ...formData, roll_number: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Skills (comma-separated)</label>
            <input
              type="text"
              placeholder="python, java, react"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_pursuing"
              checked={formData.is_pursuing}
              onChange={(e) => setFormData({ ...formData, is_pursuing: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-[#2B7FFF] focus:ring-[#2B7FFF]"
            />
            <label htmlFor="is_pursuing" className="text-sm text-gray-700">Currently pursuing this degree</label>
          </div>
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-linear-to-r from-[#2B7FFF] to-[#0FA8E0] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Add Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Edit Student Modal Component
function EditStudentModal({ student, onClose, onSubmit, degrees, departments, specializations }) {
  const [formData, setFormData] = useState({
    first_name: student.first_name || "",
    last_name: student.last_name || "",
    email: student.email || "",
    mobile: student.mobile || "",
    degree: student.degree || "",
    department: student.department || "",
    specialization: student.specialization || "",
    enrollment_year: student.enrollment_year || "",
    graduation_year: student.graduation_year || "",
    skills: student.skills?.join(", ") || "",
    roll_number: student.roll_number || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new URLSearchParams();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) formDataToSend.append(key, value);
    });
    await onSubmit(student.id, formDataToSend);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="bg-linear-to-r from-[#2B7FFF] to-[#0FA8E0] p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Edit Student</h2>
              <p className="text-blue-200 text-sm mt-0.5">Update student information</p>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">First Name *</label>
              <input
                type="text"
                required
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Last Name *</label>
              <input
                type="text"
                required
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Email Address</label>
            <input
              type="email"
              value={formData.email}
              disabled
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-gray-100 text-gray-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Mobile Number</label>
            <input
              type="tel"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Degree</label>
              <select
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              >
                <option value="">Select Degree</option>
                {degrees.map((deg) => (
                  <option key={deg.id} value={deg.id}>{deg.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Enrollment Year</label>
              <input
                type="month"
                value={formData.enrollment_year}
                onChange={(e) => setFormData({ ...formData, enrollment_year: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Graduation Year</label>
              <input
                type="number"
                placeholder="YYYY"
                value={formData.graduation_year}
                onChange={(e) => setFormData({ ...formData, graduation_year: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Roll Number</label>
            <input
              type="text"
              value={formData.roll_number}
              onChange={(e) => setFormData({ ...formData, roll_number: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Skills (comma-separated)</label>
            <input
              type="text"
              placeholder="python, java, react"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] bg-gray-50"
            />
          </div>
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-linear-to-r from-[#2B7FFF] to-[#0FA8E0] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Update Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Student Detail Drawer Component
function StudentDetailDrawer({ student, onClose }) {
  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        <div className="bg-linear-to-br from-[#2B7FFF] to-[#1E5ACC] p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <StatusBadge status={student.status || "pending"} />
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-lg font-bold">
              {student.first_name?.[0]}{student.last_name?.[0]}
            </div>
            <div>
              <h2 className="text-lg font-semibold">{student.first_name} {student.last_name}</h2>
              <p className="text-blue-200 text-sm">{student.email}</p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {[
            ["Full Name", `${student.first_name} ${student.last_name}`],
            ["Email", student.email],
            ["Mobile", student.mobile || "—"],
            ["Roll Number", student.roll_number || "—"],
            ["Degree", student.degree || "—"],
            ["Department", student.department || "—"],
            ["Specialization", student.specialization || "—"],
            ["Enrollment Year", student.enrollment_year || "—"],
            ["Graduation Year", student.graduation_year || "—"],
            ["Skills", student.skills?.join(", ") || "—"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5 border-b border-gray-50">
              <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">{k}</span>
              <span className="text-sm text-gray-800 font-medium text-right max-w-[60%]">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
