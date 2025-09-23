import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import AttendanceSummaryCard from './components/AttendanceSummaryCard';
import AttendanceHistoryTable from './components/AttendanceHistoryTable';
import AttendanceChart from './components/AttendanceChart';
import QuickActions from './components/QuickActions';
import UpcomingSessions from './components/UpcomingSessions';
import CourseBreakdown from './components/CourseBreakdown';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock student data
    const mockStudentData = {
      profile: {
        name: "XYZ Paul",
        studentId: "STU2024001",
        email: "@university.edu",
        program: "Computer Science",
        semester: "6th Semester",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      },
      summary: {
        overallAttendance: 78,
        totalClasses: 156,
        attendedClasses: 122,
        upcomingToday: 2,
        trend: -3
      },
      attendanceHistory: [
        {
          courseName: "Data Structures & Algorithms",
          courseCode: "CS201",
          date: "2025-01-08",
          time: "09:00 AM",
          status: "Present",
          faculty: "Dr. Sarah Johnson",
          location: "Room 204"
        },
        {
          courseName: "Database Management Systems",
          courseCode: "CS301",
          date: "2025-01-08",
          time: "11:00 AM",
          status: "Present",
          faculty: "Prof. Michael Chen",
          location: "Lab 105"
        },
        {
          courseName: "Software Engineering",
          courseCode: "CS302",
          date: "2025-01-07",
          time: "02:00 PM",
          status: "Absent",
          faculty: "Dr. Emily Davis",
          location: "Room 301"
        },
        {
          courseName: "Computer Networks",
          courseCode: "CS303",
          date: "2025-01-07",
          time: "03:30 PM",
          status: "Late",
          faculty: "Prof. Robert Wilson",
          location: "Room 205"
        },
        {
          courseName: "Operating Systems",
          courseCode: "CS304",
          date: "2025-01-06",
          time: "10:00 AM",
          status: "Present",
          faculty: "Dr. Lisa Anderson",
          location: "Room 102"
        }
      ],
      chartData: [
        { week: "Week 1", attendance: 85 },
        { week: "Week 2", attendance: 82 },
        { week: "Week 3", attendance: 78 },
        { week: "Week 4", attendance: 75 },
        { week: "Week 5", attendance: 80 },
        { week: "Week 6", attendance: 78 }
      ],
      monthlyData: [
        { month: "Sep", attendance: 82 },
        { month: "Oct", attendance: 79 },
        { month: "Nov", attendance: 75 },
        { month: "Dec", attendance: 78 },
        { month: "Jan", attendance: 78 }
      ],
      courses: [
        {
          id: 1,
          name: "Data Structures & Algorithms",
          code: "CS201",
          faculty: "Dr. Sarah Johnson",
          attendancePercentage: 85,
          attended: 17,
          total: 20,
          present: 17,
          absent: 2,
          late: 1,
          recentSessions: [
            { date: "Jan 08", status: "present" },
            { date: "Jan 06", status: "present" },
            { date: "Jan 04", status: "late" },
            { date: "Jan 02", status: "present" }
          ]
        },
        {
          id: 2,
          name: "Database Management Systems",
          code: "CS301",
          faculty: "Prof. Michael Chen",
          attendancePercentage: 72,
          attended: 18,
          total: 25,
          present: 18,
          absent: 5,
          late: 2,
          recentSessions: [
            { date: "Jan 08", status: "present" },
            { date: "Jan 05", status: "absent" },
            { date: "Jan 03", status: "present" },
            { date: "Dec 30", status: "late" }
          ]
        },
        {
          id: 3,
          name: "Software Engineering",
          code: "CS302",
          faculty: "Dr. Emily Davis",
          attendancePercentage: 68,
          attended: 15,
          total: 22,
          present: 15,
          absent: 6,
          late: 1,
          recentSessions: [
            { date: "Jan 07", status: "absent" },
            { date: "Jan 04", status: "present" },
            { date: "Jan 01", status: "present" },
            { date: "Dec 29", status: "absent" }
          ]
        }
      ]
    };

    // Simulate loading
    setTimeout(() => {
      setStudentData(mockStudentData);
      setLoading(false);
    }, 1000);
  }, []);

  const handleExportReport = () => {
    // Mock export functionality
    const csvContent = `Course,Date,Time,Status,Faculty,Location\n${
      studentData?.attendanceHistory?.map(record => 
        `${record?.courseName},${record?.date},${record?.time},${record?.status},${record?.faculty},${record?.location}`
      )?.join('\n')
    }`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'attendance_report.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="flex items-center space-x-2">
            <div className="animate-spin">
              <Icon name="Loader2" size={24} />
            </div>
            <span className="text-muted-foreground">Loading dashboard...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                  Welcome back, {studentData?.profile?.name}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {studentData?.profile?.program} • {studentData?.profile?.semester}
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => navigate('/attendance-analytics')}
                  iconName="TrendingUp"
                  iconPosition="left"
                >
                  View Analytics
                </Button>
                <Button
                  onClick={() => navigate('/qr-code-scanner')}
                  iconName="QrCode"
                  iconPosition="left"
                >
                  Scan QR Code
                </Button>
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <AttendanceSummaryCard
              title="Overall Attendance"
              value={`${studentData?.summary?.overallAttendance}%`}
              subtitle={`${studentData?.summary?.attendedClasses}/${studentData?.summary?.totalClasses} classes`}
              icon="TrendingUp"
              color={studentData?.summary?.overallAttendance >= 80 ? 'success' : 
                     studentData?.summary?.overallAttendance >= 60 ? 'warning' : 'error'}
              trend={studentData?.summary?.trend}
            />
            
            <AttendanceSummaryCard
              title="Classes Attended"
              value={studentData?.summary?.attendedClasses}
              subtitle="This semester"
              icon="BookOpen"
              color="primary"
            />
            
            <AttendanceSummaryCard
              title="Total Classes"
              value={studentData?.summary?.totalClasses}
              subtitle="This semester"
              icon="Calendar"
              color="secondary"
            />
            
            <AttendanceSummaryCard
              title="Today's Sessions"
              value={studentData?.summary?.upcomingToday}
              subtitle="Upcoming classes"
              icon="Clock"
              color="warning"
              onClick={() => navigate('/qr-code-scanner')}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column - Charts */}
            <div className="lg:col-span-2 space-y-8">
              <AttendanceChart chartData={studentData?.chartData} chartType="line" />
              <AttendanceChart chartData={studentData?.monthlyData} chartType="bar" />
            </div>
            
             
          </div>

          {/* Course Breakdown */}
          <div className="mb-8">
            <CourseBreakdown courses={studentData?.courses} />
          </div>

          {/* Attendance History */}
          <AttendanceHistoryTable attendanceHistory={studentData?.attendanceHistory} />
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;