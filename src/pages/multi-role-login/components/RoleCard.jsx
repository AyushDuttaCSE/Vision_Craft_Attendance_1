import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoleCard = ({ role, icon, title, description, isSelected, onClick, features }) => {
  return (
    <div
      className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'border-primary bg-primary/5 shadow-md'
          : 'border-border bg-card hover:border-primary/50 hover:shadow-sm'
      }`}
      onClick={onClick}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3">
          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Icon name="Check" size={14} color="white" />
          </div>
        </div>
      )}
      {/* Icon */}
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
        isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
      }`}>
        <Icon name={icon} size={24} />
      </div>
      {/* Content */}
      <h3 className={`text-lg font-semibold mb-2 ${
        isSelected ? 'text-primary' : 'text-card-foreground'
      }`}>
        {title}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
        {description}
      </p>
      {/* Features */}
      <ul className="space-y-2">
        {features?.map((feature, index) => (
          <li key={index} className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="CheckCircle2" size={12} className="text-success flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      {/* Select Button */}
      <Button
        variant={isSelected ? "default" : "outline"}
        size="sm"
        fullWidth
        className="mt-4"
        onClick={(e) => {
          e?.stopPropagation();
          onClick();
        }}
      >
        {isSelected ? 'Selected' : 'Select Role'}
      </Button>
    </div>
  );
};

export default RoleCard;