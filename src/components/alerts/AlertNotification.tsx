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
      // Auto-acknowledge after 10 seconds
      setTimeout(() => acknowledgeAlert(alert.id), 1000);
    }, 10000);

    return () => clearTimeout(timer);
  }, [alert.id, acknowledgeAlert]);

  // const handleClose = () => {
  //   setOpen(false);
  //   acknowledgeAlert(alert.id);
  // };

  const handleView = () => {
    // Navigate to alert details
    console.log('View alert:', alert.id);
    setOpen(false);
  };

  return (
    <Snackbar
      open={open}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      sx={{ mt: 6 }}
    >
      <MuiAlert
        icon={<DirectionsCar />}
        severity={
          alert.severity === 'HIGH' ? 'error' :
          alert.severity === 'MEDIUM' ? 'warning' : 'info'
        }
        sx={{
          width: '100%',
          maxWidth: 350,
          alignItems: 'flex-start',
          '& .MuiAlert-message': { width: '100%' },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="subtitle2" fontWeight="bold">
              {alert.licensePlate}
            </Typography>
            <Typography variant="caption" display="block">
              {alert.vehicleMake} • {alert.alertType}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {alert.location}
            </Typography>
          </Box>
          <Button
            size="small"
            onClick={handleView}
            sx={{ ml: 1, minWidth: 'auto' }}
          >
            View
          </Button>
        </Box>
      </MuiAlert>
    </Snackbar>
  );
};

export default AlertNotification;