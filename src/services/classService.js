import { API_BASE_URL } from '../config/api';

// Get all classes (admin only)
export const getAllClasses = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/classes`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch classes');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching classes:', error);
    throw error;
  }
};

// Get student's class information
export const getStudentClass = async (studentId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/classes/student/${studentId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch student class');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching student class:', error);
    throw error;
  }
};

// Get teacher's classes
export const getTeacherClasses = async (teacherId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/classes/teacher/${teacherId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch teacher classes');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
};

// Create new class (admin only)
export const createClass = async (classData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/classes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(classData),
    });

    if (!response.ok) {
      throw new Error('Failed to create class');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating class:', error);
    throw error;
  }
};

// Update class (admin only)
export const updateClass = async (classId, classData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/classes/${classId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(classData),
    });

    if (!response.ok) {
      throw new Error('Failed to update class');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating class:', error);
    throw error;
  }
};

// Delete class (admin only)
export const deleteClass = async (classId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/classes/${classId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to delete class');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error deleting class:', error);
    throw error;
  }
};

// Add student to class
export const addStudentToClass = async (classId, studentId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/classes/add-student`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ classId, studentId }),
    });

    if (!response.ok) {
      throw new Error('Failed to add student to class');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding student to class:', error);
    throw error;
  }
};

// Remove student from class
export const removeStudentFromClass = async (classId, studentId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/classes/remove-student`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ classId, studentId }),
    });

    if (!response.ok) {
      throw new Error('Failed to remove student from class');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error removing student from class:', error);
    throw error;
  }
}; 