import React, { useState, useEffect } from 'react';
import Button from './Button';
import Icon from '../AppIcon';

const SessionStatusIndicator = ({ userRole = 'faculty', isVisible = true }) => {
  const [activeSessions, setActiveSessions] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [totalAttendees, setTotalAttendees] = useState(0);

  useEffect(() => {
    // Mock active sessions for faculty
    if (userRole === 'faculty') {
      const mockSessions = [
        {
          id: 'session_1',
          className: 'Computer Science 101',
          classCode: 'CS101',
          startTime: '09:00 AM',
          duration: '1h 30m',
          attendees: 23,
          totalStudents: 45,
          location: 'Room 204',
          status: 'active'
        },
        {
          id: 'session_2',
          className: 'Database Systems',
          classCode: 'CS301',
          startTime: '02:00 PM',
          duration: '2h',
          attendees: 18,
          totalStudents: 35,
          location: 'Lab 105',
          status: 'active'
        }
      ];
      
      setActiveSessions(mockSessions);
      setTotalAttendees(mockSessions?.reduce((sum, session) => sum + session?.attendees, 0));
    }
  }, [userRole]);

  const generateQRCode = (sessionId) => {
    // Mock QR code generation
    console.log(`Generating QR code for session: ${sessionId}`);
    // In real app, this would trigger QR code generation modal or API call
  };

  const endSession = (sessionId) => {
    setActiveSessions(prev => prev?.filter(session => session?.id !== sessionId));
  };

  const getAttendancePercentage = (attendees, total) => {
    return Math.round((attendees / total) * 100);
  };

  const getAttendanceColor = (percentage) => {
    if (percentage >= 80) return 'text-success';
    if (percentage >= 60) return 'text-warning';
    return 'text-error';
  };

  // Don't render if user is not faculty or no active sessions
  if (userRole !== 'faculty' || !isVisible || activeSessions?.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-1000">
      {/* Compact Indicator */}
      {!isExpanded && (
        <Button
          onClick={() => setIsExpanded(true)}
          className="bg-primary text-primary-foreground shadow-modal hover:shadow-lg transition-all duration-200"
          size="lg"
        >
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Icon name="Users" size={20} />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse-soft" />
            </div>
            <div className="text-left">
              <div className="text-sm font-medium">
                {activeSessions?.length} Active Session{activeSessions?.length > 1 ? 's' : ''}
              </div>
              <div className="text-xs opacity-90">
                {totalAttendees} students present
              </div>
            </div>
            <Icon name="ChevronUp" size={16} />
          </div>
        </Button>
      )}
      {/* Expanded View */}
      {isExpanded && (
        <div className="bg-card border border-border rounded-lg shadow-modal w-80 animate-slide-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={20} className="text-primary" />
              <h3 className="font-medium text-card-foreground">Active Sessions</h3>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(false)}
            >
              <Icon name="ChevronDown" size={16} />
            </Button>
          </div>

          {/* Sessions List */}
          <div className="max-h-96 overflow-y-auto">
            {activeSessions?.map((session) => {
              const attendancePercentage = getAttendancePercentage(session?.attendees, session?.totalStudents);
              
              return (
                <div key={session?.id} className="p-4 border-b border-border last:border-b-0">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-card-foreground text-sm">
                        {session?.className}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {session?.classCode} • {session?.location}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft" />
                      <span className="text-xs text-success font-medium">Live</span>
                    </div>
                  </div>
                  {/* Attendance Stats */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={14} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {session?.startTime} • {session?.duration}
                      </span>
                    </div>
                    <div className={`text-xs font-medium ${getAttendanceColor(attendancePercentage)}`}>
                      {session?.attendees}/{session?.totalStudents} ({attendancePercentage}%)
                    </div>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full bg-muted rounded-full h-2 mb-3">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        attendancePercentage >= 80 ? 'bg-success' :
                        attendancePercentage >= 60 ? 'bg-warning' : 'bg-error'
                      }`}
                      style={{ width: `${attendancePercentage}%` }}
                    />
                  </div>
                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => generateQRCode(session?.id)}
                      iconName="QrCode"
                      iconPosition="left"
                      className="flex-1"
                    >
                      QR Code
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => endSession(session?.id)}
                      iconName="Square"
                      iconPosition="left"
                    >
                      End
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-border bg-muted rounded-b-lg">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Total Present: {totalAttendees}</span>
              <Button variant="ghost" size="sm">
                View Details
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionStatusIndicator;