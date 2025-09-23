import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseBreakdown = ({ courses }) => {
  const [expandedCourse, setExpandedCourse] = useState(null);

  const getAttendanceColor = (percentage) => {
    if (percentage >= 80) return 'text-success';
    if (percentage >= 60) return 'text-warning';
    return 'text-error';
  };

  const getProgressBarColor = (percentage) => {
    if (percentage >= 80) return 'bg-success';
    if (percentage >= 60) return 'bg-warning';
    return 'bg-error';
  };

  const getRiskLevel = (percentage) => {
    if (percentage >= 80) return { level: 'Low Risk', color: 'success' };
    if (percentage >= 60) return { level: 'Medium Risk', color: 'warning' };
    return { level: 'High Risk', color: 'error' };
  };

  const toggleExpanded = (courseId) => {
    setExpandedCourse(expandedCourse === courseId ? null : courseId);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Course-wise Breakdown</h3>
      <div className="space-y-4">
        {courses?.map((course) => {
          const isExpanded = expandedCourse === course?.id;
          const risk = getRiskLevel(course?.attendancePercentage);
          
          return (
            <div key={course?.id} className="border border-border rounded-lg overflow-hidden">
              {/* Course Header */}
              <div 
                className="p-4 cursor-pointer hover:bg-muted/50 transition-smooth"
                onClick={() => toggleExpanded(course?.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name="BookOpen" size={20} className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-card-foreground">{course?.name}</h4>
                        <p className="text-sm text-muted-foreground">{course?.code} • {course?.faculty}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className={`text-lg font-bold ${getAttendanceColor(course?.attendancePercentage)}`}>
                        {course?.attendancePercentage}%
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {course?.attended}/{course?.total} classes
                      </p>
                    </div>
                    
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      risk?.color === 'success' ? 'bg-success/10 text-success' :
                      risk?.color === 'warning'? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                    }`}>
                      {risk?.level}
                    </div>
                    
                    <Icon 
                      name={isExpanded ? "ChevronUp" : "ChevronDown"} 
                      size={20} 
                      className="text-muted-foreground" 
                    />
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor(course?.attendancePercentage)}`}
                      style={{ width: `${course?.attendancePercentage}%` }}
                    />
                  </div>
                </div>
              </div>
              {/* Expanded Details */}
              {isExpanded && (
                <div className="border-t border-border bg-muted/30 p-4 space-y-4">
                  {/* Statistics Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-success">{course?.present}</p>
                      <p className="text-xs text-muted-foreground">Present</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-error">{course?.absent}</p>
                      <p className="text-xs text-muted-foreground">Absent</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-warning">{course?.late}</p>
                      <p className="text-xs text-muted-foreground">Late</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{course?.total}</p>
                      <p className="text-xs text-muted-foreground">Total</p>
                    </div>
                  </div>
                  
                  {/* Recent Sessions */}
                  <div>
                    <h5 className="font-medium text-card-foreground mb-2">Recent Sessions</h5>
                    <div className="space-y-2">
                      {course?.recentSessions?.map((session, index) => (
                        <div key={index} className="flex items-center justify-between py-2 px-3 bg-card rounded-md">
                          <div className="flex items-center space-x-2">
                            <Icon 
                              name={session?.status === 'present' ? 'CheckCircle' : session?.status === 'late' ? 'Clock' : 'XCircle'} 
                              size={16} 
                              className={
                                session?.status === 'present' ? 'text-success' :
                                session?.status === 'late' ? 'text-warning' : 'text-error'
                              }
                            />
                            <span className="text-sm text-card-foreground">{session?.date}</span>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full capitalize ${
                            session?.status === 'present' ? 'bg-success/10 text-success' :
                            session?.status === 'late'? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                          }`}>
                            {session?.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex space-x-2 pt-2">
                    <Button variant="outline" size="sm" iconName="Calendar" iconPosition="left">
                      View Schedule
                    </Button>
                    <Button variant="ghost" size="sm" iconName="Download" iconPosition="left">
                      Export Data
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CourseBreakdown;