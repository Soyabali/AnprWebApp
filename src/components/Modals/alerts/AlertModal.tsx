// components/alerts/AlertModal.tsx
import React, { useEffect, useState } from 'react';
import {
  Modal,
  Box,
  Typography,
  Button,
  Chip,
  Avatar,
  IconButton,
  LinearProgress,
  Divider,
  Stack,
} from '@mui/material';
import {
  Close,
  Warning,
  Notifications,
  LocationOn,
} from '@mui/icons-material';
import { HotlistAlert } from '../../context/types/alerttypes';
import { useAlert } from '../../context/AlertContext';

interface AlertModalProps {
  alert: HotlistAlert;
  open: boolean;
  onClose: () => void;
  autoCloseDelay?: number; // Auto close after X ms
}

const AlertModal: React.FC<AlertModalProps> = ({
  alert,
  open,
  onClose,
  autoCloseDelay = 10000,
}) => {
  const { acknowledgeAlert } = useAlert();
  const [progress, setProgress] = useState(100);
  const [autoCloseTimer, setAutoCloseTimer] = useState<NodeJS.Timeout | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'HIGH': return '#d32f2f';
      case 'MEDIUM': return '#ed6c02';
      case 'LOW': return '#0288d1';
      default: return '#666';
    }
  };

  const getAlertIcon = (alertType: string) => {
    switch (alertType) {
      case 'STOLEN': return '🚨';
      case 'WANTED': return '🚔';
      case 'SUSPICIOUS': return '👁️';
      default: return '⚠️';
    }
  };

  const handleAcknowledge = () => {
    acknowledgeAlert(alert.id);
    onClose();
  };

  useEffect(() => {
    if (open && autoCloseDelay > 0) {
      const interval = 100; // Update every 100ms for smooth progress
      const steps = autoCloseDelay / interval;
      const decrement = 100 / steps;

      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev <= 0) {
            clearInterval(timer);
            handleAcknowledge();
            return 0;
          }
          return prev - decrement;
        });
      }, interval);

      setAutoCloseTimer(timer);

      return () => {
        if (timer) clearInterval(timer);
      };
    }
  }, [open, autoCloseDelay]);

  const handleMouseEnter = () => {
    if (autoCloseTimer) {
      clearInterval(autoCloseTimer);
      setAutoCloseTimer(null);
    }
  };

  const handleMouseLeave = () => {
    if (autoCloseDelay > 0 && !autoCloseTimer) {
      setProgress(100);
      // Restart timer logic here
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="alert-modal-title"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        sx={{
          width: 400,
          maxWidth: '90vw',
          bgcolor: 'background.paper',
          borderRadius: 2,
          boxShadow: 24,
          p: 3,
          borderLeft: `6px solid ${getSeverityColor(alert.severity)}`,
          animation: 'pulse 2s infinite',
          '@keyframes pulse': {
            '0%': { boxShadow: '0 0 0 0 rgba(211, 47, 47, 0.4)' },
            '70%': { boxShadow: '0 0 0 10px rgba(211, 47, 47, 0)' },
            '100%': { boxShadow: '0 0 0 0 rgba(211, 47, 47, 0)' },
          },
        }}
      >
        {/* Auto-close progress */}
        {autoCloseDelay > 0 && (
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 3,
              mb: 2,
              borderRadius: 1,
              backgroundColor: 'rgba(0,0,0,0.1)',
              '& .MuiLinearProgress-bar': {
                backgroundColor: getSeverityColor(alert.severity),
              },
            }}
          />
        )}

        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ bgcolor: getSeverityColor(alert.severity) }}>
              {getAlertIcon(alert.alertType)}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight="bold">
                Hotlist Vehicle Detected
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {new Date(alert.timestamp).toLocaleTimeString()}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Alert Details */}
        <Stack spacing={2}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              License Plate
            </Typography>
            <Typography variant="h4" fontWeight="bold" color={getSeverityColor(alert.severity)}>
              {alert.licensePlate}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Vehicle
              </Typography>
              <Typography>
                {alert.vehicleColor} {alert.vehicleMake} {alert.vehicleModel}
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Confidence
              </Typography>
              <Chip
                label={`${alert.confidence}%`}
                size="small"
                color={alert.confidence > 90 ? 'error' : alert.confidence > 70 ? 'warning' : 'info'}
                variant="outlined"
              />
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocationOn fontSize="small" color="action" />
            <Typography variant="body2">{alert.location}</Typography>
            <Typography variant="caption" color="text.secondary">
              (Cam: {alert.cameraId})
            </Typography>
          </Box>

          {alert.description && (
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Description
              </Typography>
              <Typography variant="body2">{alert.description}</Typography>
            </Box>
          )}

          <Chip
            icon={<Warning />}
            label={alert.alertType.replace('_', ' ')}
            color="error"
            variant="filled"
            sx={{ alignSelf: 'flex-start' }}
          />
        </Stack>

        {/* Actions */}
        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <Button
            variant="contained"
            color="error"
            fullWidth
            onClick={handleAcknowledge}
            startIcon={<Notifications />}
          >
            Acknowledge
          </Button>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => {
              // Navigate to vehicle details or camera feed
              console.log('View details for', alert.licensePlate);
              onClose();
            }}
          >
            View Details
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default AlertModal;