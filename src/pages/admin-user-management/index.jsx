import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import UserFilters from './components/UserFilters';
import UserTable from './components/UserTable';
import UserAnalytics from './components/UserAnalytics';
import UserModal from './components/UserModal';
import MobileUserCard from './components/MobileUserCard';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const AdminUserManagement = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedTab, setSelectedTab] = useState('users');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedUser, setSelectedUser] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);

  // Mock user data
  useEffect(() => {
    const mockUsers = [
      {
        id: '1',
        name: 'John Smith',
        email: 'john.smith@college.edu',
        userId: 'STU001',
        role: 'student',
        department: 'Computer Science',
        status: 'active',
        phone: '+1 (555) 123-4567',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
        lastActivity: new Date(Date.now() - 3600000)?.toISOString(),
        permissions: []
      },
      {
        id: '2',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@college.edu',
        userId: 'FAC001',
        role: 'faculty',
        department: 'Mathematics',
        status: 'active',
        phone: '+1 (555) 234-5678',
        avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
        lastActivity: new Date(Date.now() - 7200000)?.toISOString(),
        permissions: ['view_analytics', 'manage_classes']
      },
      {
        id: '3',
        name: 'Michael Brown',
        email: 'michael.brown@college.edu',
        userId: 'ADM001',
        role: 'admin',
        department: 'Administration',
        status: 'active',
        phone: '+1 (555) 345-6789',
        avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
        lastActivity: new Date(Date.now() - 1800000)?.toISOString(),
        permissions: ['view_analytics', 'manage_classes', 'export_data', 'system_config', 'user_management']
      },
      {
        id: '4',
        name: 'Emily Davis',
        email: 'emily.davis@college.edu',
        userId: 'STU002',
        role: 'student',
        department: 'Physics',
        status: 'active',
        phone: '+1 (555) 456-7890',
        avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
        lastActivity: new Date(Date.now() - 14400000)?.toISOString(),
        permissions: []
      },
      {
        id: '5',
        name: 'David Wilson',
        email: 'david.wilson@college.edu',
        userId: 'FAC002',
        role: 'faculty',
        department: 'Chemistry',
        status: 'inactive',
        phone: '+1 (555) 567-8901',
        avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
        lastActivity: new Date(Date.now() - 86400000)?.toISOString(),
        permissions: ['view_analytics', 'manage_classes']
      },
      {
        id: '6',
        name: 'Lisa Anderson',
        email: 'lisa.anderson@college.edu',
        userId: 'STU003',
        role: 'student',
        department: 'Biology',
        status: 'suspended',
        phone: '+1 (555) 678-9012',
        avatar: 'https://randomuser.me/api/portraits/women/6.jpg',
        lastActivity: new Date(Date.now() - 172800000)?.toISOString(),
        permissions: []
      },
      {
        id: '7',
        name: 'Robert Taylor',
        email: 'robert.taylor@college.edu',
        userId: 'FAC003',
        role: 'faculty',
        department: 'English Literature',
        status: 'active',
        phone: '+1 (555) 789-0123',
        avatar: 'https://randomuser.me/api/portraits/men/7.jpg',
        lastActivity: new Date(Date.now() - 10800000)?.toISOString(),
        permissions: ['view_analytics', 'manage_classes', 'export_data']
      },
      {
        id: '8',
        name: 'Jennifer Martinez',
        email: 'jennifer.martinez@college.edu',
        userId: 'STU004',
        role: 'student',
        department: 'Business Administration',
        status: 'active',
        phone: '+1 (555) 890-1234',
        avatar: 'https://randomuser.me/api/portraits/women/8.jpg',
        lastActivity: new Date(Date.now() - 5400000)?.toISOString(),
        permissions: []
      }
    ];

    setUsers(mockUsers);
    setFilteredUsers(mockUsers);
  }, []);

  // Check for mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleFilterChange = (filters) => {
    let filtered = users;

    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(user => 
        user?.name?.toLowerCase()?.includes(searchTerm) ||
        user?.email?.toLowerCase()?.includes(searchTerm) ||
        user?.userId?.toLowerCase()?.includes(searchTerm)
      );
    }

    if (filters?.role !== 'all') {
      filtered = filtered?.filter(user => user?.role === filters?.role);
    }

    if (filters?.department !== 'all') {
      filtered = filtered?.filter(user => user?.department === filters?.department);
    }

    if (filters?.status !== 'all') {
      filtered = filtered?.filter(user => user?.status === filters?.status);
    }

    setFilteredUsers(filtered);
  };

  const handleUserAction = (action, user) => {
    switch (action) {
      case 'view':
        setSelectedUser(user);
        setModalMode('view');
        setIsModalOpen(true);
        break;
      case 'edit':
        setSelectedUser(user);
        setModalMode('edit');
        setIsModalOpen(true);
        break;
      case 'delete':
        if (window.confirm(`Are you sure you want to delete ${user?.name}?`)) {
          setUsers(prev => prev?.filter(u => u?.id !== user?.id));
          setFilteredUsers(prev => prev?.filter(u => u?.id !== user?.id));
        }
        break;
      case 'resetPassword':
        alert(`Password reset email sent to ${user?.email}`);
        break;
      default:
        break;
    }
  };

  const handleBulkAction = (action, userIds) => {
    switch (action) {
      case 'activate':
        setUsers(prev => prev?.map(user => 
          userIds?.includes(user?.id) ? { ...user, status: 'active' } : user
        ));
        setFilteredUsers(prev => prev?.map(user => 
          userIds?.includes(user?.id) ? { ...user, status: 'active' } : user
        ));
        break;
      case 'deactivate':
        setUsers(prev => prev?.map(user => 
          userIds?.includes(user?.id) ? { ...user, status: 'inactive' } : user
        ));
        setFilteredUsers(prev => prev?.map(user => 
          userIds?.includes(user?.id) ? { ...user, status: 'inactive' } : user
        ));
        break;
      case 'delete':
        if (window.confirm(`Are you sure you want to delete ${userIds?.length} user(s)?`)) {
          setUsers(prev => prev?.filter(user => !userIds?.includes(user?.id)));
          setFilteredUsers(prev => prev?.filter(user => !userIds?.includes(user?.id)));
        }
        break;
      default:
        break;
    }
    setSelectedUsers([]);
  };

  const handleSaveUser = (userData) => {
    if (modalMode === 'create') {
      setUsers(prev => [...prev, userData]);
      setFilteredUsers(prev => [...prev, userData]);
    } else if (modalMode === 'edit') {
      setUsers(prev => prev?.map(user => 
        user?.id === userData?.id ? userData : user
      ));
      setFilteredUsers(prev => prev?.map(user => 
        user?.id === userData?.id ? userData : user
      ));
    }
  };

  const handleCreateUser = () => {
    setSelectedUser(null);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const handleMobileUserSelect = (userId, checked) => {
    if (checked) {
      setSelectedUsers(prev => [...prev, userId]);
    } else {
      setSelectedUsers(prev => prev?.filter(id => id !== userId));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">User Management</h1>
                <p className="text-muted-foreground mt-2">
                  Manage users, roles, and permissions across the institution
                </p>
              </div>
              <Button
                onClick={handleCreateUser}
                iconName="UserPlus"
                iconPosition="left"
                className="hidden md:flex"
              >
                Add User
              </Button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mb-6">
            <div className="border-b border-border">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setSelectedTab('users')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    selectedTab === 'users' ?'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} />
                    <span>Users</span>
                  </div>
                </button>
                <button
                  onClick={() => setSelectedTab('analytics')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    selectedTab === 'analytics' ?'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon name="BarChart3" size={16} />
                    <span>Analytics</span>
                  </div>
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          {selectedTab === 'users' && (
            <div className="space-y-6">
              <UserFilters
                onFilterChange={handleFilterChange}
                totalUsers={users?.length}
                filteredUsers={filteredUsers?.length}
              />

              {/* Mobile Add User Button */}
              <div className="md:hidden">
                <Button
                  onClick={handleCreateUser}
                  iconName="UserPlus"
                  iconPosition="left"
                  fullWidth
                >
                  Add User
                </Button>
              </div>

              {/* Desktop Table View */}
              {!isMobile && (
                <UserTable
                  users={filteredUsers}
                  onUserAction={handleUserAction}
                  onBulkAction={handleBulkAction}
                />
              )}

              {/* Mobile Card View */}
              {isMobile && (
                <div className="space-y-4">
                  {/* Bulk Actions for Mobile */}
                  {selectedUsers?.length > 0 && (
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-muted-foreground">
                          {selectedUsers?.length} user{selectedUsers?.length > 1 ? 's' : ''} selected
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedUsers([])}
                          iconName="X"
                        >
                          Clear
                        </Button>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleBulkAction('activate', selectedUsers)}
                        >
                          Activate
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleBulkAction('deactivate', selectedUsers)}
                        >
                          Deactivate
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleBulkAction('delete', selectedUsers)}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* User Cards */}
                  {filteredUsers?.map((user) => (
                    <MobileUserCard
                      key={user?.id}
                      user={user}
                      isSelected={selectedUsers?.includes(user?.id)}
                      onSelect={handleMobileUserSelect}
                      onUserAction={handleUserAction}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {selectedTab === 'analytics' && (
            <UserAnalytics users={users} />
          )}
        </div>
      </div>
      {/* User Modal */}
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={selectedUser}
        mode={modalMode}
        onSave={handleSaveUser}
      />
    </div>
  );
};

export default AdminUserManagement;