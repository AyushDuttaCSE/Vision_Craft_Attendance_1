import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingSessions = ({ sessions }) => {
  const getTimeUntilSession = (sessionTime) => {
    const now = new Date();
    const sessionDate = new Date(sessionTime);
    const diffInMinutes = Math.floor((sessionDate - now) / (1000 * 60));
    
    if (diffInMinutes < 0) return 'Started';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ${diffInMinutes % 60}m`;
    return `${Math.floor(diffInMinutes / 1440)}d`;
  };

  const getSessionStatus = (sessionTime) => {
    const now = new Date();
    const sessionDate = new Date(sessionTime);
    const diffInMinutes = Math.floor((sessionDate - now) / (1000 * 60));
    
    if (diffInMinutes < 0) return { status: 'live', color: 'success' };
    if (diffInMinutes < 30) return { status: 'soon', color: 'warning' };
    return { status: 'upcoming', color: 'primary' };
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Upcoming Sessions</h3>
        <Button variant="ghost" size="sm" iconName="Calendar">
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {sessions?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Calendar" size={32} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-muted-foreground">No upcoming sessions</p>
          </div>
        ) : (
          sessions?.map((session, index) => {
            const { status, color } = getSessionStatus(session?.dateTime);
            
            return (
              <div key={index} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-smooth">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  color === 'success' ? 'bg-success/10 text-success' :
                  color === 'warning'? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'
                }`}>
                  <Icon name="BookOpen" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-card-foreground truncate">
                    {session?.courseName}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {session?.courseCode} • {session?.location}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Icon name="Clock" size={14} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {new Date(session.dateTime)?.toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                      })}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                    color === 'success' ? 'bg-success/10 text-success' :
                    color === 'warning'? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'
                  }`}>
                    {status === 'live' && <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft" />}
                    <span className="capitalize">{status}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {getTimeUntilSession(session?.dateTime)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default UpcomingSessions;