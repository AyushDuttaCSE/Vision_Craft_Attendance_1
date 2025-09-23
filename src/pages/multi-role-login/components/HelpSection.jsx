import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HelpSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const helpItems = [
    {
      title: 'System Requirements',
      content: 'Modern web browser with camera access for QR scanning. Chrome, Firefox, Safari, or Edge recommended.'
    },
    {
      title: 'First Time Login',
      content: 'Use your institutional email and temporary password provided by your administrator. You will be prompted to change it on first login.'
    },
    {
      title: 'Forgot Password',
      content: 'Click "Forgot password?" link and enter your email. Check your inbox for reset instructions.'
    },
    {
      title: 'Technical Support',
      content: 'Contact IT Help Desk at support@college.edu or call (555) 123-4567 for technical assistance.'
    }
  ];

  return (
    <div className="mt-8">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsExpanded(!isExpanded)}
        iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
        iconPosition="right"
        className="w-full justify-between"
      >
        Need Help?
      </Button>
      {isExpanded && (
        <div className="mt-4 space-y-3 animate-fade-in">
          {helpItems?.map((item, index) => (
            <div key={index} className="p-4 bg-card border border-border rounded-lg">
              <h4 className="text-sm font-medium text-card-foreground mb-2 flex items-center space-x-2">
                <Icon name="HelpCircle" size={14} className="text-primary" />
                <span>{item?.title}</span>
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item?.content}
              </p>
            </div>
          ))}

          {/* Contact Options */}
          <div className="flex items-center justify-center space-x-4 pt-4 border-t border-border">
            <Button variant="ghost" size="sm" iconName="Mail" iconPosition="left">
              Email Support
            </Button>
            <Button variant="ghost" size="sm" iconName="Phone" iconPosition="left">
              Call Help Desk
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HelpSection;