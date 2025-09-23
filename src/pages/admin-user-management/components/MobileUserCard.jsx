import React from 'react';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MobileUserCard = ({ user, isSelected, onSelect, onUserAction }) => {
  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-success text-success-foreground', label: 'Active' },
      inactive: { color: 'bg-muted text-muted-foreground', label: 'Inactive' },
      suspended: { color: 'bg-error text-error-foreground', label: 'Suspended' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.inactive;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const getRoleBadge = (role) => {
    const roleConfig = {
      admin: { color: 'bg-primary text-primary-foreground', icon: 'Shield' },
      faculty: { color: 'bg-accent text-accent-foreground', icon: 'GraduationCap' },
      student: { color: 'bg-secondary text-secondary-foreground', icon: 'User' }
    };
    
    const config = roleConfig?.[role] || roleConfig?.student;
    return (
      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{role}</span>
      </div>
    );
  };

  const formatLastActivity = (date) => {
    const now = new Date();
    const activityDate = new Date(date);
    const diffInHours = Math.floor((now - activityDate) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return activityDate?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      {/* Header with selection and avatar */}
      <div className="flex items-center space-x-3">
        <Checkbox
          checked={isSelected}
          onChange={(e) => onSelect(user?.id, e?.target?.checked)}
        />
        <Image
          src={user?.avatar}
          alt={user?.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-card-foreground truncate">{user?.name}</h3>
          <p className="text-sm text-muted-foreground truncate">{user?.email}</p>
          <p className="text-xs text-muted-foreground">ID: {user?.userId}</p>
        </div>
      </div>
      {/* Role and Status */}
      <div className="flex items-center justify-between">
        {getRoleBadge(user?.role)}
        {getStatusBadge(user?.status)}
      </div>
      {/* Department and Last Activity */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Icon name="Building" size={14} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{user?.department}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={14} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Last active: {formatLastActivity(user?.lastActivity)}
          </span>
        </div>
      </div>
      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onUserAction('view', user)}
            iconName="Eye"
            iconPosition="left"
          >
            View
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onUserAction('edit', user)}
            iconName="Edit"
            iconPosition="left"
          >
            Edit
          </Button>
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onUserAction('resetPassword', user)}
          >
            <Icon name="Key" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onUserAction('delete', user)}
            className="text-error hover:text-error"
          >
            <Icon name="Trash2" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MobileUserCard;