import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';


const AnalyticsHeader = ({ 
  filters, 
  onFiltersChange, 
  onExport, 
  onRefresh,
  isLoading = false 
}) => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const academicYearOptions = [
    { value: '2024-25', label: '2024-25' },
    { value: '2023-24', label: '2023-24' },
    { value: '2022-23', label: '2022-23' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'cs', label: 'Computer Science' },
    { value: 'ee', label: 'Electrical Engineering' },
    { value: 'me', label: 'Mechanical Engineering' },
    { value: 'ce', label: 'Civil Engineering' },
    { value: 'it', label: 'Information Technology' }
  ];

  const courseTypeOptions = [
    { value: 'all', label: 'All Courses' },
    { value: 'core', label: 'Core Courses' },
    { value: 'elective', label: 'Elective Courses' },
    { value: 'lab', label: 'Laboratory Courses' },
    { value: 'project', label: 'Project Courses' }
  ];

  const semesterOptions = [
    { value: 'all', label: 'All Semesters' },
    { value: '1', label: 'Semester 1' },
    { value: '2', label: 'Semester 2' },
    { value: '3', label: 'Semester 3' },
    { value: '4', label: 'Semester 4' },
    { value: '5', label: 'Semester 5' },
    { value: '6', label: 'Semester 6' },
    { value: '7', label: 'Semester 7' },
    { value: '8', label: 'Semester 8' }
  ];

  const exportOptions = [
    { value: 'pdf', label: 'Export as PDF' },
    { value: 'excel', label: 'Export as Excel' },
    { value: 'csv', label: 'Export as CSV' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const handleExportClick = (format) => {
    onExport(format, filters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      academicYear: '2024-25',
      department: 'all',
      courseType: 'all',
      semester: 'all',
      dateFrom: '',
      dateTo: '',
      searchQuery: ''
    };
    onFiltersChange(defaultFilters);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-card-foreground mb-2">
            Attendance Analytics
          </h1>
          <p className="text-muted-foreground">
            Comprehensive insights and trend analysis for strategic academic planning
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            onClick={onRefresh}
            iconName="RefreshCw"
            iconPosition="left"
            disabled={isLoading}
            loading={isLoading}
          >
            Refresh
          </Button>
          
          <div className="relative">
            <Select
              placeholder="Export Data"
              options={exportOptions}
              value=""
              onChange={(value) => handleExportClick(value)}
              className="min-w-40"
            />
          </div>
        </div>
      </div>
      {/* Primary Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Select
          label="Academic Year"
          options={academicYearOptions}
          value={filters?.academicYear}
          onChange={(value) => handleFilterChange('academicYear', value)}
        />
        
        <Select
          label="Department"
          options={departmentOptions}
          value={filters?.department}
          onChange={(value) => handleFilterChange('department', value)}
          searchable
        />
        
        <Select
          label="Course Type"
          options={courseTypeOptions}
          value={filters?.courseType}
          onChange={(value) => handleFilterChange('courseType', value)}
        />
        
        <Select
          label="Semester"
          options={semesterOptions}
          value={filters?.semester}
          onChange={(value) => handleFilterChange('semester', value)}
        />
      </div>
      {/* Advanced Filters Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
          iconName={showAdvancedFilters ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          className="text-sm"
        >
          Advanced Filters
        </Button>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset Filters
          </Button>
          
          <div className="text-xs text-muted-foreground">
            Last updated: {new Date()?.toLocaleString()}
          </div>
        </div>
      </div>
      {/* Advanced Filters */}
      {showAdvancedFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Search Courses/Faculty"
              type="search"
              placeholder="Enter course name or faculty..."
              value={filters?.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e?.target?.value)}
            />
            
            <Input
              label="Date From"
              type="date"
              value={filters?.dateFrom}
              onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
            />
            
            <Input
              label="Date To"
              type="date"
              value={filters?.dateTo}
              onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsHeader;