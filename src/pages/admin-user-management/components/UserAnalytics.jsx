import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const UserAnalytics = ({ users }) => {
  // Calculate analytics data
  const totalUsers = users?.length;
  const activeUsers = users?.filter(user => user?.status === 'active')?.length;
  const inactiveUsers = users?.filter(user => user?.status === 'inactive')?.length;
  const suspendedUsers = users?.filter(user => user?.status === 'suspended')?.length;

  const roleDistribution = [
    { name: 'Students', value: users?.filter(user => user?.role === 'student')?.length, color: '#64748B' },
    { name: 'Faculty', value: users?.filter(user => user?.role === 'faculty')?.length, color: '#F59E0B' },
    { name: 'Admins', value: users?.filter(user => user?.role === 'admin')?.length, color: '#1E3A8A' }
  ];

  const departmentData = [
    { department: 'Computer Science', users: users?.filter(user => user?.department === 'Computer Science')?.length },
    { department: 'Mathematics', users: users?.filter(user => user?.department === 'Mathematics')?.length },
    { department: 'Physics', users: users?.filter(user => user?.department === 'Physics')?.length },
    { department: 'Chemistry', users: users?.filter(user => user?.department === 'Chemistry')?.length },
    { department: 'Biology', users: users?.filter(user => user?.department === 'Biology')?.length }
  ]?.filter(item => item?.users > 0);

  const activityData = [
    { period: 'Today', active: Math.floor(activeUsers * 0.8) },
    { period: 'Yesterday', active: Math.floor(activeUsers * 0.7) },
    { period: '3 Days Ago', active: Math.floor(activeUsers * 0.6) },
    { period: '1 Week Ago', active: Math.floor(activeUsers * 0.5) },
    { period: '2 Weeks Ago', active: Math.floor(activeUsers * 0.4) },
    { period: '1 Month Ago', active: Math.floor(activeUsers * 0.3) }
  ];

  const StatCard = ({ title, value, icon, color, description }) => (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-card-foreground">{value}</p>
          {description && (
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon name={icon} size={24} color="white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon="Users"
          color="bg-primary"
          description="All registered users"
        />
        <StatCard
          title="Active Users"
          value={activeUsers}
          icon="UserCheck"
          color="bg-success"
          description={`${Math.round((activeUsers / totalUsers) * 100)}% of total`}
        />
        <StatCard
          title="Inactive Users"
          value={inactiveUsers}
          icon="UserX"
          color="bg-warning"
          description={`${Math.round((inactiveUsers / totalUsers) * 100)}% of total`}
        />
        <StatCard
          title="Suspended Users"
          value={suspendedUsers}
          icon="UserMinus"
          color="bg-error"
          description={`${Math.round((suspendedUsers / totalUsers) * 100)}% of total`}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Role Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">User Role Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roleDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {roleDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            {roleDistribution?.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item?.color }}></div>
                <span className="text-sm text-muted-foreground">{item?.name}: {item?.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Department Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Users by Department</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="department" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="users" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Activity Trends */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">User Activity Trends</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="period" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="active" 
                stroke="var(--color-primary)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* System Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="Activity" size={20} className="text-primary" />
            <h4 className="font-medium text-card-foreground">System Health</h4>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Server Status</span>
              <span className="text-sm font-medium text-success">Online</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Database</span>
              <span className="text-sm font-medium text-success">Connected</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">API Response</span>
              <span className="text-sm font-medium text-success">125ms</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="Shield" size={20} className="text-primary" />
            <h4 className="font-medium text-card-foreground">Security</h4>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Failed Logins</span>
              <span className="text-sm font-medium text-warning">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Active Sessions</span>
              <span className="text-sm font-medium text-success">{Math.floor(activeUsers * 0.6)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Suspicious Activity</span>
              <span className="text-sm font-medium text-success">None</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="TrendingUp" size={20} className="text-primary" />
            <h4 className="font-medium text-card-foreground">Growth</h4>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">New Users (Week)</span>
              <span className="text-sm font-medium text-success">+24</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Retention Rate</span>
              <span className="text-sm font-medium text-success">94%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Engagement</span>
              <span className="text-sm font-medium text-success">87%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAnalytics;