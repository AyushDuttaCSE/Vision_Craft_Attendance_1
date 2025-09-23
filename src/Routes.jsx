// src/Routes.jsx

import React from "react";
// --- CHANGE THIS LINE ---
// REMOVE BrowserRouter from the import below
import { Routes as RouterRoutes, Route } from "react-router-dom";

// Your existing components
import ScrollToTop from "./components/ScrollToTop"; // Corrected path
import ErrorBoundary from "./components/ErrorBoundary"; // Corrected path

// The protection component
import ProtectedRoute from './components/auth/ProtectedRoute';

// Your pages
import NotFound from "./pages/NotFound"; // Corrected path
import QRCodeScanner from './pages/qr-code-scanner';
import MultiRoleLogin from './pages/multi-role-login';
import FacultyClassManagement from './pages/faculty-class-management';
import StudentDashboard from './pages/student-dashboard';
import AdminUserManagement from './pages/admin-user-management';
import AttendanceAnalytics from './pages/attendance-analytics';
import Unauthorized from "./pages/Unauthorized";

// Renamed to AppRoutes to avoid confusion
const AppRoutes = () => {
  return (
    // --- REMOVE <BrowserRouter> from here ---
    <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* All your routes go here as before */}
        <Route path="/" element={<MultiRoleLogin />} />
        <Route path="/multi-role-login" element={<MultiRoleLogin />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* --- Faculty Only Routes --- */}
        <Route 
          path="/faculty-class-management" 
          element={
            <ProtectedRoute allowedRoles={['faculty']}>
              <FacultyClassManagement />
            </ProtectedRoute>
          } 
        />
        {/* ... other routes ... */}
         <Route 
          path="/attendance-analytics" 
          element={
            <ProtectedRoute allowedRoles={['faculty', 'admin']}>
              <AttendanceAnalytics />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/qr-code-scanner" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <QRCodeScanner />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/student-dashboard" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-user-management" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminUserManagement />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
    </ErrorBoundary>
    // --- REMOVE </BrowserRouter> from here ---
  );
};

// Renamed to AppRoutes
export default AppRoutes;