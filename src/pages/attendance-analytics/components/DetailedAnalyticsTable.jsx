import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const DetailedAnalyticsTable = ({ data, onRowSelect, isLoading = false }) => {
  const [sortBy, setSortBy] = useState('attendance');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const sortOptions = [
    { value: 'course_name', label: 'Course Name' },
    { value: 'attendance', label: 'Attendance Rate' },
    { value: 'total_students', label: 'Total Students' },
    { value: 'sessions', label: 'Sessions Conducted' },
    { value: 'faculty', label: 'Faculty Name' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'cs', label: 'Computer Science' },
    { value: 'ee', label: 'Electrical Engineering' },
    { value: 'me', label: 'Mechanical Engineering' },
    { value: 'ce', label: 'Civil Engineering' },
    { value: 'it', label: 'Information Technology' }
  ];

  const mockData = [
    {
      id: 'CS101',
      courseName: 'Introduction to Programming',
      courseCode: 'CS101',
      department: 'cs',
      departmentName: 'Computer Science',
      faculty: 'Dr. Sarah Johnson',
      totalStudents: 45,
      averageAttendance: 89,
      sessionsPlanned: 30,
      sessionsConducted: 28,
      lastSession: '2024-09-10',
      trend: 'up',
      engagementScore: 92,
      riskStudents: 2
    },
    {
      id: 'EE201',
      courseName: 'Circuit Analysis',
      courseCode: 'EE201',
      department: 'ee',
      departmentName: 'Electrical Engineering',
      faculty: 'Prof. Michael Chen',
      totalStudents: 38,
      averageAttendance: 84,
      sessionsPlanned: 32,
      sessionsConducted: 30,
      lastSession: '2024-09-09',
      trend: 'down',
      engagementScore: 87,
      riskStudents: 5
    },
    {
      id: 'ME301',
      courseName: 'Thermodynamics',
      courseCode: 'ME301',
      department: 'me',
      departmentName: 'Mechanical Engineering',
      faculty: 'Dr. Robert Wilson',
      totalStudents: 42,
      averageAttendance: 87,
      sessionsPlanned: 28,
      sessionsConducted: 26,
      lastSession: '2024-09-08',
      trend: 'up',
      engagementScore: 89,
      riskStudents: 3
    },
    {
      id: 'CE401',
      courseName: 'Structural Engineering',
      courseCode: 'CE401',
      department: 'ce',
      departmentName: 'Civil Engineering',
      faculty: 'Prof. Lisa Anderson',
      totalStudents: 35,
      averageAttendance: 82,
      sessionsPlanned: 26,
      sessionsConducted: 24,
      lastSession: '2024-09-07',
      trend: 'neutral',
      engagementScore: 85,
      riskStudents: 6
    },
    {
      id: 'IT501',
      courseName: 'Database Management',
      courseCode: 'IT501',
      department: 'it',
      departmentName: 'Information Technology',
      faculty: 'Dr. David Brown',
      totalStudents: 40,
      averageAttendance: 86,
      sessionsPlanned: 30,
      sessionsConducted: 29,
      lastSession: '2024-09-10',
      trend: 'up',
      engagementScore: 90,
      riskStudents: 4
    },
    {
      id: 'CS301',
      courseName: 'Data Structures',
      courseCode: 'CS301',
      department: 'cs',
      departmentName: 'Computer Science',
      faculty: 'Prof. Emily Davis',
      totalStudents: 48,
      averageAttendance: 91,
      sessionsPlanned: 32,
      sessionsConducted: 31,
      lastSession: '2024-09-10',
      trend: 'up',
      engagementScore: 94,
      riskStudents: 1
    }
  ];

  const courses = data || mockData;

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

  const getAttendanceColor = (attendance) => {
    if (attendance >= 85) return 'text-success';
    if (attendance >= 75) return 'text-warning';
    return 'text-error';
  };

  const filteredCourses = courses?.filter(course => {
      const matchesSearch = course?.courseName?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                           course?.courseCode?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                           course?.faculty?.toLowerCase()?.includes(searchQuery?.toLowerCase());
      const matchesDepartment = filterDepartment === 'all' || course?.department === filterDepartment;
      return matchesSearch && matchesDepartment;
    })?.sort((a, b) => {
      let aValue = a?.[sortBy];
      let bValue = b?.[sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const totalPages = Math.ceil(filteredCourses?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCourses = filteredCourses?.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const SortableHeader = ({ column, children }) => (
    <th 
      className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:bg-muted transition-smooth"
      onClick={() => handleSort(column)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortBy === column && (
          <Icon 
            name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
            size={12} 
          />
        )}
      </div>
    </th>
  );

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="w-48 h-6 bg-muted rounded animate-pulse"></div>
          <div className="flex space-x-2">
            <div className="w-32 h-8 bg-muted rounded animate-pulse"></div>
            <div className="w-24 h-8 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
        <div className="w-full h-96 bg-muted rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground mb-1">
            Course-wise Analytics
          </h3>
          <p className="text-sm text-muted-foreground">
            Detailed performance metrics for all courses
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export Table
          </Button>
        </div>
      </div>
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Input
          type="search"
          placeholder="Search courses or faculty..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
        />
        
        <Select
          label="Department"
          options={departmentOptions}
          value={filterDepartment}
          onChange={setFilterDepartment}
        />
        
        <Select
          label="Sort by"
          options={sortOptions}
          value={sortBy}
          onChange={setSortBy}
        />
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted">
            <tr>
              <SortableHeader column="course_name">Course</SortableHeader>
              <SortableHeader column="faculty">Faculty</SortableHeader>
              <SortableHeader column="total_students">Students</SortableHeader>
              <SortableHeader column="attendance">Attendance</SortableHeader>
              <SortableHeader column="sessions">Sessions</SortableHeader>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Engagement
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Risk
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border">
            {paginatedCourses?.map((course) => (
              <tr 
                key={course?.id} 
                className="hover:bg-muted transition-smooth cursor-pointer"
                onClick={() => onRowSelect && onRowSelect(course)}
              >
                <td className="px-4 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-card-foreground">
                      {course?.courseName}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {course?.courseCode} • {course?.departmentName}
                    </div>
                  </div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-card-foreground">{course?.faculty}</div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-card-foreground">{course?.totalStudents}</div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${getAttendanceColor(course?.averageAttendance)}`}>
                      {course?.averageAttendance}%
                    </span>
                    <Icon 
                      name={getTrendIcon(course?.trend)} 
                      size={12} 
                      className={getTrendColor(course?.trend)}
                    />
                  </div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-card-foreground">
                    {course?.sessionsConducted}/{course?.sessionsPlanned}
                  </div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <div className="w-12 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course?.engagementScore}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{course?.engagementScore}%</span>
                  </div>
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  {course?.riskStudents > 0 ? (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-warning/10 text-warning border border-warning/20">
                      <Icon name="AlertTriangle" size={12} className="mr-1" />
                      {course?.riskStudents}
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-success/10 text-success border border-success/20">
                      <Icon name="CheckCircle" size={12} className="mr-1" />
                      None
                    </span>
                  )}
                </td>
                
                <td className="px-4 py-4 whitespace-nowrap">
                  <Button variant="ghost" size="icon">
                    <Icon name="MoreHorizontal" size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredCourses?.length)} of {filteredCourses?.length} courses
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                );
              })}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              iconName="ChevronRight"
              iconPosition="right"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetailedAnalyticsTable;