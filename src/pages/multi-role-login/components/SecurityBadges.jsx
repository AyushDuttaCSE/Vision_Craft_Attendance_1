import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const badges = [
    {
      icon: 'Shield',
      title: 'SSL Secured',
      description: '256-bit encryption'
    },
    {
      icon: 'Lock',
      title: 'FERPA Compliant',
      description: 'Educational privacy protected'
    },
    {
      icon: 'CheckCircle',
      title: 'SOC 2 Certified',
      description: 'Security audited'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'No data sharing'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {badges?.map((badge, index) => (
        <div
          key={index}
          className="flex flex-col items-center text-center p-4 bg-card border border-border rounded-lg"
        >
          <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center mb-2">
            <Icon name={badge?.icon} size={16} className="text-success" />
          </div>
          <h4 className="text-xs font-medium text-card-foreground mb-1">
            {badge?.title}
          </h4>
          <p className="text-xs text-muted-foreground">
            {badge?.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SecurityBadges;