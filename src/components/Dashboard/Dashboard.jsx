import React from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useApp } from "../../contexts/AppContext";
import StudentSelector from "../StudentSelector/StudentSelector";
import FeeDetails from "../FeeDetails/FeeDetails";
import PaymentHistory from "../PaymentHistory/PaymentHistory";
import StudentDashboard from "../StudentDashboard";
import TeacherDashboard from "../TeacherDashboard";
import ErrorBoundary from "../common/ErrorBoundary";
// import "./Dashboard.css";

const Dashboard = () => {
  const { getUserRole } = useAuth();
  const { state } = useApp();
  const { selectedStudent, error } = state;
  const userRole = getUserRole();

  // Dashboard is now admin-only
  // Students and teachers are redirected to their profile page
  
  // Admin dashboard (fee payment system)
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Admin Dashboard - Fee Payment Portal</h1>
        <p>Secure and convenient fee payment management system</p>
      </div>

      {error && (
        <div className="error-alert">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-sm btn-secondary"
          >
            Refresh
          </button>
        </div>
      )}

      <div className="dashboard-content">
        <ErrorBoundary>
          <StudentSelector />
        </ErrorBoundary>

        {selectedStudent && (
          <>
            <ErrorBoundary>
              <FeeDetails />
            </ErrorBoundary>

            <ErrorBoundary>
              <PaymentHistory />
            </ErrorBoundary>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
