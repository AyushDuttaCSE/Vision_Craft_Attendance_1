import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QuickActions = ({ onScanQR, onExportReport }) => {
  const navigate = useNavigate();

  const handleScanQR = () => {
    navigate('/qr-code-scanner');
  };

  const handleViewAnalytics = () => {
    navigate('/attendance-analytics');
  };

  const quickActionItems = [
     
    {
      title: 'Export Report',
      description: 'Download attendance history',
      icon: 'Download',
      color: 'outline',
      action: onExportReport
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickActionItems?.map((item, index) => (
          <Button
            key={index}
            variant={item?.color}
            onClick={item?.action}
            iconName={item?.icon}
            iconPosition="left"
            className="h-auto p-4 flex-col items-start text-left space-y-2"
          >
            <div className="w-full">
              <div className="font-medium">{item?.title}</div>
              <div className="text-xs opacity-80 mt-1">{item?.description}</div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;