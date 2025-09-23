import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const AttendanceTrendChart = ({ data, isLoading = false }) => {
  const [chartType, setChartType] = useState('line');
  const [timeRange, setTimeRange] = useState('7days');

  const chartTypeOptions = [
    { value: 'line', label: 'Line Chart' },
    { value: 'bar', label: 'Bar Chart' }
  ];

  const timeRangeOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '3months', label: 'Last 3 Months' },
    { value: '6months', label: 'Last 6 Months' },
    { value: '1year', label: 'Last Year' }
  ];

  const mockData = [
    { date: '2024-09-04', overall: 85, cs: 88, ee: 82, me: 87, ce: 83, it: 86 },
    { date: '2024-09-05', overall: 87, cs: 90, ee: 84, me: 89, ce: 85, it: 88 },
    { date: '2024-09-06', overall: 83, cs: 86, ee: 80, me: 85, ce: 81, it: 84 },
    { date: '2024-09-07', overall: 89, cs: 92, ee: 86, me: 91, ce: 87, it: 90 },
    { date: '2024-09-08', overall: 86, cs: 89, ee: 83, me: 88, ce: 84, it: 87 },
    { date: '2024-09-09', overall: 88, cs: 91, ee: 85, me: 90, ce: 86, it: 89 },
    { date: '2024-09-10', overall: 84, cs: 87, ee: 81, me: 86, ce: 82, it: 85 }
  ];

  const chartData = data || mockData;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-modal">
          <p className="font-medium text-popover-foreground mb-2">
            {formatDate(label)}
          </p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-popover-foreground">{entry?.value}%</span>
            </div>
          ))}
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
            Attendance Trends
          </h3>
          <p className="text-sm text-muted-foreground">
            Department-wise attendance patterns over time
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Select
            options={chartTypeOptions}
            value={chartType}
            onChange={setChartType}
            className="min-w-32"
          />
          
          <Select
            options={timeRangeOptions}
            value={timeRange}
            onChange={setTimeRange}
            className="min-w-36"
          />
          
          <Button variant="outline" size="icon">
            <Icon name="Download" size={16} />
          </Button>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-80" aria-label="Attendance Trends Chart">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatDate}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                domain={[0, 100]}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="overall" 
                stroke="var(--color-primary)" 
                strokeWidth={3}
                name="Overall"
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="cs" 
                stroke="var(--color-success)" 
                strokeWidth={2}
                name="Computer Science"
                dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="ee" 
                stroke="var(--color-accent)" 
                strokeWidth={2}
                name="Electrical Eng."
                dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="me" 
                stroke="var(--color-warning)" 
                strokeWidth={2}
                name="Mechanical Eng."
                dot={{ fill: 'var(--color-warning)', strokeWidth: 2, r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="ce" 
                stroke="var(--color-secondary)" 
                strokeWidth={2}
                name="Civil Eng."
                dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="it" 
                stroke="var(--color-error)" 
                strokeWidth={2}
                name="Information Tech."
                dot={{ fill: 'var(--color-error)', strokeWidth: 2, r: 3 }}
              />
            </LineChart>
          ) : (
            <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatDate}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                domain={[0, 100]}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="overall" fill="var(--color-primary)" name="Overall" />
              <Bar dataKey="cs" fill="var(--color-success)" name="Computer Science" />
              <Bar dataKey="ee" fill="var(--color-accent)" name="Electrical Eng." />
              <Bar dataKey="me" fill="var(--color-warning)" name="Mechanical Eng." />
              <Bar dataKey="ce" fill="var(--color-secondary)" name="Civil Eng." />
              <Bar dataKey="it" fill="var(--color-error)" name="Information Tech." />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Chart Legend */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-muted-foreground">Overall Average</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-muted-foreground">Computer Science</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span className="text-muted-foreground">Electrical Engineering</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-muted-foreground">Mechanical Engineering</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <span className="text-muted-foreground">Civil Engineering</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span className="text-muted-foreground">Information Technology</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceTrendChart;