import React, { useState, useEffect, useRef } from 'react';
import Button from './Button';
import Icon from '../AppIcon';

const QRScannerModal = ({ isOpen, onClose, onScanSuccess }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');
  const [hasPermission, setHasPermission] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      requestCameraPermission();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isOpen]);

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
      setError('Camera access denied. Please enable camera permissions.');
    }
  };

  const stopCamera = () => {
    if (streamRef?.current) {
      streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  const startScanning = () => {
    setIsScanning(true);
    // Simulate QR code scanning
    setTimeout(() => {
      const mockQRData = {
        classId: 'CS101',
        sessionId: 'session_123',
        timestamp: new Date()?.toISOString(),
        location: 'Room 204'
      };
      
      setIsScanning(false);
      onScanSuccess(mockQRData);
      onClose();
    }, 2000);
  };

  const handleClose = () => {
    stopCamera();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1200 p-4">
      <div className="bg-card rounded-lg w-full max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-card-foreground">Scan QR Code</h2>
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6">
          {hasPermission === null && (
            <div className="text-center py-8">
              <Icon name="Camera" size={48} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Requesting camera access...</p>
            </div>
          )}

          {hasPermission === false && (
            <div className="text-center py-8">
              <Icon name="CameraOff" size={48} className="mx-auto mb-4 text-error" />
              <p className="text-error mb-4">{error}</p>
              <Button onClick={requestCameraPermission} variant="outline">
                Try Again
              </Button>
            </div>
          )}

          {hasPermission === true && (
            <div className="space-y-4">
              {/* Camera View */}
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                
                {/* Scanning Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 border-2 border-primary rounded-lg relative">
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-primary"></div>
                    <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-primary"></div>
                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-primary"></div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-primary"></div>
                    
                    {isScanning && (
                      <div className="absolute inset-0 bg-primary bg-opacity-20 flex items-center justify-center">
                        <div className="animate-pulse-soft">
                          <Icon name="Scan" size={32} color="var(--color-primary)" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Position the QR code within the frame to scan
                </p>
                
                {!isScanning ? (
                  <Button 
                    onClick={startScanning}
                    iconName="Scan"
                    iconPosition="left"
                    className="w-full"
                  >
                    Start Scanning
                  </Button>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin">
                      <Icon name="Loader2" size={16} />
                    </div>
                    <span className="text-sm text-muted-foreground">Scanning...</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-muted rounded-b-lg">
          <p className="text-xs text-muted-foreground text-center">
            Make sure you have good lighting and the QR code is clearly visible
          </p>
        </div>
      </div>
    </div>
  );
};

export default QRScannerModal;