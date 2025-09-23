import React, { useState, useEffect, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react'; 
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

// --- UPDATED: Added 'manualCode' to the props ---
const QRCodeModal = ({ isOpen, onClose, sessionId, manualCode, classDetails }) => {
  const [timeRemaining, setTimeRemaining] = useState(600);
  const [isCopied, setIsCopied] = useState(false); // State for copy button feedback
  const qrCodeRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeRemaining(600); // Reset timer on open
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || timeRemaining <= 0) return;
    const interval = setInterval(() => setTimeRemaining(prev => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [isOpen, timeRemaining]);
  
  useEffect(() => {
    if (timeRemaining <= 0 && isOpen) {
      onClose();
    }
  }, [timeRemaining, isOpen, onClose]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeRemaining > 120) return 'text-success';
    if (timeRemaining > 60) return 'text-warning';
    return 'text-error';
  };

  const handleDownloadQR = () => {
    const canvas = qrCodeRef.current?.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = `qr-code-${classDetails || 'session'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  // --- NEW: Function to handle copying the manual code ---
  const handleCopyCode = () => {
    if (manualCode) {
        navigator.clipboard.writeText(manualCode).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000); // Show checkmark for 2 seconds
        });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1200 p-4">
      <div className="bg-card rounded-lg w-full max-w-md mx-auto animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-lg font-semibold text-card-foreground">Live Attendance Session</h2>
            <p className="text-sm text-muted-foreground">{classDetails}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Main Content */}
        <div className="p-6">
          {/* QR Code */}
          <div className="bg-white rounded-lg p-4 mb-4 flex items-center justify-center" ref={qrCodeRef}>
            <QRCodeCanvas value={sessionId} size={220} level={"H"} includeMargin={true} />
          </div>

          {/* --- NEW: Manual Entry Code Section --- */}
          <div className="text-center">
              <p className="text-sm text-muted-foreground">Or have students enter this code:</p>
              <div className="mt-2 flex items-center justify-center gap-2">
                  <div className="font-mono text-3xl font-bold tracking-widest bg-muted px-4 py-2 rounded-lg text-card-foreground">
                      {manualCode}
                  </div>
                  <Button variant="outline" size="icon" onClick={handleCopyCode}>
                      <Icon name={isCopied ? "Check" : "Copy"} size={16} className={isCopied ? "text-success" : ""} />
                  </Button>
              </div>
          </div>
          
          {/* Timer */}
          <div className="text-center my-6">
            <div className={`text-2xl font-bold ${getTimeColor()}`}>
              {formatTime(timeRemaining)}
            </div>
            <p className="text-sm text-muted-foreground">Session expires in</p>
          </div>
          
          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleDownloadQR}
              iconName="Download"
              iconPosition="left"
              className="flex-1"
            >
              Download
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;