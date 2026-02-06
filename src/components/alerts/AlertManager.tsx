// components/alerts/AlertManager.tsx
import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { useAlert } from '../context/AlertContext';
import AlertNotification from './AlertNotification';
import AlertModal from '../Modals/alerts/AlertModal';
import { HotlistAlert } from '../context/types/alerttypes';

const AlertManager: React.FC = () => {
  const { state } = useAlert();
  const [currentAlert, setCurrentAlert] = React.useState<HotlistAlert | null>(null);

  // Show modal for the latest high-severity alert
  useEffect(() => {
    const highSeverityAlerts = state.activeAlerts.filter(
      alert => alert.severity === 'HIGH' && alert.confidence > 80
    );

    if (highSeverityAlerts.length > 0 && !currentAlert) {
      setCurrentAlert(highSeverityAlerts[0]);
    }
  }, [state.activeAlerts, currentAlert]);

  const handleCloseModal = () => {
    setCurrentAlert(null);
  };

  return (
    <Box>
      {/* Show toast notifications for all alerts */}
      {state.activeAlerts.map(alert => (
        <AlertNotification key={alert.id} alert={alert} />
      ))}

      {/* Show modal for critical alerts */}
      {currentAlert && (
        <AlertModal
          alert={currentAlert}
          open={!!currentAlert}
          onClose={handleCloseModal}
          autoCloseDelay={15000}
        />
      )}
    </Box>
  );
};

export default AlertManager;