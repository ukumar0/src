import api from "../config/api";

export const paymentService = {
  createOrder: (data) => api.post("/payments/create-order", data),
  verifyPayment: (data) => api.post("/payments/verify", data),
  getTransactionHistory: (studentId, params = {}) =>
    api.get(`/payments/transactions/${studentId}`, { params }),
  processRefund: (data) => api.post("/payments/refund", data),
};
