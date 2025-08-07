import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const RoleBasedRedirect = () => {
  const { getUserRole } = useAuth();
  const userRole = getUserRole();

  // Redirect users to appropriate default pages based on their role
  switch (userRole) {
    case 'admin':
      return <Navigate to="/dashboard" replace />;
    case 'student':
      // Students are redirected to their profile page
      return <Navigate to="/profile" replace />;
    case 'employee':
    case 'teacher':
      // Teachers and employees are redirected to their profile page
      return <Navigate to="/profile" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default RoleBasedRedirect;