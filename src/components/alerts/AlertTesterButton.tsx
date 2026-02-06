// components/development/AlertTesterButton.tsx
import React from 'react';
import { Fab, Tooltip } from '@mui/material';
import { BugReport } from '@mui/icons-material';
import { useAlert } from '../context/AlertContext';

const AlertTesterButton: React.FC = () => {
  const { addAlert } = useAlert();

  const generateTestAlert = () => {
    const testAlert = {
      id: `test-${Date.now()}`,
      licensePlate: `TEST-${Math.floor(Math.random() * 1000)}`,
      vehicleMake: 'Toyota',
      vehicleModel: 'Camry',
      vehicleColor: 'Red',
      alertType: 'STOLEN' as const,
      confidence: 95,
      location: 'Main Street Intersection',
      cameraId: 'CAM-001',
      timestamp: new Date(),
      severity: 'HIGH' as const,
      description: 'Test alert for development',
    };
    
    addAlert(testAlert);
  };

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <Tooltip title="Generate Test Alert (Dev Only)">
      <Fab
        color="secondary"
        aria-label="test alert"
        onClick={generateTestAlert}
        sx={{
          position: 'fixed',
          bottom: 80,
          right: 20,
          zIndex: 1000,
        }}
      >
        <BugReport />
      </Fab>
    </Tooltip>
  );
};

export default AlertTesterButton;