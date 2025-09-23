import React, { useState, useEffect } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import api from '../../../utils/api'; // Import our API service
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

// A new, reusable component for showing loading or empty states
const DataStateDisplay = ({ isLoading, error, message }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Icon name="Loader" className="animate-spin text-primary" size={40} />
        <p className="mt-4 text-muted-foreground">Loading Analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-muted rounded-lg">
        <Icon name="BarChart3" size={48} className="mx-auto text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold text-card-foreground">Could Not Load Data</h3>
        <p className="mt-2 text-sm text-muted-foreground">{error}</p>
      </div>
    );
  }
  
  return null; // Don't render anything if there's data
};


const ClassAnalytics = ({ classId = 'CS101' }) => { // Using a default classId for demonstration
  const [analyticsData, setAnalyticsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // --- ADDED: Fetch analytics data from the backend ---
  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!classId) return;
      setIsLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/faculty/analytics/${classId}?period=${selectedPeriod}`);
        setAnalyticsData(data);
      } catch (err) {
        setError(err.response?.data?.message || "An error occurred while fetching analytics.");
        setAnalyticsData(null); // Clear old data on error
      } finally {
        setIsLoading(false);
      }
    };
    fetchAnalytics();
  }, [classId, selectedPeriod]); // Refetch when classId or period changes

  // Your existing helper functions (getRiskColor, getTrendIcon, etc.) remain unchanged
  const getRiskColor = (level) => { /* ... your code ... */ };
  const getRiskIcon = (level) => { /* ... your code ... */ };
  const getTrendIcon = (trend) => { /* ... your code ... */ };
  const getTrendColor = (trend) => { /* ... your code ... */ };

  // --- Conditional Rendering for Loading/Error states ---
  if (isLoading || error || !analyticsData) {
      return <DataStateDisplay isLoading={isLoading} error={error} />;
  }
  
  // --- From here, your UI is the same, but it uses `analyticsData` from the state ---
  return (
    <div className="space-y-6">
      {/* Analytics Header */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold text-card-foreground">Class Analytics</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Select
              options={[{ value: 'week', label: 'This Week' }, { value: 'month', label: 'This Month' }]}
              value={selectedPeriod}
              onChange={setSelectedPeriod}
              className="w-full sm:w-40"
            />
            <Button variant="outline" iconName="Download" iconPosition="left">
              Export Data
            </Button>
          </div>
        </div>

        {/* Key Metrics - Now using live data */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-muted rounded-lg p-4">
            <Icon name="Users" size={16} className="text-primary mb-2" />
            <span className="text-sm font-medium text-card-foreground">Total Students</span>
            <div className="text-2xl font-bold">{analyticsData.keyMetrics.totalStudents}</div>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <Icon name="Percent" size={16} className="text-success mb-2" />
            <span className="text-sm font-medium text-card-foreground">Avg Attendance</span>
            <div className="text-2xl font-bold">{analyticsData.keyMetrics.avgAttendance}%</div>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <Icon name="Target" size={16} className="text-warning mb-2" />
            <span className="text-sm font-medium text-card-foreground">Engagement</span>
            <div className="text-2xl font-bold">N/A</div> {/* Engagement is mocked in backend for now */}
          </div>
          <div className="bg-muted rounded-lg p-4">
            <Icon name="AlertTriangle" size={16} className="text-error mb-2" />
            <span className="text-sm font-medium text-card-foreground">At Risk</span>
            <div className="text-2xl font-bold">{analyticsData.keyMetrics.atRisk}</div>
          </div>
        </div>
      </div>
      
      {/* Charts Section - Now using live data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Distribution Pie Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Attendance Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analyticsData.attendanceDistribution} dataKey="value" innerRadius={60} outerRadius={100} paddingAngle={5}>
                  {analyticsData.attendanceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        {/* You can add another chart here like the LineChart for trends if the backend provides that data */}
      </div>

      {/* At-Risk Students - Now using live data */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">At-Risk Students</h3>
        {analyticsData.riskStudents.length > 0 ? (
          <div className="space-y-3">
            {analyticsData.riskStudents.map((student) => (
              <div key={student.studentId} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-medium">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-card-foreground">{student.name}</div>
                    <div className="text-sm text-muted-foreground">{student.rollNumber}</div>
                  </div>
                </div>
                <div className="font-medium text-card-foreground">{student.attendancePercentage}%</div>
              </div>
            ))}
          </div>
        ) : (
           <p className="text-sm text-muted-foreground text-center py-4">No students are currently at risk. Great job!</p>
        )}
      </div>
    </div>
  );
};

export default ClassAnalytics;