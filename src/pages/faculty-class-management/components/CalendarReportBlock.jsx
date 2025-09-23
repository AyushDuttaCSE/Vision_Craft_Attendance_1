import React, { useState } from 'react';
import { DateRangePicker } from 'react-date-range';
import { addDays } from 'date-fns';
import api from '../../../utils/api';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CalendarReportBlock = ({ classId }) => {
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [dateRange, setDateRange] = useState([
        {
            startDate: addDays(new Date(), -7),
            endDate: new Date(),
            key: 'selection'
        }
    ]);
    const [reportData, setReportData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerateReport = async () => {
        setIsLoading(true);
        setError('');
        setReportData(null);
        setIsCalendarOpen(false);
        const { startDate, endDate } = dateRange[0];

        try {
            const { data } = await api.get('/faculty/attendance-report', {
                params: {
                    classId,
                    startDate: startDate.toISOString(),
                    endDate: endDate.toISOString()
                }
            });
            setReportData(data); // This now includes 'report', 'summary', and 'sessions'
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to generate report.');
        } finally {
            setIsLoading(false);
        }
    };

    // --- NEW: Function to handle exporting in different formats ---
    const handleExport = (format) => {
        const { startDate, endDate } = dateRange[0];
        // Construct the URL with the chosen format
        const exportUrl = `${api.defaults.baseURL}/faculty/export-report?classId=${classId}&startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}&format=${format}`;
        // Open the URL in a new tab to trigger the browser's download functionality
        window.open(exportUrl, '_blank');
    };

    const formatDate = (dateStr) => new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(dateStr));
    const formatDateTime = (dateStr) => new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(dateStr));

    return (
        <div className="bg-card border border-border rounded-lg mb-8">
            <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Icon name="CalendarDays" size={32} className="text-primary" />
                    <div>
                        <h2 className="text-lg font-semibold text-card-foreground">Attendance Report</h2>
                        <p className="text-sm text-muted-foreground">Select a date range to generate and export reports.</p>
                    </div>
                </div>
                <Button onClick={() => setIsCalendarOpen(!isCalendarOpen)} variant="outline">
                    {isCalendarOpen ? 'Close Calendar' : 'Select Date Range'}
                </Button>
            </div>

            {isCalendarOpen && (
                <div className="p-4 border-t border-border flex flex-col items-center">
                    <DateRangePicker
                        onChange={item => setDateRange([item.selection])}
                        ranges={dateRange}
                        maxDate={new Date()}
                        months={1}
                        direction="horizontal"
                    />
                    <Button onClick={handleGenerateReport} className="mt-4" iconName="FileText">Generate Report</Button>
                </div>
            )}

            {isLoading && <div className="p-6 text-center"><Icon name="Loader" className="animate-spin text-primary" /></div>}
            {error && <div className="p-6 text-center text-red-500">{error}</div>}
            
            {reportData && (
                <div className="border-t border-border p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                        <h3 className="text-xl font-bold">
                            Report for {formatDate(dateRange[0].startDate)} - {formatDate(dateRange[0].endDate)}
                        </h3>
                        {/* --- NEW: Export button group --- */}
                        <div className="flex items-center gap-2">
                            <Button onClick={() => handleExport('csv')} variant="outline" iconName="Download">
                                Export CSV
                            </Button>
                            <Button onClick={() => handleExport('excel')} variant="outline" iconName="FileSpreadsheet">
                                Export Excel
                            </Button>
                        </div>
                    </div>
                    
                    {/* --- NEW: Sessions list section --- */}
                    <div className="mb-6">
                        <h4 className="font-semibold text-card-foreground mb-2">Sessions Held in this Period ({reportData.sessions.length})</h4>
                        <div className="bg-muted p-3 rounded-lg max-h-40 overflow-y-auto space-y-1">
                            {reportData.sessions.length > 0 ? (
                                reportData.sessions.map((session, index) => (
                                    <div key={index} className="text-sm text-muted-foreground flex justify-between">
                                        <span>- {session.classDetails}</span>
                                        <span>{formatDateTime(session.date)}</span>
                                    </div>
                                ))
                            ) : <p className="text-sm text-muted-foreground p-2">No sessions were held in this date range.</p>}
                        </div>
                    </div>
                    
                    {/* Report Summary & Details Table */}
                    {reportData.report.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="text-left text-muted-foreground bg-muted">
                                    <tr>
                                        <th className="p-3 font-medium">Student Name</th>
                                        <th className="p-3 font-medium text-center">Present</th>
                                        <th className="p-3 font-medium text-center">Late</th>
                                        <th className="p-3 font-medium text-center">Absent</th>
                                        <th className="p-3 font-medium text-right">Attendance %</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reportData.report.map((student) => (
                                        <tr key={student.studentId} className="border-b border-border last:border-b-0">
                                            <td className="p-3 font-medium text-card-foreground">{student.name}</td>
                                            <td className="p-3 text-center text-green-600 font-medium">{student.present}</td>
                                            <td className="p-3 text-center text-yellow-600 font-medium">{student.late}</td>
                                            <td className="p-3 text-center text-red-600 font-medium">{student.absent}</td>
                                            <td className="p-3 text-right font-bold">{student.percentage}%</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : <p className="text-center text-muted-foreground mt-4">No student attendance was recorded in this period.</p>}
                </div>
            )}
        </div>
    );
};

export default CalendarReportBlock;