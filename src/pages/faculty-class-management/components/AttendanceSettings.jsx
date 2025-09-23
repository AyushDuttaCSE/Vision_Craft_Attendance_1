// src/pages/faculty-class-management/components/AttendanceSettings.jsx

import React, { useState, useEffect } from 'react';
import api from '../../../utils/api';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const AttendanceSettings = ({ onClose }) => {
  const [settings, setSettings] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Fetch settings from the backend when the component loads
  useEffect(() => {
    const fetchSettings = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get('/faculty/settings');
        // Merge with defaults to ensure all fields are present
        setSettings({
          attendanceThreshold: 75,
          lateArrivalCutoff: 15,
          ...data,
        });
      } catch (error) {
        console.error("Failed to fetch settings", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleInputChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  // Save the updated settings to the backend
  const handleSave = async () => {
    try {
      await api.post('/faculty/settings', settings);
      onClose(); // Close the settings tab on successful save
    } catch (error) {
      console.error("Failed to save settings", error);
      // You could show an error toast here
    }
  };

  if (isLoading) return <p>Loading settings...</p>;

  // Your UI remains the same, but now uses the 'settings' state object
  return (
    <div className="bg-card border border-border rounded-lg">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold">Attendance Settings</h2>
          <Button variant="ghost" size="icon" onClick={onClose}><Icon name="X" /></Button>
        </div>

        {/* Settings Form */}
        <div className="p-6 space-y-4">
            <Input
              label="Minimum Attendance Threshold (%)"
              type="number"
              value={settings.attendanceThreshold || ''}
              onChange={(e) => handleInputChange('attendanceThreshold', parseInt(e.target.value))}
            />
            <Input
              label="Late Arrival Cutoff (minutes)"
              type="number"
              value={settings.lateArrivalCutoff || ''}
              onChange={(e) => handleInputChange('lateArrivalCutoff', parseInt(e.target.value))}
            />
            {/* ... add other settings inputs here, following the same pattern ... */}
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-border bg-muted">
            <Button onClick={handleSave} iconName="Save">Save Settings</Button>
        </div>
    </div>
  );
};

export default AttendanceSettings;