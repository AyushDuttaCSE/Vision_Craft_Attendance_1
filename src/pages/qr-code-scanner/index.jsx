import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import CameraViewfinder from './components/CameraViewfinder';
import DeviceValidation from './components/DeviceValidation';
import SessionDetails from './components/SessionDetails';
import ManualCodeEntry from './components/ManualCodeEntry';
import AttendanceHistory from './components/AttendanceHistory';
import ScanFeedback from './components/ScanFeedback';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const QRCodeScanner = () => {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [deviceValidation, setDeviceValidation] = useState(null);
  const [currentSession, setCurrentSession] = useState(null);
  const [attendanceStatus, setAttendanceStatus] = useState('not_marked');
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [feedback, setFeedback] = useState({
    isVisible: false,
    type: null,
    message: '',
    sessionData: null
  });
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [pendingScans, setPendingScans] = useState([]);

  useEffect(() => {
    // Network status monitoring
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check for existing session on mount
    checkExistingSession();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const checkExistingSession = () => {
    // Mock check for existing active session
    const mockSession = {
      sessionId: 'session_cs101_20250910',
      classCode: 'CS101',
      className: 'Computer Science Fundamentals',
      faculty: 'Dr. Sarah Johnson',
      location: 'Room 204',
      timestamp: new Date(Date.now() - 30 * 60 * 1000)?.toISOString(), // Started 30 minutes ago
      validUntil: new Date(Date.now() + 45 * 60 * 1000)?.toISOString() // Valid for 45 more minutes
    };

    setCurrentSession(mockSession);
  };

  const handleDeviceValidation = (validationResult) => {
    setDeviceValidation(validationResult);
    
    if (!validationResult?.isValid) {
      setFeedback({
        isVisible: true,
        type: 'error',
        message: 'Device validation failed. Please contact your instructor for assistance.',
        sessionData: null
      });
    }
  };

  const handleScanSuccess = (qrData) => {
    if (!deviceValidation?.isValid) {
      setFeedback({
        isVisible: true,
        type: 'error',
        message: 'Device not validated. Please wait for validation to complete.',
        sessionData: null
      });
      return;
    }

    // Check for duplicate scan
    if (attendanceStatus === 'present') {
      setFeedback({
        isVisible: true,
        type: 'duplicate',
        message: 'Your attendance has already been marked for this session.',
        sessionData: qrData
      });
      return;
    }

    // Check session validity
    const now = new Date();
    const sessionEnd = new Date(qrData.validUntil);
    
    if (now > sessionEnd) {
      setFeedback({
        isVisible: true,
        type: 'expired',
        message: 'This session has expired. Please contact your instructor.',
        sessionData: qrData
      });
      return;
    }

    // Handle offline scenario
    if (isOffline) {
      setPendingScans(prev => [...prev, { ...qrData, timestamp: now?.toISOString() }]);
      setFeedback({
        isVisible: true,
        type: 'warning',
        message: 'You are offline. Attendance will be synced when connection is restored.',
        sessionData: qrData
      });
      return;
    }

    // Success case
    setCurrentSession(qrData);
    setAttendanceStatus('present');
    setFeedback({
      isVisible: true,
      type: 'success',
      message: 'Attendance marked successfully! You are now present for this class.',
      sessionData: qrData
    });
  };

  const handleScanError = (error) => {
    setFeedback({
      isVisible: true,
      type: 'error',
      message: error || 'Failed to scan QR code. Please try again.',
      sessionData: null
    });
  };

  const handleManualCodeSubmit = (sessionData) => {
    handleScanSuccess(sessionData);
    setShowManualEntry(false);
  };

  const handleFeedbackClose = () => {
    setFeedback({ isVisible: false, type: null, message: '', sessionData: null });
    
    if (feedback?.type === 'success') {
      navigate('/student-dashboard');
    }
  };

  const handleRetry = () => {
    setFeedback({ isVisible: false, type: null, message: '', sessionData: null });
    setIsScanning(false);
  };

  const syncPendingScans = async () => {
    if (pendingScans?.length === 0) return;
    
    // Mock sync process
    console.log('Syncing pending scans:', pendingScans);
    setPendingScans([]);
    
    setFeedback({
      isVisible: true,
      type: 'success',
      message: `${pendingScans?.length} pending attendance record(s) synced successfully.`,
      sessionData: null
    });
  };

  useEffect(() => {
    if (!isOffline && pendingScans?.length > 0) {
      syncPendingScans();
    }
  }, [isOffline, pendingScans]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-6 max-w-6xl">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">QR Code Scanner</h1>
                <p className="text-muted-foreground">
                  Scan the QR code displayed in your classroom to mark attendance
                </p>
              </div>
              
              {/* Status Indicators */}
              <div className="flex items-center space-x-3">
                {/* Offline Indicator */}
                {isOffline && (
                  <div className="flex items-center space-x-2 bg-warning/10 text-warning px-3 py-2 rounded-lg">
                    <Icon name="WifiOff" size={16} />
                    <span className="text-sm font-medium">Offline</span>
                  </div>
                )}
                
                {/* Pending Scans */}
                {pendingScans?.length > 0 && (
                  <div className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-2 rounded-lg">
                    <Icon name="Clock" size={16} />
                    <span className="text-sm font-medium">{pendingScans?.length} Pending</span>
                  </div>
                )}
                
                {/* Device Status */}
                {deviceValidation && (
                  <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
                    deviceValidation?.isValid 
                      ? 'bg-success/10 text-success' :'bg-error/10 text-error'
                  }`}>
                    <Icon 
                      name={deviceValidation?.isValid ? 'Shield' : 'ShieldAlert'} 
                      size={16} 
                    />
                    <span className="text-sm font-medium">
                      {deviceValidation?.isValid ? 'Verified' : 'Not Verified'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Scanner and Controls */}
            <div className="lg:col-span-2 space-y-6">
              {/* Device Validation */}
              <DeviceValidation onValidationComplete={handleDeviceValidation} />

              {/* Camera Viewfinder */}
              <CameraViewfinder
                onScanSuccess={handleScanSuccess}
                onError={handleScanError}
                isScanning={isScanning}
                setIsScanning={setIsScanning}
              />

              {/* Manual Code Entry */}
              <ManualCodeEntry
                onCodeSubmit={handleManualCodeSubmit}
                isVisible={showManualEntry}
                onToggle={() => setShowManualEntry(!showManualEntry)}
              />

              {/* Attendance History */}
              <AttendanceHistory
                isVisible={showHistory}
                onToggle={() => setShowHistory(!showHistory)}
              />
            </div>

            {/* Right Column - Session Details and Help */}
            <div className="space-y-6">
              {/* Current Session */}
              <SessionDetails
                sessionData={currentSession}
                attendanceStatus={attendanceStatus}
              />

              {/* Help and Instructions */}
              <div className="bg-card rounded-lg border border-border p-4">
                <h3 className="text-lg font-medium text-card-foreground mb-4">
                  <Icon name="HelpCircle" size={20} className="inline mr-2" />
                  How to Use
                </h3>
                
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <p>Wait for device validation to complete</p>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <p>Click "Start Scanning" and position the QR code within the frame</p>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <p>Hold steady until the scan completes automatically</p>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      4
                    </div>
                    <p>Use manual code entry if QR scanning is not available</p>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <div className="flex items-start space-x-2">
                    <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-card-foreground mb-1">Important Notes:</p>
                      <ul className="text-muted-foreground space-y-1">
                        <li>• Only one scan per device per session is allowed</li>
                        <li>• QR codes expire 15 minutes after generation</li>
                        <li>• Ensure you're in the correct classroom</li>
                        <li>• Contact your instructor if you encounter issues</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-card rounded-lg border border-border p-4">
                <h3 className="text-lg font-medium text-card-foreground mb-4">Quick Actions</h3>
                
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    onClick={() => navigate('/student-dashboard')}
                    className="w-full justify-start"
                  >
                    <Icon name="LayoutDashboard" size={16} className="mr-2" />
                    Back to Dashboard
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={() => navigate('/attendance-analytics')}
                    className="w-full justify-start"
                  >
                    <Icon name="BarChart3" size={16} className="mr-2" />
                    View Analytics
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={() => window.location?.reload()}
                    className="w-full justify-start"
                  >
                    <Icon name="RefreshCw" size={16} className="mr-2" />
                    Refresh Scanner
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Scan Feedback Modal */}
      <ScanFeedback
        feedbackType={feedback?.type}
        message={feedback?.message}
        sessionData={feedback?.sessionData}
        onClose={handleFeedbackClose}
        onRetry={handleRetry}
        isVisible={feedback?.isVisible}
      />
    </div>
  );
};

export default QRCodeScanner;