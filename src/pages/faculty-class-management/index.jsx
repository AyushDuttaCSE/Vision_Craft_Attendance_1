import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Header from '../../components/ui/Header';
import Select from '../../components/ui/Select';
import Icon from '../../components/AppIcon';
import SessionControls from './components/SessionControls';
import StudentRoster from './components/StudentRoster';
import ClassAnalytics from './components/ClassAnalytics';
import QRCodeModal from './components/QRCodeModal';
import AttendanceSettings from './components/AttendanceSettings';
import CalendarReportBlock from './components/CalendarReportBlock';

const FacultyClassManagement = () => {
  const [selectedClass, setSelectedClass] = useState('CS101');
  const [activeTab, setActiveTab] = useState('roster');
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // UPDATED: Session state now includes the manual code
  const [sessionState, setSessionState] = useState({
    isActive: false,
    sessionId: null,
    manualCode: null, // To store the 6-digit code
    classDetails: '',
  });

  // UPDATED: Added stream and paperCode to the class data
  const classOptions = [
    { value: 'CS101', label: 'Computer Science 101', stream: 'B.Tech', paperCode: 'CS-101' },
    { value: 'CS201', label: 'Data Structures', stream: 'B.Tech', paperCode: 'CS-201' },
  ];

  const tabOptions = [
    { id: 'roster', label: 'Student Roster', icon: 'Users' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  useEffect(() => {
    const fetchRoster = async () => {
      setIsLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/faculty/roster/${selectedClass}`);
        setStudents(data.map(student => ({ ...student, status: 'absent' })));
      } catch (err) {
        setError('Failed to load student roster.');
        setStudents([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRoster();
  }, [selectedClass]);

  // UPDATED: handleSessionStart now sends more data and receives more data
  const handleSessionStart = () => {
    setError('');
    
    // 1. Get the full details of the selected class
    const currentClass = classOptions.find(c => c.value === selectedClass);
    if (!currentClass) {
        setError("Could not find class details.");
        return;
    }

    // 2. Get user's location
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const location = { lat: position.coords.latitude, lon: position.coords.longitude };
        
        // 3. Prepare the complete payload for the backend
        const payload = {
            location,
            classDetails: currentClass.label,
            paperCode: currentClass.paperCode,
            stream: currentClass.stream,
        };

        try {
          // 4. Send the payload and get both codes back
          const { data } = await api.post('/faculty/start-session', payload);
          
          // 5. Save both codes to the state
          setSessionState({
            isActive: true,
            sessionId: data.sessionId,
            manualCode: data.manualCode,
            classDetails: currentClass.label,
          });
        } catch (err) {
          setError('Failed to start a session. Please try again.');
        }
      },
      (geoError) => {
        setError('Geolocation is required to start a session.');
      }
    );
  };
  
  const handleSessionEnd = () => {
    setSessionState({ isActive: false, sessionId: null, manualCode: null, classDetails: '' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Class Management</h1>
              <p className="text-muted-foreground mt-1">Manage attendance for your classes.</p>
            </div>
            <Select
              options={classOptions}
              value={selectedClass}
              onChange={setSelectedClass}
              className="w-full sm:w-80"
            />
          </div>

          <CalendarReportBlock classId={selectedClass} />

          {/* Session Controls */}
          <div className="mb-8">
            <SessionControls
              onSessionStart={handleSessionStart}
              onSessionEnd={handleSessionEnd}
              isSessionActive={sessionState.isActive}
              sessionId={sessionState.sessionId}
            />
          </div>

          {/* Tab Navigation */}
          <div className="mb-6 border-b border-border">
            <nav className="flex space-x-8">
              {tabOptions.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab.icon} size={16} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div>
            {isLoading && <p>Loading data...</p>}
            {error && <p className="text-red-500">{error}</p>}
            
            {!isLoading && !error && activeTab === 'roster' && (
              <StudentRoster students={students} onStudentUpdate={() => {}} />
            )}

            {!isLoading && !error && activeTab === 'analytics' && (
              <ClassAnalytics classId={selectedClass} />
            )}

            {!isLoading && !error && activeTab === 'settings' && (
              <AttendanceSettings onClose={() => setActiveTab('roster')} />
            )}
          </div>
        </div>
      </div>
      
      {/* UPDATED: Pass the new manualCode prop to the modal */}
      <QRCodeModal
        isOpen={sessionState.isActive && !!sessionState.sessionId}
        onClose={handleSessionEnd}
        sessionId={sessionState.sessionId}
        manualCode={sessionState.manualCode} // Pass the new code here
        classDetails={sessionState.classDetails}
      />
    </div>
  );
};

export default FacultyClassManagement;