import React, { useState, useMemo } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const StudentRoster = ({ students, onStudentUpdate, onBulkUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [selectedStudents, setSelectedStudents] = useState([]);

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'present', label: 'Present' },
    { value: 'absent', label: 'Absent' },
    { value: 'late', label: 'Late' }
  ];

  // Updated sort options to match backend data
  const sortOptions = [
    { value: 'name', label: 'Sort by Name' },
    { value: 'email', label: 'Sort by Email' },
    { value: 'attendance', label: 'Sort by Attendance' }
  ];

  // This powerful hook handles all filtering and sorting on the client-side
  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students.filter(student => {
      const lowerSearchTerm = searchTerm.toLowerCase();
      // Updated to search by name and email
      const matchesSearch = student.name.toLowerCase().includes(lowerSearchTerm) ||
                            student.email.toLowerCase().includes(lowerSearchTerm);
      const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
      return matchesSearch && matchesStatus;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'email':
          return a.email.localeCompare(b.email);
        case 'attendance':
          return b.attendancePercentage - a.attendancePercentage;
        default:
          return 0;
      }
    });
  }, [students, searchTerm, filterStatus, sortBy]);

  const handleSelectAll = (isChecked) => {
    if (isChecked) {
      setSelectedStudents(filteredAndSortedStudents.map(s => s._id));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectStudent = (studentId, isChecked) => {
    if (isChecked) {
      setSelectedStudents(prev => [...prev, studentId]);
    } else {
      setSelectedStudents(prev => prev.filter(id => id !== studentId));
    }
  };
  
  // Your helper functions for status colors and icons remain perfect
  const getStatusColor = (status) => { /* ... no changes needed ... */ };
  const getStatusIcon = (status) => { /* ... no changes needed ... */ };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header with Search and Filter Controls */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h2 className="text-xl font-semibold text-card-foreground">
            Student Roster ({filteredAndSortedStudents.length})
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              type="search"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64"
            />
            <Select options={statusOptions} value={filterStatus} onChange={setFilterStatus} className="w-full sm:w-40" />
            <Select options={sortOptions} value={sortBy} onChange={setSortBy} className="w-full sm:w-48" />
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="p-4 w-12 text-left">
                <Checkbox
                  checked={selectedStudents.length === filteredAndSortedStudents.length && filteredAndSortedStudents.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Student</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Overall Attendance</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Live Status</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedStudents.map((student) => (
              <tr key={student._id} className="border-b border-border last:border-b-0 hover:bg-muted/50">
                <td className="p-4">
                  <Checkbox
                    checked={selectedStudents.includes(student._id)}
                    onCheckedChange={(isChecked) => handleSelectStudent(student._id, isChecked)}
                  />
                </td>
                <td className="p-4">
                  <div className="font-medium text-card-foreground">{student.name}</div>
                  <div className="text-sm text-muted-foreground">{student.email}</div>
                </td>
                <td className="p-4">
                  <div className="text-sm font-medium text-card-foreground">
                    {typeof student.attendancePercentage === 'number'
                      ? `${student.attendancePercentage}%`
                      : 'N/A'}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${
                      student.status === 'present' ? 'bg-green-100 text-green-700' :
                      student.status === 'late' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-600'
                  }`}>
                      {student.status}
                  </span>
                </td>
                <td className="p-4">
                    <Button variant="ghost" size="sm" iconName="Eye" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State for when no students match the filter */}
      {filteredAndSortedStudents.length === 0 && (
        <div className="p-8 text-center">
            <Icon name="Users" size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium">No Students Found</h3>
            <p className="text-sm text-muted-foreground">
              {searchTerm || filterStatus !== 'all' ? 'Try adjusting your search or filter criteria.' : 'No students are enrolled in this class.'}
            </p>
        </div>
      )}
    </div>
  );
};

export default StudentRoster;