import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsOverview = ({ metrics, isLoading = false }) => {
  const metricCards = [
    {
      id: 'overall_attendance',
      title: 'Overall Attendance',
      value: metrics?.overallAttendance || '0%',
      change: metrics?.attendanceChange || '+0%',
      trend: metrics?.attendanceTrend || 'up',
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 'active_students',
      title: 'Active Students',
      value: metrics?.activeStudents || '0',
      change: metrics?.studentsChange || '+0',
      trend: metrics?.studentsTrend || 'up',
      icon: 'UserCheck',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 'total_sessions',
      title: 'Total Sessions',
      value: metrics?.totalSessions || '0',
      change: metrics?.sessionsChange || '+0',
      trend: metrics?.sessionsTrend || 'up',
      icon: 'Calendar',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      id: 'at_risk_students',
      title: 'At-Risk Students',
      value: metrics?.atRiskStudents || '0',
      change: metrics?.riskChange || '+0',
      trend: metrics?.riskTrend || 'down',
      icon: 'AlertTriangle',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      id: 'avg_engagement',
      title: 'Avg Engagement',
      value: metrics?.avgEngagement || '0%',
      change: metrics?.engagementChange || '+0%',
      trend: metrics?.engagementTrend || 'up',
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 'departments',
      title: 'Active Departments',
      value: metrics?.activeDepartments || '0',
      change: metrics?.departmentsChange || '+0',
      trend: metrics?.departmentsTrend || 'neutral',
      icon: 'Building',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {Array.from({ length: 6 })?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4 animate-pulse">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 bg-muted rounded-lg"></div>
              <div className="w-12 h-4 bg-muted rounded"></div>
            </div>
            <div className="w-16 h-6 bg-muted rounded mb-1"></div>
            <div className="w-20 h-3 bg-muted rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      {metricCards?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-card border border-border rounded-lg p-4 hover:shadow-soft transition-smooth"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-8 h-8 ${metric?.bgColor} rounded-lg flex items-center justify-center`}>
              <Icon name={metric?.icon} size={16} className={metric?.color} />
            </div>
            <div className={`flex items-center space-x-1 text-xs ${getTrendColor(metric?.trend)}`}>
              <Icon name={getTrendIcon(metric?.trend)} size={12} />
              <span>{metric?.change}</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="text-2xl font-semibold text-card-foreground">
              {metric?.value}
            </div>
            <div className="text-xs text-muted-foreground">
              {metric?.title}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsOverview;