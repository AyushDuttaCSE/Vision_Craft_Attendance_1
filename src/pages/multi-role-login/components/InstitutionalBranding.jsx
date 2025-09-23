import React from 'react';
import Icon from '../../../components/AppIcon';

const InstitutionalBranding = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex items-center justify-center mb-4">
        <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg">
          <Icon name="GraduationCap" size={32} color="white" />
        </div>
      </div>

      {/* Brand Name */}
      <h1 className="text-3xl font-bold text-foreground mb-2">
        AttendanceTracker
      </h1>
      
      {/* Tagline */}
      <p className="text-lg text-muted-foreground mb-4">
        Smart Attendance Monitoring System
      </p>

      {/* Institution Info */}
      <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
        <div className="flex items-center space-x-1">
          <Icon name="MapPin" size={14} />
          <span>Educational Institution</span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
        <div className="flex items-center space-x-1">
          <Icon name="Calendar" size={14} />
          <span>Academic Year 2024-25</span>
        </div>
      </div>

    </div>
  );
};

export default InstitutionalBranding;