import React, { useState, useEffect, useRef } from 'react';
import Button from './Button';
import Icon from '../AppIcon';

const NotificationCenter = ({ isOpen, onClose, userRole = 'student' }) => {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Mock notifications based on user role
    const mockNotifications = {
      student: [
        {
          id: 1,
          type: 'warning',
          title: 'Low Attendance Alert',
          message: 'Your attendance in CS101 is below 75%. Attend next 3 classes to maintain eligibility.',
          time: '2 minutes ago',
          read: false,
          actionable: true,
          action: 'View Details'
        },
        {
          id: 2,
          type: 'success',
          title: 'Attendance Marked',
          message: 'Successfully marked attendance for Database Systems lecture.',
          time: '1 hour ago',
          read: true,
          actionable: false
        },
        {
          id: 3,
          type: 'info',
          title: 'Class Schedule Update',
          message: 'Tomorrow\'s Software Engineering class has been moved to Room 305.',
          time: '3 hours ago',
          read: false,
          actionable: true,
          action: 'Update Calendar'
        }
      ],
      faculty: [
        {
          id: 1,
          type: 'info',
          title: 'Session Started',
          message: 'CS101 lecture session is now active. 23 students have joined.',
          time: '5 minutes ago',
          read: false,
          actionable: true,
          action: 'View Session'
        },
        {
          id: 2,
          type: 'warning',
          title: 'Low Attendance',
          message: 'Only 15 out of 45 students attended yesterday\'s Database lecture.',
          time: '1 day ago',
          read: false,
          actionable: true,
          action: 'Send Reminder'
        }
      ],
      admin: [
        {
          id: 1,
          type: 'error',
          title: 'System Alert',
          message: 'QR code generation service experienced downtime for 5 minutes.',
          time: '30 minutes ago',
          read: false,
          actionable: true,
          action: 'View Logs'
        },
        {
          id: 2,
          type: 'info',
          title: 'Weekly Report',
          message: 'Overall attendance rate this week: 82%. 3% increase from last week.',
          time: '2 hours ago',
          read: true,
          actionable: true,
          action: 'View Report'
        }
      ]
    };

    setNotifications(mockNotifications?.[userRole] || []);
  }, [userRole]);

  const getFilteredNotifications = () => {
    if (filter === 'all') return notifications;
    if (filter === 'unread') return notifications?.filter(n => !n?.read);
    return notifications?.filter(n => n?.type === filter);
  };

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev?.map(notification => 
        notification?.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev?.map(notification => ({ ...notification, read: true }))
    );
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      case 'info': 
      default: return 'Info';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'info':
      default: return 'text-primary';
    }
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-12 w-96 bg-popover border border-border rounded-lg shadow-modal z-1100 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <h3 className="font-medium text-popover-foreground">Notifications</h3>
          {unreadCount > 0 && (
            <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        <div className="flex items-center space-x-1">
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              Mark all read
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={16} />
          </Button>
        </div>
      </div>
      {/* Filters */}
      <div className="flex items-center space-x-1 p-4 border-b border-border">
        {['all', 'unread', 'info', 'warning', 'success', 'error']?.map((filterType) => (
          <Button
            key={filterType}
            variant={filter === filterType ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setFilter(filterType)}
            className="capitalize"
          >
            {filterType}
          </Button>
        ))}
      </div>
      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {getFilteredNotifications()?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="Bell" size={32} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-muted-foreground">No notifications</p>
          </div>
        ) : (
          getFilteredNotifications()?.map((notification) => (
            <div
              key={notification?.id}
              className={`p-4 border-b border-border last:border-b-0 hover:bg-muted transition-smooth cursor-pointer ${
                !notification?.read ? 'bg-muted/50' : ''
              }`}
              onClick={() => markAsRead(notification?.id)}
            >
              <div className="flex items-start space-x-3">
                <div className={`mt-1 ${getNotificationColor(notification?.type)}`}>
                  <Icon name={getNotificationIcon(notification?.type)} size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-popover-foreground truncate">
                      {notification?.title}
                    </h4>
                    {!notification?.read && (
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 ml-2" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                    {notification?.message}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {notification?.time}
                    </span>
                    {notification?.actionable && (
                      <Button variant="ghost" size="sm" className="text-xs">
                        {notification?.action}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {/* Footer */}
      {notifications?.length > 0 && (
        <div className="p-4 border-t border-border">
          <Button variant="ghost" size="sm" fullWidth>
            View All Notifications
          </Button>
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;