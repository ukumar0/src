import { API_BASE_URL } from '../config/api';

// Get all exams (admin only)
export const getAllExams = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch exams');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching exams:', error);
    throw error;
  }
};

// Get student's exams
export const getStudentExams = async (studentId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/student/${studentId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch student exams');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching student exams:', error);
    throw error;
  }
};

// Get teacher's exams
export const getTeacherExams = async (teacherId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/teacher/${teacherId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch teacher exams');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching teacher exams:', error);
    throw error;
  }
};

// Get exam by ID
export const getExamById = async (examId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/${examId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch exam');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching exam:', error);
    throw error;
  }
};

// Create new exam (admin only)
export const createExam = async (examData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(examData),
    });

    if (!response.ok) {
      throw new Error('Failed to create exam');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating exam:', error);
    throw error;
  }
};

// Update exam (admin only)
export const updateExam = async (examId, examData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/${examId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(examData),
    });

    if (!response.ok) {
      throw new Error('Failed to update exam');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating exam:', error);
    throw error;
  }
};

// Delete exam (admin only)
export const deleteExam = async (examId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/${examId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to delete exam');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error deleting exam:', error);
    throw error;
  }
};

// Submit exam result (teacher only)
export const submitExamResult = async (resultData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/result`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(resultData),
    });

    if (!response.ok) {
      throw new Error('Failed to submit exam result');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error submitting exam result:', error);
    throw error;
  }
};

// Get exam results for an exam
export const getExamResults = async (examId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/${examId}/results`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch exam results');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching exam results:', error);
    throw error;
  }
}; 