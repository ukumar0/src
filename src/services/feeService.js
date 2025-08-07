import api from "../config/api";

export const feeService = {
  getFeeDetails: (studentId) =>
    api.get(`http://localhost:5000/api/fees/${studentId}`),
  // generateFeeCollection: (data) => api.post("/fees/generate", data),
  updateLateFees: () => api.put("/fees/update-late-fees"),
};
