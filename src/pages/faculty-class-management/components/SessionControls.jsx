import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SessionControls = ({ onSessionStart, onSessionEnd, isSessionActive, sessionId }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Side: Status */}
        <div className="flex items-center gap-4">
          <div className={`w-3 h-3 rounded-full flex-shrink-0 ${isSessionActive ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`} />
          <div>
            <h2 className="text-lg font-semibold text-card-foreground">
              {isSessionActive ? 'Attendance Session is Live' : 'No Active Session'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isSessionActive ? `Session ID: ${sessionId.slice(0, 8)}...` : 'Start a session to generate a QR code for students.'}
            </p>
          </div>
        </div>

        {/* Right Side: Action Button */}
        <div className="flex items-center">
          {!isSessionActive ? (
            <Button onClick={onSessionStart} iconName="PlayCircle" size="lg">
              Start New Session
            </Button>
          ) : (
            <Button variant="destructive" onClick={onSessionEnd} iconName="StopCircle" size="lg">
              End Session
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SessionControls;