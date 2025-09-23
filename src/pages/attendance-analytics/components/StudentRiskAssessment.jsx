import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const StudentRiskAssessment = ({ data, onStudentSelect, isLoading = false }) => {
  const [sortBy, setSortBy] = useState('risk_score');
  const [filterRisk, setFilterRisk] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const sortOptions = [
    { value: 'risk_score', label: 'Risk Score' },
    { value: 'attendance', label: 'Attendance Rate' },
    { value: 'name', label: 'Student Name' },
    { value: 'department', label: 'Department' }
  ];

  const riskFilterOptions = [
    { value: 'all', label: 'All Students' },
    { value: 'high', label: 'High Risk' },
    { value: 'medium', label: 'Medium Risk' },
    { value: 'low', label: 'Low Risk' }
  ];

  const mockStudents = [
    {
      id: 'STU001',
      name: 'Alex Johnson',
      email: 'alex.johnson@college.edu',
      department: 'Computer Science',
      semester: '6th',
      attendance: 45,
      riskScore: 92,
      riskLevel: 'high',
      missedClasses: 18,
      totalClasses: 32,
      lastAttended: '2024-09-02',
      trends: 'declining',
      interventions: 2
    },
    {
      id: 'STU002',
      name: 'Sarah Chen',
      email: 'sarah.chen@college.edu',
      department: 'Electrical Engineering',
      semester: '4th',
      attendance: 62,
      riskScore: 78,
      riskLevel: 'high',
      missedClasses: 12,
      totalClasses: 31,
      lastAttended: '2024-09-05',
      trends: 'stable',
      interventions: 1
    },
    {
      id: 'STU003',
      name: 'Michael Brown',
      email: 'michael.brown@college.edu',
      department: 'Mechanical Engineering',
      semester: '5th',
      attendance: 68,
      riskScore: 65,
      riskLevel: 'medium',
      missedClasses: 10,
      totalClasses: 30,
      lastAttended: '2024-09-08',
      trends: 'improving',
      interventions: 0
    },
    {
      id: 'STU004',
      name: 'Emily Davis',
      email: 'emily.davis@college.edu',
      department: 'Civil Engineering',
      semester: '3rd',
      attendance: 71,
      riskScore: 58,
      riskLevel: 'medium',
      missedClasses: 9,
      totalClasses: 29,
      lastAttended: '2024-09-09',
      trends: 'stable',
      interventions: 1
    },
    {
      id: 'STU005',
      name: 'David Wilson',
      email: 'david.wilson@college.edu',
      department: 'Information Technology',
      semester: '7th',
      attendance: 76,
      riskScore: 45,
      riskLevel: 'medium',
      missedClasses: 7,
      totalClasses: 28,
      lastAttended: '2024-09-10',
      trends: 'improving',
      interventions: 0
    },
    {
      id: 'STU006',
      name: 'Lisa Anderson',
      email: 'lisa.anderson@college.edu',
      department: 'Computer Science',
      semester: '2nd',
      attendance: 89,
      riskScore: 25,
      riskLevel: 'low',
      missedClasses: 3,
      totalClasses: 27,
      lastAttended: '2024-09-10',
      trends: 'stable',
      interventions: 0
    }
  ];

  const students = data || mockStudents;

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return 'TrendingUp';
      case 'declining': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'improving': return 'text-success';
      case 'declining': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const filteredStudents = students?.filter(student => {
      const matchesSearch = student?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                           student?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                           student?.department?.toLowerCase()?.includes(searchQuery?.toLowerCase());
      const matchesRisk = filterRisk === 'all' || student?.riskLevel === filterRisk;
      return matchesSearch && matchesRisk;
    })?.sort((a, b) => {
      switch (sortBy) {
        case 'risk_score':
          return b?.riskScore - a?.riskScore;
        case 'attendance':
          return a?.attendance - b?.attendance;
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'department':
          return a?.department?.localeCompare(b?.department);
        default:
          return 0;
      }
    });

  const riskCounts = {
    high: students?.filter(s => s?.riskLevel === 'high')?.length,
    medium: students?.filter(s => s?.riskLevel === 'medium')?.length,
    low: students?.filter(s => s?.riskLevel === 'low')?.length
  };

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
        <div className="space-y-4">
          {Array.from({ length: 5 })?.map((_, index) => (
            <div key={index} className="p-4 border border-border rounded-lg animate-pulse">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-muted rounded-full"></div>
                  <div className="space-y-2">
                    <div className="w-32 h-4 bg-muted rounded"></div>
                    <div className="w-24 h-3 bg-muted rounded"></div>
                  </div>
                </div>
                <div className="w-16 h-6 bg-muted rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground mb-1">
            Student Risk Assessment
          </h3>
          <p className="text-sm text-muted-foreground">
            Identify at-risk students for early intervention
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export List
          </Button>
        </div>
      </div>
      {/* Risk Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-error/5 border border-error/20 rounded-lg">
          <div className="text-2xl font-semibold text-error mb-1">{riskCounts?.high}</div>
          <div className="text-sm text-muted-foreground">High Risk</div>
        </div>
        <div className="text-center p-4 bg-warning/5 border border-warning/20 rounded-lg">
          <div className="text-2xl font-semibold text-warning mb-1">{riskCounts?.medium}</div>
          <div className="text-sm text-muted-foreground">Medium Risk</div>
        </div>
        <div className="text-center p-4 bg-success/5 border border-success/20 rounded-lg">
          <div className="text-2xl font-semibold text-success mb-1">{riskCounts?.low}</div>
          <div className="text-sm text-muted-foreground">Low Risk</div>
        </div>
      </div>
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Input
          type="search"
          placeholder="Search students..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
        />
        
        <Select
          label="Sort by"
          options={sortOptions}
          value={sortBy}
          onChange={setSortBy}
        />
        
        <Select
          label="Filter by risk"
          options={riskFilterOptions}
          value={filterRisk}
          onChange={setFilterRisk}
        />
      </div>
      {/* Students List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredStudents?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Users" size={32} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-muted-foreground">No students found matching your criteria</p>
          </div>
        ) : (
          filteredStudents?.map((student) => (
            <div
              key={student?.id}
              className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth cursor-pointer"
              onClick={() => onStudentSelect && onStudentSelect(student)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Avatar */}
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    <Icon name="User" size={20} className="text-muted-foreground" />
                  </div>
                  
                  {/* Student Info */}
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-card-foreground">{student?.name}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full border ${getRiskColor(student?.riskLevel)}`}>
                        {student?.riskLevel} risk
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{student?.department}</span>
                      <span>•</span>
                      <span>{student?.semester} Semester</span>
                      <span>•</span>
                      <span>{student?.email}</span>
                    </div>
                  </div>
                </div>
                
                {/* Metrics */}
                <div className="flex items-center space-x-6 text-right">
                  <div>
                    <div className="text-sm font-medium text-card-foreground">
                      {student?.attendance}%
                    </div>
                    <div className="text-xs text-muted-foreground">Attendance</div>
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-1">
                      <span className="text-sm font-medium text-card-foreground">
                        {student?.riskScore}
                      </span>
                      <Icon 
                        name={getTrendIcon(student?.trends)} 
                        size={12} 
                        className={getTrendColor(student?.trends)}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">Risk Score</div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium text-card-foreground">
                      {student?.missedClasses}/{student?.totalClasses}
                    </div>
                    <div className="text-xs text-muted-foreground">Missed</div>
                  </div>
                  
                  <Button variant="ghost" size="icon">
                    <Icon name="ChevronRight" size={16} />
                  </Button>
                </div>
              </div>
              
              {/* Additional Info */}
              <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span>Last attended: {new Date(student.lastAttended)?.toLocaleDateString()}</span>
                {student?.interventions > 0 && (
                  <span className="flex items-center space-x-1">
                    <Icon name="AlertCircle" size={12} />
                    <span>{student?.interventions} intervention{student?.interventions > 1 ? 's' : ''}</span>
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentRiskAssessment;