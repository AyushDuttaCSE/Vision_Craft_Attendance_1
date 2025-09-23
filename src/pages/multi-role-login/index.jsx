import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleCard from './components/RoleCard';
import LoginForm from './components/LoginForm';
import SecurityBadges from './components/SecurityBadges';
import InstitutionalBranding from './components/InstitutionalBranding';
import HelpSection from './components/HelpSection';

const MultiRoleLogin = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [showLoginForm, setShowLoginForm] = useState(false);
  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    const rememberMe = localStorage.getItem('rememberMe') === 'true';
    
    if (userRole && rememberMe) {
      const dashboardRoutes = {
        student: '/student-dashboard',
        faculty: '/faculty-class-management',
        admin: '/admin-user-management'
      };
      
      navigate(dashboardRoutes?.[userRole] || '/student-dashboard');
    }
  }, [navigate]);

  const roles = [
    {
      id: 'student',
      icon: 'User',
      title: 'Student',
      description: 'Access your attendance records, view analytics, and scan QR codes for class attendance.',
      features: [
        'QR code scanning for attendance',
        'Personal attendance analytics',
        'Class schedule and history',
        'Attendance alerts and notifications'
      ]
    },
    {
      id: 'faculty',
      icon: 'Users',
      title: 'Faculty',
      description: 'Manage classes, generate QR codes, monitor student attendance, and access teaching analytics.',
      features: [
        'Class session management',
        'QR code generation',
        'Student engagement analytics',
        'Attendance reports and insights'
      ]
    },
    {
      id: 'admin',
      icon: 'Shield',
      title: 'Administrator',
      description: 'System administration, user management, institutional analytics, and system configuration.',
      features: [
        'User and role management',
        'System configuration',
        'Institutional analytics',
        'Audit logs and security'
      ]
    }
  ];

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    setShowLoginForm(true);
  };

  const handleLoginSuccess = (role) => {
    // Initialize device fingerprinting
    const deviceId = `device_${Date.now()}_${Math.random()?.toString(36)?.substr(2, 9)}`;
    localStorage.setItem('deviceId', deviceId);
    localStorage.setItem('loginTimestamp', new Date()?.toISOString());
    
    console.log(`Login successful for ${role} with device ID: ${deviceId}`);
  };

  const handleBackToRoles = () => {
    setShowLoginForm(false);
    setSelectedRole('');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Institutional Branding */}
          <InstitutionalBranding />

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Role Selection or Login Form */}
            <div className="space-y-6">
              {!showLoginForm ? (
                <>
                  {/* Role Selection Header */}
                  <div className="text-center lg:text-left">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Choose Your Role
                    </h2>
                    <p className="text-muted-foreground">
                      Select your role to access the appropriate dashboard and features
                    </p>
                  </div>

                  {/* Role Cards */}
                  <div className="grid gap-4">
                    {roles?.map((role) => (
                      <RoleCard
                        key={role?.id}
                        role={role?.id}
                        icon={role?.icon}
                        title={role?.title}
                        description={role?.description}
                        features={role?.features}
                        isSelected={selectedRole === role?.id}
                        onClick={() => handleRoleSelect(role?.id)}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {/* Back Button */}
                  <button
                    onClick={handleBackToRoles}
                    className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="text-sm">Back to role selection</span>
                  </button>

                  {/* Login Form */}
                  <LoginForm
                    selectedRole={selectedRole}
                    onLoginSuccess={handleLoginSuccess}
                  />
                </>
              )}
            </div>

            {/* Right Side - Additional Information */}
            <div className="space-y-8">
              {/* Security Badges */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4 text-center lg:text-left">
                  Security & Compliance
                </h3>
                <SecurityBadges />
              </div>

              {/* Features Highlight */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">
                  Why Choose AttendanceTracker?
                </h3>
                <div className="space-y-3">
                  {[
                    'Real-time QR code-based attendance tracking',
                    'Device fingerprinting prevents proxy attendance',
                    'Comprehensive analytics and reporting',
                    'Multi-role access with appropriate permissions',
                    'Mobile-responsive design for all devices',
                    'Secure data handling and privacy protection'
                  ]?.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-sm text-muted-foreground">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Help Section */}
              <HelpSection />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} AttendanceTracker. All rights reserved. | 
              <span className="ml-1">
                <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              </span>
              <span className="mx-2">•</span>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultiRoleLogin;