// components/alerts/AlertNotification.tsx
import React, { useEffect, useState } from 'react';
import {
  Snackbar,
  Alert as MuiAlert,
  Box,
  Typography,
  Button,
} from '@mui/material';
import { DirectionsCar } from '@mui/icons-material';
import { HotlistAlert } from '../context/types/alerttypes';
import { useAlert } from '../context/AlertContext';

interface AlertNotificationProps {
  alert: HotlistAlert;
}

const AlertNotification: React.FC<AlertNotificationProps> = ({ alert }) => {
  const [open, setOpen] = useState(true);
  const { acknowledgeAlert } = useAlert();

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(false);
      // Auto-acknowledge after delay
      setTimeout(() => acknowledgeAlert(alert.alert_id), 1000);
    }, 8000);

    return () => clearTimeout(timer);
  }, [alert.alert_id, acknowledgeAlert]);

  const handleView = () => {
    console.log('View alert:', alert.alert_id);
    setOpen(false);
  };

  const getSeverity = () => {
    switch (alert.severity) {
      case 'critical': return 'error';
      case 'error': return 'error';
      case 'warning': return 'warning';
      default: return 'info';
    }
  };

  return (
    <Snackbar
      open={open}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      sx={{ mt: 6 }}
    >
      <MuiAlert
        icon={<DirectionsCar />}
        severity={getSeverity()}
        sx={{
          width: '100%',
          maxWidth: 380,
          alignItems: 'flex-start',
          '& .MuiAlert-message': { width: '100%' },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="subtitle2" fontWeight="bold">
              {alert.vehicle.plate_number}
            </Typography>
            <Typography variant="caption" display="block">
              {alert.vehicle.make} • {alert.alert_type}
            </Typography>
            <Typography variant="caption" color="inherit">
              {alert.camera.location_name}
            </Typography>
          </Box>
          <Button
            size="small"
            onClick={handleView}
            sx={{ ml: 1, minWidth: 'auto', color: 'inherit' }}
          >
            View
          </Button>
        </Box>
      </MuiAlert>
    </Snackbar>
  );
};

export default AlertNotification;