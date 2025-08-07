// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import { AuthProvider } from "./contexts/AuthContext";
// import { ThemeProvider } from "./contexts/ThemeContext";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Students from "./pages/Students";
// import Employees from "./pages/Employees";
// import Classes from "./pages/Classes";
// import Subjects from "./pages/Subjects";
// import Fees from "./pages/Fees";
// import Attendance from "./pages/Attendance";
// import Timetable from "./pages/Timetable";
// import Exams from "./pages/Exams";
// import Reports from "./pages/Reports";
// import Settings from "./pages/Settings";
// import Accounts from "./pages/Accounts";
// import ProtectedRoute from "./components/ProtectedRoute";
// import Layout from "./components/Layout";
// import CreateStudent from "./pages/AddStudent";
// import TeacherRegistrationForm from "./pages/AddTeacher";

// function App() {
//   return (
//     <ThemeProvider>
//       <AuthProvider>
//         <Router>
//           <div className="App">
//             <Routes>
//               <Route path="/login" element={<Login />} />
//               <Route path="/" element={<Navigate to="/dashboard" />} />
//               <Route
//                 path="/*"
//                 element={
//                   <ProtectedRoute>
//                     <Layout>
//                       <Routes>
//                         <Route path="/dashboard" element={<Dashboard />} />
//                         <Route path="/students" element={<Students />} />
//                         <Route path="/employees" element={<Employees />} />
//                         <Route path="/classes" element={<Classes />} />
//                         <Route path="/subjects" element={<Subjects />} />
//                         <Route path="/fees" element={<Fees />} />
//                         <Route path="/attendance" element={<Attendance />} />
//                         <Route path="/timetable" element={<Timetable />} />
//                         <Route path="/exams" element={<Exams />} />
//                         <Route path="/reports" element={<Reports />} />
//                         <Route path="/accounts" element={<Accounts />} />
//                         <Route path="/settings" element={<Settings />} />
//                         <Route
//                           path="/add-student"
//                           element={<CreateStudent />}
//                         />
//                         <Route
//                           path="/add-teacher"
//                           element={<TeacherRegistrationForm />}
//                         />
//                       </Routes>
//                     </Layout>
//                   </ProtectedRoute>
//                 }
//               />
//             </Routes>
//           </div>
//         </Router>
//       </AuthProvider>
//     </ThemeProvider>
//   );
// }

// export default App;

import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AppProvider } from "./contexts/AppContext";
// import { ToastContainer } from "react-toastify";
import ErrorBoundary from "./components/common/ErrorBoundary";
// import "react-toastify/dist/ReactToastify.css";

// Pages & Components
import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
import Dashboard from "./components/Dashboard/Dashboard"; // Updated import path
import Students from "./pages/Students";
import Employees from "./pages/Employees";
import Classes from "./pages/Classes";
import Subjects from "./pages/Subjects";
import Fees from "./pages/Fees";
import Attendance from "./pages/Attendance";
import Timetable from "./pages/Timetable";
import Exams from "./pages/Exams";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Accounts from "./pages/Accounts";
import CreateStudent from "./pages/AddStudent";
import TeacherRegistrationForm from "./pages/AddTeacher";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleBasedRedirect from "./components/RoleBasedRedirect";
import RoleAwareStudents from "./components/RoleAwareStudents";
import RoleAwareClasses from "./components/RoleAwareClasses";
import RoleAwareSubjects from "./components/RoleAwareSubjects";
import RoleAwareFees from "./components/RoleAwareFees";
import RoleAwareAttendance from "./components/RoleAwareAttendance";
import RoleAwareTimetable from "./components/RoleAwareTimetable";
import RoleAwareExams from "./components/RoleAwareExams";

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <AppProvider>
            <Router>
              <div className="App">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/" element={<RoleBasedRedirect />} />

                  {/* Protected Routes */}
                  <Route
                    path="/*"
                    element={
                      <ProtectedRoute>
                        <Layout>
                          <Routes>
                            {/* Dashboard - Admin only */}
                            <Route 
                              path="/dashboard" 
                              element={
                                <ProtectedRoute requiredRoles={["admin"]}>
                                  <Dashboard />
                                </ProtectedRoute>
                              } 
                            />
                            
                            {/* Students - Admin can manage all, others see their profile only */}
                            <Route path="/students" element={<RoleAwareStudents />} />
                            
                            {/* Profile - Redirects to appropriate profile based on role */}
                            <Route path="/profile" element={<RoleAwareStudents />} />
                            
                            {/* Employees - Admin only */}
                            <Route 
                              path="/employees" 
                              element={
                                <ProtectedRoute requiredRoles={["admin"]}>
                                  <Employees />
                                </ProtectedRoute>
                              } 
                            />
                            
                            {/* Classes - Admin can manage, others view only */}
                            <Route path="/classes" element={<RoleAwareClasses />} />
                            
                            {/* Subjects - Admin can manage, others view only */}
                            <Route path="/subjects" element={<RoleAwareSubjects />} />
                            
                            {/* Fees - Admin can manage, students can view/pay their fees */}
                            <Route path="/fees" element={<RoleAwareFees />} />
                            
                            {/* Attendance - Admin can manage, others view their own */}
                            <Route path="/attendance" element={<RoleAwareAttendance />} />
                            
                            {/* Timetable - Admin can manage, others view their own */}
                            <Route path="/timetable" element={<RoleAwareTimetable />} />
                            
                            {/* Exams - Admin can manage, others view their own */}
                            <Route path="/exams" element={<RoleAwareExams />} />
                            
                            {/* Reports - Admin only */}
                            <Route 
                              path="/reports" 
                              element={
                                <ProtectedRoute requiredRoles={["admin"]}>
                                  <Reports />
                                </ProtectedRoute>
                              } 
                            />
                            
                            {/* Accounts - Admin only */}
                            <Route 
                              path="/accounts" 
                              element={
                                <ProtectedRoute requiredRoles={["admin"]}>
                                  <Accounts />
                                </ProtectedRoute>
                              } 
                            />
                            
                            {/* Settings - Admin only */}
                            <Route 
                              path="/settings" 
                              element={
                                <ProtectedRoute requiredRoles={["admin"]}>
                                  <Settings />
                                </ProtectedRoute>
                              } 
                            />
                            
                            {/* Add Student - Admin only */}
                            <Route
                              path="/add-student"
                              element={
                                <ProtectedRoute requiredRoles={["admin"]}>
                                  <CreateStudent />
                                </ProtectedRoute>
                              }
                            />
                            
                            {/* Add Teacher - Admin only */}
                            <Route
                              path="/add-teacher"
                              element={
                                <ProtectedRoute requiredRoles={["admin"]}>
                                  <TeacherRegistrationForm />
                                </ProtectedRoute>
                              }
                            />
                          </Routes>
                        </Layout>
                      </ProtectedRoute>
                    }
                  />
                </Routes>

                {/* Toast Notifications */}
                {/* <ToastContainer
                  position="top-right"
                  autoClose={5000}
                  hideProgressBar={false}
                  newestOnTop={false}
                  closeOnClick
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="light"
                /> */}
              </div>
            </Router>
          </AppProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
