import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CameraViewfinder = ({ onScanSuccess, onError, isScanning, setIsScanning }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [error, setError] = useState('');
  const [scanProgress, setScanProgress] = useState(0);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const scanTimeoutRef = useRef(null);

  useEffect(() => {
    requestCameraPermission();
    return () => {
      stopCamera();
      if (scanTimeoutRef?.current) {
        clearTimeout(scanTimeoutRef?.current);
      }
    };
  }, []);

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices?.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      setHasPermission(true);
      setError('');

      if (videoRef?.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
    } catch (err) {
      setHasPermission(false);
      setError('Camera access denied. Please enable camera permissions and refresh the page.');
      onError('Camera permission denied');
    }
  };

  const stopCamera = () => {
    if (streamRef?.current) {
      streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
    setScanProgress(0);
  };

  const startScanning = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate scanning progress
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Mock QR code detection after 2 seconds
    scanTimeoutRef.current = setTimeout(() => {
      clearInterval(progressInterval);
      const mockQRData = {
        sessionId: 'session_cs101_20250910',
        classCode: 'CS101',
        className: 'Computer Science Fundamentals',
        faculty: 'Dr. Sarah Johnson',
        location: 'Room 204',
        timestamp: new Date()?.toISOString(),
        validUntil: new Date(Date.now() + 15 * 60 * 1000)?.toISOString() // 15 minutes
      };
      
      setIsScanning(false);
      setScanProgress(0);
      onScanSuccess(mockQRData);
    }, 2000);
  };

  const stopScanning = () => {
    if (scanTimeoutRef?.current) {
      clearTimeout(scanTimeoutRef?.current);
    }
    setIsScanning(false);
    setScanProgress(0);
  };

  if (hasPermission === null) {
    return (
      <div className="bg-card rounded-lg p-8 text-center">
        <div className="animate-spin mx-auto mb-4">
          <Icon name="Camera" size={48} className="text-muted-foreground" />
        </div>
        <p className="text-muted-foreground">Requesting camera access...</p>
      </div>
    );
  }

  if (hasPermission === false) {
    return (
      <div className="bg-card rounded-lg p-8 text-center">
        <Icon name="CameraOff" size={48} className="mx-auto mb-4 text-error" />
        <h3 className="text-lg font-medium text-card-foreground mb-2">Camera Access Required</h3>
        <p className="text-error mb-4">{error}</p>
        <Button onClick={requestCameraPermission} variant="outline">
          <Icon name="RefreshCw" size={16} className="mr-2" />
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg overflow-hidden">
      {/* Camera View */}
      <div className="relative bg-black aspect-video">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
        
        {/* Scanning Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-64 h-64 border-2 border-primary rounded-lg">
            {/* Corner Indicators */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
            
            {/* Scanning Animation */}
            {isScanning && (
              <>
                <div className="absolute inset-0 bg-primary bg-opacity-10 rounded-lg">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-primary animate-pulse"></div>
                  <div 
                    className="absolute top-0 left-0 right-0 h-1 bg-primary transition-all duration-200"
                    style={{ transform: `translateY(${(scanProgress / 100) * 256}px)` }}
                  ></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-primary bg-opacity-90 rounded-full p-3">
                    <Icon name="Scan" size={24} color="white" />
                  </div>
                </div>
              </>
            )}
            
            {/* Center Guide */}
            {!isScanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Icon name="QrCode" size={32} className="text-primary mx-auto mb-2" />
                  <p className="text-xs text-white bg-black bg-opacity-50 px-2 py-1 rounded">
                    Position QR code here
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Status Indicator */}
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
          <span className="text-white text-sm bg-black bg-opacity-50 px-2 py-1 rounded">
            Camera Active
          </span>
        </div>

        {/* Scanning Progress */}
        {isScanning && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-black bg-opacity-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-sm">Scanning...</span>
                <span className="text-white text-sm">{scanProgress}%</span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-200"
                  style={{ width: `${scanProgress}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="p-4 bg-muted">
        <div className="flex items-center justify-center space-x-4">
          {!isScanning ? (
            <Button 
              onClick={startScanning}
              size="lg"
              className="flex-1 max-w-xs"
            >
              <Icon name="Scan" size={20} className="mr-2" />
              Start Scanning
            </Button>
          ) : (
            <Button 
              onClick={stopScanning}
              variant="destructive"
              size="lg"
              className="flex-1 max-w-xs"
            >
              <Icon name="Square" size={20} className="mr-2" />
              Stop Scanning
            </Button>
          )}
        </div>
        
        <p className="text-center text-sm text-muted-foreground mt-3">
          Ensure good lighting and hold steady for best results
        </p>
      </div>
    </div>
  );
};

export default CameraViewfinder;