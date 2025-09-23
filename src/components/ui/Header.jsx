import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState('student'); // Default role
  const [notifications, setNotifications] = useState(3);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Mock user role detection - in real app, this would come from auth context
  useEffect(() => {
    const path = location?.pathname;
    if (path?.includes('admin')) {
      setUserRole('admin');
    } else if (path?.includes('faculty')) {
      setUserRole('faculty');
    } else {
      setUserRole('student');
    }
  }, [location?.pathname]);

  const getNavigationItems = () => {
    const baseItems = [
      { 
        name: 'Dashboard', 
        path: '/student-dashboard', 
        icon: 'LayoutDashboard',
        roles: ['student']
      },
      { 
        name: 'QR Scanner', 
        path: '/qr-code-scanner', 
        icon: 'QrCode',
        roles: ['student']
      },
      { 
        name: 'Class Management', 
        path: '/faculty-class-management', 
        icon: 'Users',
        roles: ['faculty', 'admin']
      },
      { 
        name: 'Analytics', 
        path: '/attendance-analytics', 
        icon: 'BarChart3',
        roles: [ 'faculty', 'admin']
      },
    ];

    const adminItems = [
      { 
        name: 'User Management', 
        path: '/admin-user-management', 
        icon: 'UserCog',
        roles: ['admin']
      },
    ];

    const allItems = [...baseItems, ...adminItems];
    return allItems?.filter(item => item?.roles?.includes(userRole));
  };

  const handleLogout = () => {
    navigate('/multi-role-login');
  };

  const toggleNotifications = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  const mockNotifications = [
    { id: 1, message: 'Low attendance alert for CS101', type: 'warning', time: '2 min ago' },
    { id: 2, message: 'New class session started', type: 'info', time: '5 min ago' },
    { id: 3, message: 'Attendance marked successfully', type: 'success', time: '10 min ago' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-card border-b border-border z-1000">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <Link to="/student-dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="GraduationCap" size={20} color="white" />
          </div>
          <span className="text-xl font-semibold text-foreground">AttendanceTracker</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {getNavigationItems()?.slice(0, 4)?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                location?.pathname === item?.path
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.name}</span>
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-2">
          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleNotifications}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </Button>

            {/* Notification Dropdown */}
            {isNotificationOpen && (
              <div className="absolute right-0 top-12 w-80 bg-popover border border-border rounded-lg shadow-modal z-1100">
                <div className="p-4 border-b border-border">
                  <h3 className="font-medium text-popover-foreground">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {mockNotifications?.map((notification) => (
                    <div key={notification?.id} className="p-4 border-b border-border last:border-b-0 hover:bg-muted">
                      <div className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification?.type === 'warning' ? 'bg-warning' :
                          notification?.type === 'success' ? 'bg-success' : 'bg-primary'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm text-popover-foreground">{notification?.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notification?.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-border">
                  <Button variant="ghost" size="sm" fullWidth>
                    View All Notifications
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-2">
            <div className="hidden lg:block text-right">
              <p className="text-sm font-medium text-foreground">XYZ Paul</p>
              <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
            </div>
            <Button variant="ghost" size="icon">
              <Icon name="User" size={20} />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={20} />
          </Button>

          {/* Logout */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            iconName="LogOut"
            iconPosition="left"
            className="hidden lg:flex"
          >
            Logout
          </Button>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <nav className="px-4 py-2 space-y-1">
            {getNavigationItems()?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  location?.pathname === item?.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.name}</span>
              </Link>
            ))}
            <div className="pt-2 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                iconName="LogOut"
                iconPosition="left"
                fullWidth
              >
                Logout
              </Button>
            </div>
          </nav>
        </div>
      )}
      {/* Overlay for notifications */}
      {isNotificationOpen && (
        <div 
          className="fixed inset-0 z-1000" 
          onClick={() => setIsNotificationOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;