import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AttendanceHistory = ({ isVisible, onToggle }) => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock attendance history data
    const mockHistory = [
      {
        id: 1,
        date: '2025-01-10',
        time: '09:15 AM',
        className: 'Computer Science Fundamentals',
        classCode: 'CS101',
        faculty: 'Dr. Sarah Johnson',
        location: 'Room 204',
        status: 'present',
        method: 'qr_scan',
        late: false
      },
      {
        id: 2,
        date: '2025-01-09',
        time: '02:30 PM',
        className: 'Database Systems',
        classCode: 'CS301',
        faculty: 'Prof. Michael Chen',
        location: 'Lab 105',
        status: 'late',
        method: 'manual_code',
        late: true,
        lateBy: '15 minutes'
      },
      {
        id: 3,
        date: '2025-01-08',
        time: '11:00 AM',
        className: 'Software Engineering',
        classCode: 'CS401',
        faculty: 'Dr. Emily Rodriguez',
        location: 'Room 301',
        status: 'present',
        method: 'qr_scan',
        late: false
      },
      {
        id: 4,
        date: '2025-01-07',
        time: '09:00 AM',
        className: 'Computer Science Fundamentals',
        classCode: 'CS101',
        faculty: 'Dr. Sarah Johnson',
        location: 'Room 204',
        status: 'absent',
        method: null,
        late: false
      },
      {
        id: 5,
        date: '2025-01-06',
        time: '02:00 PM',
        className: 'Database Systems',
        classCode: 'CS301',
        faculty: 'Prof. Michael Chen',
        location: 'Lab 105',
        status: 'present',
        method: 'qr_scan',
        late: false
      }
    ];

    setAttendanceRecords(mockHistory);
  }, []);

  const getFilteredRecords = () => {
    if (filter === 'all') return attendanceRecords;
    return attendanceRecords?.filter(record => record?.status === filter);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present': return 'CheckCircle';
      case 'late': return 'Clock';
      case 'absent': return 'XCircle';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present': return 'text-success';
      case 'late': return 'text-warning';
      case 'absent': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getMethodIcon = (method) => {
    switch (method) {
      case 'qr_scan': return 'QrCode';
      case 'manual_code': return 'Keyboard';
      default: return 'Minus';
    }
  };

  const getAttendanceStats = () => {
    const total = attendanceRecords?.length;
    const present = attendanceRecords?.filter(r => r?.status === 'present')?.length;
    const late = attendanceRecords?.filter(r => r?.status === 'late')?.length;
    const absent = attendanceRecords?.filter(r => r?.status === 'absent')?.length;
    const percentage = total > 0 ? Math.round(((present + late) / total) * 100) : 0;

    return { total, present, late, absent, percentage };
  };

  if (!isVisible) {
    return (
      <div className="text-center">
        <Button 
          variant="outline" 
          onClick={onToggle}
          className="w-full"
        >
          <Icon name="History" size={16} className="mr-2" />
          View Attendance History
        </Button>
      </div>
    );
  }

  const stats = getAttendanceStats();

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-medium text-card-foreground">Attendance History</h3>
        <Button variant="ghost" size="icon" onClick={onToggle}>
          <Icon name="X" size={16} />
        </Button>
      </div>
      {/* Stats Overview */}
      <div className="p-4 border-b border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{stats?.percentage}%</div>
            <div className="text-xs text-muted-foreground">Overall</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{stats?.present}</div>
            <div className="text-xs text-muted-foreground">Present</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">{stats?.late}</div>
            <div className="text-xs text-muted-foreground">Late</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-error">{stats?.absent}</div>
            <div className="text-xs text-muted-foreground">Absent</div>
          </div>
        </div>
      </div>
      {/* Filters */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-2 overflow-x-auto">
          {['all', 'present', 'late', 'absent']?.map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter(filterType)}
              className="capitalize whitespace-nowrap"
            >
              {filterType}
            </Button>
          ))}
        </div>
      </div>
      {/* Records List */}
      <div className="max-h-96 overflow-y-auto">
        {getFilteredRecords()?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="Calendar" size={32} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-muted-foreground">No attendance records found</p>
          </div>
        ) : (
          getFilteredRecords()?.map((record) => (
            <div key={record?.id} className="p-4 border-b border-border last:border-b-0 hover:bg-muted transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-card-foreground">{record?.className}</h4>
                    <span className="text-xs bg-muted px-2 py-1 rounded">{record?.classCode}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center space-x-1">
                      <Icon name="Calendar" size={14} />
                      <span>{new Date(record.date)?.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{record?.time}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="MapPin" size={14} />
                      <span>{record?.location}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{record?.faculty}</p>
                </div>
                
                <div className="text-right">
                  <div className={`flex items-center space-x-1 mb-1 ${getStatusColor(record?.status)}`}>
                    <Icon name={getStatusIcon(record?.status)} size={16} />
                    <span className="text-sm font-medium capitalize">{record?.status}</span>
                  </div>
                  
                  {record?.method && (
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Icon name={getMethodIcon(record?.method)} size={12} />
                      <span>{record?.method === 'qr_scan' ? 'QR Scan' : 'Manual Code'}</span>
                    </div>
                  )}
                  
                  {record?.late && record?.lateBy && (
                    <div className="text-xs text-warning mt-1">
                      Late by {record?.lateBy}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border bg-muted">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Showing {getFilteredRecords()?.length} of {attendanceRecords?.length} records
          </span>
          <Button variant="ghost" size="sm">
            <Icon name="Download" size={14} className="mr-1" />
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceHistory;