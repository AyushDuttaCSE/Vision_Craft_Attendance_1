import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ManualCodeEntry = ({ onCodeSubmit, isVisible, onToggle }) => {
  const [manualCode, setManualCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!manualCode?.trim()) {
      setError('Please enter a valid attendance code');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Simulate code validation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock validation - codes starting with 'CS' are valid
      if (manualCode?.toUpperCase()?.startsWith('CS')) {
        const mockSessionData = {
          sessionId: `session_${manualCode?.toLowerCase()}_20250910`,
          classCode: manualCode?.toUpperCase(),
          className: 'Computer Science Fundamentals',
          faculty: 'Dr. Sarah Johnson',
          location: 'Room 204',
          timestamp: new Date()?.toISOString(),
          validUntil: new Date(Date.now() + 15 * 60 * 1000)?.toISOString()
        };
        
        onCodeSubmit(mockSessionData);
        setManualCode('');
      } else {
        setError('Invalid attendance code. Please check and try again.');
      }
    } catch (err) {
      setError('Failed to validate code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isVisible) {
    return (
      <div className="text-center">
        <Button 
          variant="outline" 
          onClick={onToggle}
          className="w-full"
        >
          <Icon name="Keyboard" size={16} className="mr-2" />
          Enter Code Manually
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-card-foreground">Manual Code Entry</h3>
        <Button variant="ghost" size="icon" onClick={onToggle}>
          <Icon name="X" size={16} />
        </Button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            label="Attendance Code"
            type="text"
            placeholder="Enter the code provided by your instructor"
            value={manualCode}
            onChange={(e) => {
              setManualCode(e?.target?.value?.toUpperCase());
              setError('');
            }}
            error={error}
            required
            className="font-mono"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Code format: Usually starts with class code (e.g., CS101ABC)
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button 
            type="submit" 
            loading={isSubmitting}
            disabled={!manualCode?.trim()}
            className="flex-1"
          >
            <Icon name="Check" size={16} className="mr-2" />
            Submit Code
          </Button>
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => {
              setManualCode('');
              setError('');
            }}
            disabled={isSubmitting}
          >
            <Icon name="RotateCcw" size={16} className="mr-2" />
            Clear
          </Button>
        </div>
      </form>
      {/* Help Section */}
      <div className="mt-4 p-3 bg-muted rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-card-foreground mb-1">Need help?</p>
            <ul className="text-muted-foreground space-y-1">
              <li>• Ask your instructor for the attendance code</li>
              <li>• Code is usually displayed on the classroom screen</li>
              <li>• Codes are case-insensitive and expire after 15 minutes</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Sample Codes for Demo */}
      <div className="mt-4 p-3 bg-warning/10 border border-warning rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="TestTube" size={16} className="text-warning mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-warning mb-1">Demo Codes (for testing):</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {['CS101ABC', 'CS201XYZ', 'CS301DEF']?.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setManualCode(code)}
                  className="px-2 py-1 bg-warning/20 text-warning text-xs rounded font-mono hover:bg-warning/30 transition-colors"
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManualCodeEntry;