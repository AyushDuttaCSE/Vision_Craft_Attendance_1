import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const DeviceValidation = ({ onValidationComplete }) => {
  const [deviceInfo, setDeviceInfo] = useState(null);
  const [validationStatus, setValidationStatus] = useState('checking');
  const [securityScore, setSecurityScore] = useState(0);

  useEffect(() => {
    performDeviceValidation();
  }, []);

  const performDeviceValidation = async () => {
    setValidationStatus('checking');
    
    // Simulate device fingerprinting
    const mockDeviceInfo = {
      deviceId: 'device_' + Math.random()?.toString(36)?.substr(2, 9),
      userAgent: navigator.userAgent,
      screenResolution: `${screen.width}x${screen.height}`,
      timezone: Intl.DateTimeFormat()?.resolvedOptions()?.timeZone,
      language: navigator.language,
      platform: navigator.platform,
      cookiesEnabled: navigator.cookieEnabled,
      sessionId: 'session_' + Date.now(),
      lastScan: null,
      trustLevel: 'high'
    };

    // Simulate validation delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock validation checks
    const checks = [
      { name: 'Device Recognition', status: 'passed', weight: 25 },
      { name: 'Session Validation', status: 'passed', weight: 25 },
      { name: 'Location Verification', status: 'passed', weight: 20 },
      { name: 'Time Window Check', status: 'passed', weight: 15 },
      { name: 'Duplicate Prevention', status: 'passed', weight: 15 }
    ];

    const score = checks?.reduce((total, check) => {
      return total + (check?.status === 'passed' ? check?.weight : 0);
    }, 0);

    setDeviceInfo(mockDeviceInfo);
    setSecurityScore(score);
    setValidationStatus(score >= 80 ? 'valid' : 'invalid');
    
    onValidationComplete({
      isValid: score >= 80,
      deviceInfo: mockDeviceInfo,
      securityScore: score,
      checks
    });
  };

  const getStatusIcon = () => {
    switch (validationStatus) {
      case 'checking': return 'Loader2';
      case 'valid': return 'Shield';
      case 'invalid': return 'ShieldAlert';
      default: return 'Shield';
    }
  };

  const getStatusColor = () => {
    switch (validationStatus) {
      case 'checking': return 'text-primary';
      case 'valid': return 'text-success';
      case 'invalid': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusText = () => {
    switch (validationStatus) {
      case 'checking': return 'Validating Device...';
      case 'valid': return 'Device Verified';
      case 'invalid': return 'Device Validation Failed';
      default: return 'Unknown Status';
    }
  };

  return (
    <div className="bg-card rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-card-foreground">Device Security</h3>
        <div className="flex items-center space-x-2">
          <div className={validationStatus === 'checking' ? 'animate-spin' : ''}>
            <Icon name={getStatusIcon()} size={20} className={getStatusColor()} />
          </div>
          <span className={`text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>
      </div>
      {validationStatus === 'checking' && (
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="animate-spin">
              <Icon name="Loader2" size={16} className="text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Analyzing device fingerprint...</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full animate-pulse w-3/4"></div>
          </div>
        </div>
      )}
      {validationStatus !== 'checking' && deviceInfo && (
        <div className="space-y-4">
          {/* Security Score */}
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-sm font-medium text-card-foreground">Security Score</span>
            <div className="flex items-center space-x-2">
              <div className="w-16 bg-border rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    securityScore >= 80 ? 'bg-success' : 
                    securityScore >= 60 ? 'bg-warning' : 'bg-error'
                  }`}
                  style={{ width: `${securityScore}%` }}
                ></div>
              </div>
              <span className={`text-sm font-bold ${
                securityScore >= 80 ? 'text-success' : 
                securityScore >= 60 ? 'text-warning' : 'text-error'
              }`}>
                {securityScore}%
              </span>
            </div>
          </div>

          {/* Device Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Device ID:</span>
              <span className="text-card-foreground font-mono text-xs">
                {deviceInfo?.deviceId?.substring(0, 12)}...
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Session:</span>
              <span className="text-card-foreground font-mono text-xs">
                {deviceInfo?.sessionId?.substring(0, 12)}...
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Platform:</span>
              <span className="text-card-foreground">{deviceInfo?.platform}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Trust Level:</span>
              <span className={`capitalize font-medium ${
                deviceInfo?.trustLevel === 'high' ? 'text-success' : 
                deviceInfo?.trustLevel === 'medium' ? 'text-warning' : 'text-error'
              }`}>
                {deviceInfo?.trustLevel}
              </span>
            </div>
          </div>

          {/* Status Message */}
          <div className={`p-3 rounded-lg border ${
            validationStatus === 'valid' ?'bg-success/10 border-success text-success' :'bg-error/10 border-error text-error'
          }`}>
            <div className="flex items-center space-x-2">
              <Icon 
                name={validationStatus === 'valid' ? 'CheckCircle' : 'XCircle'} 
                size={16} 
              />
              <span className="text-sm font-medium">
                {validationStatus === 'valid' ?'Device validated successfully. You can proceed with attendance marking.' :'Device validation failed. Please contact your instructor for assistance.'
                }
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeviceValidation;