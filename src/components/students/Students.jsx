import React, { useState } from "react";
import { useStudents } from "../../hooks/useStudents";
import { useStudentFilters } from "../../hooks/useStudentFilters";
import { transformStudentForEdit } from "../../utils/studentUtils";
import { INITIAL_FORM_DATA } from "../../utils/constants";

// Components
import LoadingSpinner from "../common/LoadingSpinner";
import ErrorMessage from "../common/ErrorMessage";
import StudentHeader from "./StudentHeader";
import StudentFilters from "./StudentFilters";
import StudentTable from "./StudentTable";
import StudentModal from "./StudentModal";

const Students = () => {
  // Custom hooks
  const {
    students,
    loading,
    error,
    filterOptions,
    fetchStudents,
    updateStudent,
  } = useStudents();

  const {
    searchTerm,
    setSearchTerm,
    selectedClass,
    setSelectedClass,
    selectedSection,
    setSelectedSection,
    selectedYear,
    setSelectedYear,
    filteredStudents,
    clearAllFilters,
    clearIndividualFilter,
    hasActiveFilters,
  } = useStudentFilters(students);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  // Modal handlers
  const handleEdit = (student) => {
    setSelectedStudent(student);
    setFormData(transformStudentForEdit(student));
    setIsModalOpen(true);
  };

  const handleUpdate = async (enrollmentNo, updateData) => {
    setIsUpdating(true);
    try {
      const result = await updateStudent(enrollmentNo, updateData);

      if (result.success) {
        setUpdateSuccess(true);
        setTimeout(() => {
          setUpdateSuccess(false);
          closeModal();
        }, 2000);
      } else {
        alert(`Failed to update student: ${result.error}`);
      }
    } catch (error) {
      alert("Failed to update student. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
    setFormData(INITIAL_FORM_DATA);
    setUpdateSuccess(false);
    setIsUpdating(false);
  };

  // Render loading state
  if (loading) {
    return <LoadingSpinner message="Loading students..." />;
  }

  // Render error state
  if (error) {
    return (
      <ErrorMessage
        error={error}
        onRetry={fetchStudents}
        title="Error Loading Students"
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <StudentHeader
          totalStudents={students.length}
          filteredStudents={filteredStudents.length}
        />

        {/* Filters */}
        <StudentFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedClass={selectedClass}
          setSelectedClass={setSelectedClass}
          selectedSection={selectedSection}
          setSelectedSection={setSelectedSection}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          availableClasses={filterOptions.classes}
          availableSections={filterOptions.sections}
          availableYears={filterOptions.years}
          clearAllFilters={clearAllFilters}
          clearIndividualFilter={clearIndividualFilter}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Table */}
        <StudentTable students={filteredStudents} onEdit={handleEdit} />

        {/* Footer */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-4">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>
              Showing {filteredStudents.length} of {students.length} students
            </span>
            <span>Last updated: {new Date().toLocaleDateString("en-IN")}</span>
          </div>
        </div>

        {/* Modal */}
        <StudentModal
          isOpen={isModalOpen}
          selectedStudent={selectedStudent}
          formData={formData}
          setFormData={setFormData}
          onClose={closeModal}
          onUpdate={handleUpdate}
          isUpdating={isUpdating}
          updateSuccess={updateSuccess}
        />
      </div>
    </div>
  );
};

export default Students;
