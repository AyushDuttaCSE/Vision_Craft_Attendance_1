import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import AnalyticsHeader from './components/AnalyticsHeader';
import MetricsOverview from './components/MetricsOverview';
import AttendanceTrendChart from './components/AttendanceTrendChart';
import DepartmentComparison from './components/DepartmentComparison';
import StudentRiskAssessment from './components/StudentRiskAssessment';
import DetailedAnalyticsTable from './components/DetailedAnalyticsTable';
import PredictiveAnalytics from './components/PredictiveAnalytics';

const AttendanceAnalytics = () => {
  const [filters, setFilters] = useState({
    academicYear: '2024-25',
    department: 'all',
    courseType: 'all',
    semester: 'all',
    dateFrom: '',
    dateTo: '',
    searchQuery: ''
  });

  const [metrics, setMetrics] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data loading
  useEffect(() => {
    const loadAnalyticsData = async () => {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockMetrics = {
        overallAttendance: '86%',
        attendanceChange: '+3.2%',
        attendanceTrend: 'up',
        activeStudents: '1,247',
        studentsChange: '+45',
        studentsTrend: 'up',
        totalSessions: '2,156',
        sessionsChange: '+128',
        sessionsTrend: 'up',
        atRiskStudents: '89',
        riskChange: '-12',
        riskTrend: 'down',
        avgEngagement: '88%',
        engagementChange: '+2.1%',
        engagementTrend: 'up',
        activeDepartments: '6',
        departmentsChange: '+0',
        departmentsTrend: 'neutral'
      };
      
      setMetrics(mockMetrics);
      setIsLoading(false);
    };

    loadAnalyticsData();
  }, [filters]);

  // ... Add mock data for components ... //
  const mockTrendData = [
    { month: 'Jan', attendance: 85 },
    { month: 'Feb', attendance: 87 },
    { month: 'Mar', attendance: 86 },
    { month: 'Apr', attendance: 88 },
    { month: 'May', attendance: 86 }
  ];

  const mockDepartmentData = [
    { department: 'Computer Science', attendance: 92, students: 250 },
    { department: 'Mathematics', attendance: 88, students: 180 },
    { department: 'Physics', attendance: 85, students: 140 },
    { department: 'Chemistry', attendance: 87, students: 160 }
  ];

  const mockStudentData = [
    { id: 1, name: 'John Doe', department: 'CS', attendance: 65, risk: 'high' },
    { id: 2, name: 'Jane Smith', department: 'Math', attendance: 72, risk: 'medium' },
    { id: 3, name: 'Bob Johnson', department: 'Physics', attendance: 68, risk: 'high' }
  ];

  const mockCourseData = [
    { id: 1, course: 'Data Structures', department: 'CS', attendance: 85, sessions: 45 },
    { id: 2, course: 'Calculus I', department: 'Math', attendance: 88, sessions: 42 },
    { id: 3, course: 'Physics I', department: 'Physics', attendance: 82, sessions: 40 }
  ];

  const mockPredictionData = {
    nextMonth: { attendance: 87, trend: 'up' },
    risks: ['Low attendance in evening classes', 'Weather impact on commuter students'],
    recommendations: ['Implement hybrid learning options', 'Improve campus facilities']
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleExport = (format, currentFilters) => {
    console.log(`Exporting data in ${format} format with filters:`, currentFilters);
    // In real app, this would trigger export functionality
  };

  const handleRefresh = () => {
    setIsLoading(true);
    // Simulate refresh
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  const handleStudentSelect = (student) => {
    console.log('Selected student:', student);
    // In real app, this would navigate to student detail page
  };

  const handleRowSelect = (course) => {
    console.log('Selected course:', course);
    // In real app, this would navigate to course detail page
  };

  const tabOptions = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'trends', label: 'Trends', icon: 'TrendingUp' },
    { id: 'departments', label: 'Departments', icon: 'Building' },
    { id: 'students', label: 'Student Risk', icon: 'Users' },
    { id: 'courses', label: 'Course Details', icon: 'BookOpen' },
    { id: 'predictions', label: 'Predictions', icon: 'Target' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Analytics Header with Filters */}
          <AnalyticsHeader
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onExport={handleExport}
            onRefresh={handleRefresh}
            isLoading={isLoading}
          />

          {/* Metrics Overview */}
          <MetricsOverview 
            metrics={metrics} 
            isLoading={isLoading} 
          />

          {/* Tab Navigation */}
          <div className="bg-card border border-border rounded-lg mb-6">
            <div className="border-b border-border">
              <nav className="flex space-x-8 px-6" aria-label="Analytics Tabs">
                {tabOptions?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-smooth ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span>{tab?.label}</span>
                    </div>
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <AttendanceTrendChart data={mockTrendData} isLoading={isLoading} />
                  <DepartmentComparison data={mockDepartmentData} isLoading={isLoading} />
                </div>
              )}

              {activeTab === 'trends' && (
                <AttendanceTrendChart data={mockTrendData} isLoading={isLoading} />
              )}

              {activeTab === 'departments' && (
                <DepartmentComparison data={mockDepartmentData} isLoading={isLoading} />
              )}

              {activeTab === 'students' && (
                <StudentRiskAssessment 
                  data={mockStudentData}
                  onStudentSelect={handleStudentSelect}
                  isLoading={isLoading} 
                />
              )}

              {activeTab === 'courses' && (
                <DetailedAnalyticsTable 
                  data={mockCourseData}
                  onRowSelect={handleRowSelect}
                  isLoading={isLoading} 
                />
              )}

              {activeTab === 'predictions' && (
                <PredictiveAnalytics data={mockPredictionData} isLoading={isLoading} />
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth text-left">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary text-sm">📊</span>
                  </div>
                  <span className="font-medium text-card-foreground">Generate Report</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Create comprehensive attendance reports
                </p>
              </button>

              <button className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth text-left">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
                    <span className="text-warning text-sm">⚠️</span>
                  </div>
                  <span className="font-medium text-card-foreground">Send Alerts</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Notify at-risk students and faculty
                </p>
              </button>

              <button className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth text-left">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                    <span className="text-success text-sm">📈</span>
                  </div>
                  <span className="font-medium text-card-foreground">Schedule Analysis</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Optimize class schedules for better attendance
                </p>
              </button>

              <button className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth text-left">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                    <span className="text-accent text-sm">🎯</span>
                  </div>
                  <span className="font-medium text-card-foreground">Set Targets</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Define attendance goals and thresholds
                </p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AttendanceAnalytics;