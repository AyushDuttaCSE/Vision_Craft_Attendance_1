import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const DepartmentComparison = ({ data, isLoading = false }) => {
  const [viewType, setViewType] = useState('bar');
  const [metric, setMetric] = useState('attendance');

  const viewTypeOptions = [
    { value: 'bar', label: 'Bar Chart' },
    { value: 'pie', label: 'Pie Chart' }
  ];

  const metricOptions = [
    { value: 'attendance', label: 'Attendance Rate' },
    { value: 'engagement', label: 'Engagement Score' },
    { value: 'students', label: 'Active Students' },
    { value: 'sessions', label: 'Total Sessions' }
  ];

  const mockData = [
    {
      department: 'Computer Science',
      shortName: 'CS',
      attendance: 89,
      engagement: 92,
      students: 245,
      sessions: 156,
      color: '#10B981'
    },
    {
      department: 'Electrical Engineering',
      shortName: 'EE',
      attendance: 84,
      engagement: 87,
      students: 198,
      sessions: 142,
      color: '#F59E0B'
    },
    {
      department: 'Mechanical Engineering',
      shortName: 'ME',
      attendance: 87,
      engagement: 89,
      students: 223,
      sessions: 148,
      color: '#EF4444'
    },
    {
      department: 'Civil Engineering',
      shortName: 'CE',
      attendance: 82,
      engagement: 85,
      students: 189,
      sessions: 134,
      color: '#8B5CF6'
    },
    {
      department: 'Information Technology',
      shortName: 'IT',
      attendance: 86,
      engagement: 90,
      students: 201,
      sessions: 139,
      color: '#06B6D4'
    },
    {
      department: 'Electronics & Comm.',
      shortName: 'EC',
      attendance: 83,
      engagement: 86,
      students: 176,
      sessions: 128,
      color: '#F97316'
    }
  ];

  const chartData = data || mockData;

  const getMetricLabel = (metric) => {
    switch (metric) {
      case 'attendance': return 'Attendance Rate (%)';
      case 'engagement': return 'Engagement Score (%)';
      case 'students': return 'Active Students';
      case 'sessions': return 'Total Sessions';
      default: return 'Value';
    }
  };

  const getMetricSuffix = (metric) => {
    switch (metric) {
      case 'attendance': case'engagement':
        return '%';
      default:
        return '';
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-modal">
          <p className="font-medium text-popover-foreground mb-2">{data?.department}</p>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Attendance:</span>
              <span className="font-medium">{data?.attendance}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Engagement:</span>
              <span className="font-medium">{data?.engagement}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Students:</span>
              <span className="font-medium">{data?.students}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sessions:</span>
              <span className="font-medium">{data?.sessions}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-modal">
          <p className="font-medium text-popover-foreground mb-1">{data?.department}</p>
          <p className="text-sm text-muted-foreground">
            {getMetricLabel(metric)}: {data?.[metric]}{getMetricSuffix(metric)}
          </p>
        </div>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="w-48 h-6 bg-muted rounded animate-pulse"></div>
          <div className="flex space-x-2">
            <div className="w-24 h-8 bg-muted rounded animate-pulse"></div>
            <div className="w-32 h-8 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
        <div className="w-full h-80 bg-muted rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground mb-1">
            Department Comparison
          </h3>
          <p className="text-sm text-muted-foreground">
            Performance metrics across all departments
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Select
            options={viewTypeOptions}
            value={viewType}
            onChange={setViewType}
            className="min-w-32"
          />
          
          <Select
            options={metricOptions}
            value={metric}
            onChange={setMetric}
            className="min-w-36"
          />
          
          <Button variant="outline" size="icon">
            <Icon name="Download" size={16} />
          </Button>
        </div>
      </div>
      {/* Chart */}
      <div className="w-full h-80" aria-label="Department Comparison Chart">
        <ResponsiveContainer width="100%" height="100%">
          {viewType === 'bar' ? (
            <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="shortName" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                label={{ 
                  value: getMetricLabel(metric), 
                  angle: -90, 
                  position: 'insideLeft',
                  style: { textAnchor: 'middle' }
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey={metric} 
                fill="var(--color-primary)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          ) : (
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ shortName, [metric]: value }) => `${shortName}: ${value}${getMetricSuffix(metric)}`}
                outerRadius={120}
                fill="#8884d8"
                dataKey={metric}
              >
                {chartData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
      {/* Department Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {chartData?.map((dept) => (
            <div key={dept?.shortName} className="text-center">
              <div className="flex items-center justify-center mb-2">
                <div 
                  className="w-4 h-4 rounded-full mr-2"
                  style={{ backgroundColor: dept?.color }}
                />
                <span className="text-sm font-medium text-card-foreground">
                  {dept?.shortName}
                </span>
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <div>{dept?.attendance}% attendance</div>
                <div>{dept?.students} students</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Performance Insights */}
      <div className="mt-4 p-4 bg-muted rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={16} className="text-accent mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-card-foreground mb-1">Performance Insights</p>
            <p className="text-muted-foreground">
              Computer Science leads with 89% attendance rate. Civil Engineering shows room for improvement at 82%. 
              Consider targeted interventions for departments below 85% threshold.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentComparison;