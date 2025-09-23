import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const UserModal = ({ isOpen, onClose, user, mode, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    userId: '',
    role: 'student',
    department: '',
    status: 'active',
    phone: '',
    avatar: '',
    permissions: []
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user && mode !== 'create') {
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        userId: user?.userId || '',
        role: user?.role || 'student',
        department: user?.department || '',
        status: user?.status || 'active',
        phone: user?.phone || '',
        avatar: user?.avatar || '',
        permissions: user?.permissions || []
      });
    } else {
      setFormData({
        name: '',
        email: '',
        userId: '',
        role: 'student',
        department: '',
        status: 'active',
        phone: '',
        avatar: '',
        permissions: []
      });
    }
    setErrors({});
  }, [user, mode, isOpen]);

  const roleOptions = [
    { value: 'student', label: 'Student' },
    { value: 'faculty', label: 'Faculty' },
    { value: 'admin', label: 'Administrator' }
  ];

  const departmentOptions = [
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'physics', label: 'Physics' },
    { value: 'chemistry', label: 'Chemistry' },
    { value: 'biology', label: 'Biology' },
    { value: 'english', label: 'English Literature' },
    { value: 'business', label: 'Business Administration' }
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const permissionOptions = [
    { id: 'view_analytics', label: 'View Analytics', description: 'Access to attendance analytics and reports' },
    { id: 'manage_classes', label: 'Manage Classes', description: 'Create and manage class sessions' },
    { id: 'export_data', label: 'Export Data', description: 'Export attendance and user data' },
    { id: 'system_config', label: 'System Configuration', description: 'Access to system settings' },
    { id: 'user_management', label: 'User Management', description: 'Manage other users and permissions' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData?.userId?.trim()) {
      newErrors.userId = 'User ID is required';
    }

    if (!formData?.department) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

const handleSubmit = async (e) => {
  e?.preventDefault();

  if (!validateForm()) {
    return;
  }

  setIsLoading(true);

  try {
    // Generate password: first 3 letters of name + first 5 letters of department
    const namePart = formData.name.trim().substring(0, 3).toLowerCase();
    const deptPart = formData.department.trim().substring(0, 5).toLowerCase();
    const generatedPassword = namePart + deptPart;

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    onSave({
      ...formData,
      id: user?.id || Date.now()?.toString(),
      lastActivity: new Date()?.toISOString(),
      avatar: formData?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData?.name}`,
      password: generatedPassword  // add password here
    });

    onClose();

    if (mode === 'create') {
      alert(`User  created! Generated password: ${generatedPassword}`);
    }
  } catch (error) {
    console.error('Error saving user:', error);
  } finally {
    setIsLoading(false);
  }
};

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handlePermissionChange = (permissionId, checked) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked 
        ? [...prev?.permissions, permissionId]
        : prev?.permissions?.filter(p => p !== permissionId)
    }));
  };

  const getModalTitle = () => {
    switch (mode) {
      case 'create': return 'Add New User';
      case 'edit': return 'Edit User';
      case 'view': return 'User Details';
      default: return 'User';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1200 p-4">
      <div className="bg-card rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-card-foreground">{getModalTitle()}</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Avatar Section */}
            <div className="flex items-center space-x-4">
              <Image
                src={formData?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData?.name}`}
                alt={formData?.name || 'User Avatar'}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <Input
                  label="Avatar URL"
                  type="url"
                  value={formData?.avatar}
                  onChange={(e) => handleInputChange('avatar', e?.target?.value)}
                  placeholder="https://example.com/avatar.jpg"
                  disabled={mode === 'view'}
                />
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                type="text"
                value={formData?.name}
                onChange={(e) => handleInputChange('name', e?.target?.value)}
                error={errors?.name}
                required
                disabled={mode === 'view'}
              />

              <Input
                label="Email Address"
                type="email"
                value={formData?.email}
                onChange={(e) => handleInputChange('email', e?.target?.value)}
                error={errors?.email}
                required
                disabled={mode === 'view'}
              />

              <Input
                label="User ID"
                type="text"
                value={formData?.userId}
                onChange={(e) => handleInputChange('userId', e?.target?.value)}
                error={errors?.userId}
                required
                disabled={mode === 'view'}
              />

              <Input
                label="Phone Number"
                type="tel"
                value={formData?.phone}
                onChange={(e) => handleInputChange('phone', e?.target?.value)}
                placeholder="+1 (555) 123-4567"
                disabled={mode === 'view'}
              />
            </div>

            {/* Role and Department */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select
                label="Role"
                options={roleOptions}
                value={formData?.role}
                onChange={(value) => handleInputChange('role', value)}
                required
                disabled={mode === 'view'}
              />

              <Select
                label="Department"
                options={departmentOptions}
                value={formData?.department}
                onChange={(value) => handleInputChange('department', value)}
                error={errors?.department}
                required
                disabled={mode === 'view'}
              />

              <Select
                label="Status"
                options={statusOptions}
                value={formData?.status}
                onChange={(value) => handleInputChange('status', value)}
                disabled={mode === 'view'}
              />
            </div>

            {/* Permissions */}
            {(formData?.role === 'faculty' || formData?.role === 'admin') && (
              <div>
                <h3 className="text-lg font-medium text-card-foreground mb-4">Permissions</h3>
                <div className="space-y-3">
                  {permissionOptions?.map((permission) => (
                    <div key={permission?.id} className="flex items-start space-x-3">
                      <Checkbox
                        checked={formData?.permissions?.includes(permission?.id)}
                        onChange={(e) => handlePermissionChange(permission?.id, e?.target?.checked)}
                        disabled={mode === 'view'}
                      />
                      <div className="flex-1">
                        <label className="text-sm font-medium text-card-foreground">
                          {permission?.label}
                        </label>
                        <p className="text-xs text-muted-foreground">{permission?.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Password Reset Section (Edit mode only) */}
            {mode === 'edit' && (
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-card-foreground">Password Reset</h4>
                    <p className="text-sm text-muted-foreground">Send password reset email to user</p>
                  </div>
                  <Button variant="outline" size="sm" iconName="Mail" iconPosition="left">
                    Send Reset Email
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        {mode !== 'view' && (
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
            <Button variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              onClick={handleSubmit}
              loading={isLoading}
              iconName={mode === 'create' ? 'UserPlus' : 'Save'}
              iconPosition="left"
            >
              {mode === 'create' ? 'Create User' : 'Save Changes'}
            </Button>
          </div>
        )}

        {mode === 'view' && (
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button 
              variant="default"
              onClick={() => {/* Switch to edit mode */}}
              iconName="Edit"
              iconPosition="left"
            >
              Edit User
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserModal;
