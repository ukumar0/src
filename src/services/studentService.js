import { API_ENDPOINTS } from "../utils/constants";

export const studentService = {
  async getAllStudents() {
    try {
      const response = await fetch(API_ENDPOINTS.GET_ALL_STUDENTS, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Network request was not OK");
      }

      const data = await response.json();
      return data.students;
    } catch (error) {
      console.error("Error fetching all students:", error);
      throw new Error(
        "Failed to load students. Please check your server connection."
      );
    }
  },

  async updateStudent(enrollmentNo, updateData) {
    try {
      const response = await fetch(API_ENDPOINTS.UPDATE_STUDENT(enrollmentNo), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) {
        throw new Error("Failed to update student");
      }

      return await response.json();
    } catch (error) {
      console.error("Error updating student:", error);
      throw new Error("Failed to update student. Please try again.");
    }
  },
};
