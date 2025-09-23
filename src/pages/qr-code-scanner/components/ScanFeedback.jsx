import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScanFeedback = ({ 
  feedbackType, 
  message, 
  sessionData, 
  onClose, 
  onRetry,
  isVisible 
}) => {
  const [countdown, setCountdown] = useState(5);
  const [isAutoClosing, setIsAutoClosing] = useState(false);

  useEffect(() => {
    if (feedbackType === 'success' && isVisible) {
      setIsAutoClosing(true);
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            onClose();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [feedbackType, isVisible, onClose]);

  if (!isVisible) return null;

  const getFeedbackConfig = () => {
    switch (feedbackType) {
      case 'success':
        return {
          icon: 'CheckCircle',
          iconColor: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success',
          title: 'Attendance Marked Successfully!',
          showRetry: false
        };
      case 'error':
        return {
          icon: 'XCircle',
          iconColor: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error',
          title: 'Scan Failed',
          showRetry: true
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          iconColor: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning',
          title: 'Warning',
          showRetry: true
        };
      case 'duplicate':
        return {
          icon: 'Copy',
          iconColor: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning',
          title: 'Already Marked',
          showRetry: false
        };
      case 'expired':
        return {
          icon: 'Clock',
          iconColor: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error',
          title: 'Session Expired',
          showRetry: false
        };
      default:
        return {
          icon: 'Info',
          iconColor: 'text-primary',
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary',
          title: 'Information',
          showRetry: false
        };
    }
  };

  const config = getFeedbackConfig();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1200 p-4">
      <div className={`bg-card rounded-lg border ${config?.borderColor} w-full max-w-md mx-auto animate-scale-in`}>
        {/* Header */}
        <div className={`${config?.bgColor} p-6 rounded-t-lg`}>
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-card mb-4`}>
              <Icon name={config?.icon} size={32} className={config?.iconColor} />
            </div>
            <h2 className="text-xl font-semibold text-card-foreground mb-2">
              {config?.title}
            </h2>
            <p className="text-muted-foreground">{message}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Session Details for Success */}
          {feedbackType === 'success' && sessionData && (
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Class:</span>
                <span className="font-medium text-card-foreground">{sessionData?.className}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Code:</span>
                <span className="font-medium text-card-foreground">{sessionData?.classCode}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Time:</span>
                <span className="font-medium text-card-foreground">
                  {new Date()?.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Location:</span>
                <span className="font-medium text-card-foreground">{sessionData?.location}</span>
              </div>
            </div>
          )}

          {/* Error Details */}
          {feedbackType === 'error' && (
            <div className="mb-4 p-3 bg-muted rounded-lg">
              <h4 className="font-medium text-card-foreground mb-2">Possible Solutions:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Ensure QR code is clearly visible and well-lit</li>
                <li>• Hold device steady during scanning</li>
                <li>• Check if you're in the correct classroom</li>
                <li>• Try manual code entry if available</li>
              </ul>
            </div>
          )}

          {/* Duplicate Scan Info */}
          {feedbackType === 'duplicate' && (
            <div className="mb-4 p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Info" size={16} className="text-primary" />
                <span className="font-medium text-card-foreground">Already Recorded</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your attendance for this session has already been marked. 
                Multiple scans from the same device are not allowed.
              </p>
            </div>
          )}

          {/* Auto-close countdown for success */}
          {feedbackType === 'success' && isAutoClosing && (
            <div className="text-center mb-4">
              <p className="text-sm text-muted-foreground">
                Redirecting to dashboard in {countdown} seconds...
              </p>
              <div className="w-full bg-muted rounded-full h-1 mt-2">
                <div 
                  className="bg-primary h-1 rounded-full transition-all duration-1000"
                  style={{ width: `${((5 - countdown) / 5) * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {config?.showRetry && (
              <Button 
                onClick={onRetry}
                variant="outline"
                className="flex-1"
              >
                <Icon name="RotateCcw" size={16} className="mr-2" />
                Try Again
              </Button>
            )}
            
            <Button 
              onClick={onClose}
              variant={feedbackType === 'success' ? 'default' : 'outline'}
              className="flex-1"
            >
              {feedbackType === 'success' ? (
                <>
                  <Icon name="ArrowRight" size={16} className="mr-2" />
                  Go to Dashboard
                </>
              ) : (
                <>
                  <Icon name="X" size={16} className="mr-2" />
                  Close
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanFeedback;