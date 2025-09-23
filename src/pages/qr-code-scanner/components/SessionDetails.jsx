import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SessionDetails = ({ sessionData, attendanceStatus }) => {
  const [timeRemaining, setTimeRemaining] = useState('');
  const [sessionProgress, setSessionProgress] = useState(0);

  useEffect(() => {
    if (!sessionData) return;

    const updateTimer = () => {
      const now = new Date();
      const sessionEnd = new Date(sessionData.validUntil);
      const sessionStart = new Date(sessionData.timestamp);
      const totalDuration = sessionEnd - sessionStart;
      const elapsed = now - sessionStart;
      const remaining = sessionEnd - now;

      if (remaining <= 0) {
        setTimeRemaining('Session Expired');
        setSessionProgress(100);
        return;
      }

      const minutes = Math.floor(remaining / (1000 * 60));
      const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
      setTimeRemaining(`${minutes}:${seconds?.toString()?.padStart(2, '0')}`);
      setSessionProgress(Math.max(0, Math.min(100, (elapsed / totalDuration) * 100)));
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [sessionData]);

  if (!sessionData) {
    return (
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="text-center">
          <Icon name="Calendar" size={48} className="mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-medium text-card-foreground mb-2">No Active Session</h3>
          <p className="text-muted-foreground">
            No class session is currently active. Please check your schedule or contact your instructor.
          </p>
        </div>
      </div>
    );
  }

  const getAttendanceStatusColor = () => {
    switch (attendanceStatus) {
      case 'present': return 'text-success';
      case 'late': return 'text-warning';
      case 'absent': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getAttendanceStatusIcon = () => {
    switch (attendanceStatus) {
      case 'present': return 'CheckCircle';
      case 'late': return 'Clock';
      case 'absent': return 'XCircle';
      default: return 'Circle';
    }
  };

  const getAttendanceStatusText = () => {
    switch (attendanceStatus) {
      case 'present': return 'Present';
      case 'late': return 'Late';
      case 'absent': return 'Absent';
      default: return 'Not Marked';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <div className="flex items-center justify-between">
           
        </div>
      </div>
      {/* Session Information */}
      <div className="p-4 space-y-4">
        

        {/* Attendance Status */}
        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Icon 
                name={getAttendanceStatusIcon()} 
                size={24} 
                className={getAttendanceStatusColor()} 
              />
              <div>
                <p className="text-sm text-muted-foreground">Attendance Status</p>
                <p className={`font-medium ${getAttendanceStatusColor()}`}>
                  {getAttendanceStatusText()}
                </p>
              </div>
            </div>
            
            {attendanceStatus === 'present' && (
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Marked at</p>
                <p className="font-medium text-card-foreground">
                  {new Date()?.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 pt-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Icon name="History" size={16} className="mr-2" />
            View History
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Icon name="HelpCircle" size={16} className="mr-2" />
            Get Help
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SessionDetails;