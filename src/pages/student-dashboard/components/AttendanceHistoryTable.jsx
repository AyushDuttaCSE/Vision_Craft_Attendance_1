import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AttendanceHistoryTable = ({ attendanceHistory }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'present':
        return 'bg-success/10 text-success border-success/20';
      case 'absent':
        return 'bg-error/10 text-error border-error/20';
      case 'late':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'present':
        return 'CheckCircle';
      case 'absent':
        return 'XCircle';
      case 'late':
        return 'Clock';
      default:
        return 'Minus';
    }
  };

  const filteredHistory = attendanceHistory?.filter(record => {
    const matchesSearch = record?.courseName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         record?.faculty?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesStatus = filterStatus === 'all' || record?.status?.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredHistory?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedHistory = filteredHistory?.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h2 className="text-lg font-semibold text-card-foreground">Attendance History</h2>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <Input
              type="search"
              placeholder="Search courses or faculty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full sm:w-64"
            />
            
            <div className="flex space-x-2">
              {['all', 'present', 'absent', 'late']?.map((status) => (
                <Button
                  key={status}
                  variant={filterStatus === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterStatus(status)}
                  className="capitalize"
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Course</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Date</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Time</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Faculty</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Location</th>
            </tr>
          </thead>
          <tbody>
            {paginatedHistory?.map((record, index) => (
              <tr key={index} className="border-b border-border hover:bg-muted/50 transition-smooth">
                <td className="p-4">
                  <div>
                    <p className="font-medium text-card-foreground">{record?.courseName}</p>
                    <p className="text-sm text-muted-foreground">{record?.courseCode}</p>
                  </div>
                </td>
                <td className="p-4 text-sm text-card-foreground">{record?.date}</td>
                <td className="p-4 text-sm text-card-foreground">{record?.time}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(record?.status)}`}>
                    <Icon name={getStatusIcon(record?.status)} size={12} />
                    <span className="capitalize">{record?.status}</span>
                  </span>
                </td>
                <td className="p-4 text-sm text-card-foreground">{record?.faculty}</td>
                <td className="p-4 text-sm text-muted-foreground">{record?.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4 p-4">
        {paginatedHistory?.map((record, index) => (
          <div key={index} className="bg-muted/30 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-card-foreground">{record?.courseName}</h3>
                <p className="text-sm text-muted-foreground">{record?.courseCode}</p>
              </div>
              <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(record?.status)}`}>
                <Icon name={getStatusIcon(record?.status)} size={12} />
                <span className="capitalize">{record?.status}</span>
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Date</p>
                <p className="text-card-foreground">{record?.date}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Time</p>
                <p className="text-card-foreground">{record?.time}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Faculty</p>
                <p className="text-card-foreground">{record?.faculty}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Location</p>
                <p className="text-card-foreground">{record?.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredHistory?.length)} of {filteredHistory?.length} records
          </p>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>
            
            <span className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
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

export default AttendanceHistoryTable;