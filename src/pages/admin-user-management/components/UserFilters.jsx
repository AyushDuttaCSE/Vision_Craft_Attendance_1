import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';


const UserFilters = ({ onFilterChange, totalUsers, filteredUsers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const roleOptions = [
    { value: 'all', label: 'All Roles' },
    { value: 'student', label: 'Students' },
    { value: 'faculty', label: 'Faculty' },
    { value: 'admin', label: 'Administrators' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'physics', label: 'Physics' },
    { value: 'chemistry', label: 'Chemistry' },
    { value: 'biology', label: 'Biology' },
    { value: 'english', label: 'English Literature' },
    { value: 'business', label: 'Business Administration' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const handleFilterChange = (type, value) => {
    const filters = {
      search: type === 'search' ? value : searchTerm,
      role: type === 'role' ? value : selectedRole,
      department: type === 'department' ? value : selectedDepartment,
      status: type === 'status' ? value : selectedStatus
    };

    if (type === 'search') setSearchTerm(value);
    if (type === 'role') setSelectedRole(value);
    if (type === 'department') setSelectedDepartment(value);
    if (type === 'status') setSelectedStatus(value);

    onFilterChange(filters);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedRole('all');
    setSelectedDepartment('all');
    setSelectedStatus('all');
    onFilterChange({
      search: '',
      role: 'all',
      department: 'all',
      status: 'all'
    });
  };

  const hasActiveFilters = searchTerm || selectedRole !== 'all' || selectedDepartment !== 'all' || selectedStatus !== 'all';

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Filter Users</h3>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">
            Showing {filteredUsers} of {totalUsers} users
          </span>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} iconName="X" iconPosition="left">
              Clear Filters
            </Button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search Input */}
        <div className="lg:col-span-2">
          <Input
            type="search"
            placeholder="Search by name, email, or ID..."
            value={searchTerm}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Role Filter */}
        <Select
          options={roleOptions}
          value={selectedRole}
          onChange={(value) => handleFilterChange('role', value)}
          placeholder="Filter by role"
        />

        {/* Department Filter */}
        <Select
          options={departmentOptions}
          value={selectedDepartment}
          onChange={(value) => handleFilterChange('department', value)}
          placeholder="Filter by department"
        />

        {/* Status Filter */}
        <Select
          options={statusOptions}
          value={selectedStatus}
          onChange={(value) => handleFilterChange('status', value)}
          placeholder="Filter by status"
        />

        {/* Quick Actions */}
        <div className="lg:col-span-3 flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export CSV
          </Button>
          <Button variant="outline" size="sm" iconName="Upload" iconPosition="left">
            Import Users
          </Button>
          <Button variant="default" size="sm" iconName="UserPlus" iconPosition="left">
            Add User
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserFilters;