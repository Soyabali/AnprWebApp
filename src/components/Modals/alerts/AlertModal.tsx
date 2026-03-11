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
  Card,
  CardContent,
  Alert,
  Paper,
} from '@mui/material';
import {
  Close,
  Warning,
  DirectionsCar,
  LocationOn,
  CameraAlt,
  ErrorOutline,
  CheckCircle,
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
      case 'critical': return '#d32f2f';
      case 'error': return '#f57c00';
      case 'warning': return '#fbc02d';
      case 'info': return '#0288d1';
      default: return '#666';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <ErrorOutline sx={{ fontSize: 24 }} />;
      case 'error': return <Warning sx={{ fontSize: 24 }} />;
      case 'warning': return <Warning sx={{ fontSize: 24 }} />;
      case 'info': return <CheckCircle sx={{ fontSize: 24 }} />;
      default: return <Warning sx={{ fontSize: 24 }} />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'acknowledged': return '✓';
      case 'resolved': return '✓✓';
      default: return '•';
    }
  };

  const handleAcknowledge = () => {
    acknowledgeAlert(alert.alert_id);
    onClose();
  };

  useEffect(() => {
    if (open && autoCloseDelay > 0) {
      const interval = 100;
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
      setProgress(100);
    }
  };

  const handleMouseLeave = () => {
    // Resume timer if needed
  };

  const confidencePercentage = Math.round(alert.vehicle.confidence * 100);

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="alert-modal-title"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(4px)',
      }}
    >
      <Box
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        sx={{
          width: '100%',
          maxWidth: '600px',
          maxHeight: '90vh',
          overflow: 'auto',
          bgcolor: 'background.paper',
          borderRadius: 2,
          boxShadow: `0 0 30px 0 rgba(${getSeverityColor(alert.severity) === '#d32f2f' ? '211, 47, 47' : '245, 124, 0'}, 0.3)`,
          borderTop: `5px solid ${getSeverityColor(alert.severity)}`,
          animation: alert.severity === 'critical' ? 'pulse 1.5s infinite' : 'none',
          '@keyframes pulse': {
            '0%': { 
              boxShadow: `0 0 20px 0 rgba(211, 47, 47, 0.4)` 
            },
            '50%': { 
              boxShadow: `0 0 30px 5px rgba(211, 47, 47, 0.2)` 
            },
            '100%': { 
              boxShadow: `0 0 20px 0 rgba(211, 47, 47, 0.4)` 
            },
          },
        }}
      >
        {/* Auto-close progress */}
        {autoCloseDelay > 0 && (
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 4,
              backgroundColor: 'rgba(0,0,0,0.1)',
              '& .MuiLinearProgress-bar': {
                backgroundColor: getSeverityColor(alert.severity),
                transition: 'width 100ms linear',
              },
            }}
          />
        )}

        <Box sx={{ p: 3 }}>
          {/* Severity Alert Banner */}
          <Alert
            severity={alert.severity === 'critical' ? 'error' : alert.severity === 'error' ? 'error' : alert.severity === 'warning' ? 'warning' : 'info'}
            icon={getSeverityIcon(alert.severity)}
            sx={{
              mb: 3,
              fontSize: '1rem',
              fontWeight: 600,
              letterSpacing: 0.5,
            }}
          >
            {alert.title}
          </Alert>

          {/* Header with Close Button */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar
                sx={{
                  bgcolor: getSeverityColor(alert.severity),
                  width: 56,
                  height: 56,
                }}
              >
                <DirectionsCar />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight="bold">
                  {alert.vehicle.plate_number}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Alert ID: {alert.alert_id}
                </Typography>
              </Box>
            </Box>
            <IconButton onClick={onClose} size="small" sx={{ mt: -1 }}>
              <Close />
            </IconButton>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Vehicle Information */}
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
            Vehicle Information
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
            <Paper elevation={0} sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Make & Model
              </Typography>
              <Typography variant="body1" fontWeight="600">
                {alert.vehicle.make} {alert.vehicle.model}
              </Typography>
            </Paper>
            <Paper elevation={0} sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Type
              </Typography>
              <Typography variant="body1" fontWeight="600">
                {alert.vehicle.type}
              </Typography>
            </Paper>
            <Paper elevation={0} sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Color
              </Typography>
              <Typography variant="body1" fontWeight="600">
                {alert.vehicle.color || 'Not Available'}
              </Typography>
            </Paper>
            <Paper elevation={0} sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Confidence Score
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <Chip
                  label={`${confidencePercentage}%`}
                  color={confidencePercentage > 90 ? 'success' : confidencePercentage > 70 ? 'warning' : 'error'}
                  size="small"
                />
                <LinearProgress
                  variant="determinate"
                  value={confidencePercentage}
                  sx={{
                    flex: 1,
                    height: 6,
                    borderRadius: 1,
                    backgroundColor: 'action.disabled',
                    '& .MuiLinearProgress-bar': {
                      backgroundColor:
                        confidencePercentage > 90
                          ? '#4caf50'
                          : confidencePercentage > 70
                          ? '#ff9800'
                          : '#f44336',
                    },
                  }}
                />
              </Box>
            </Paper>
          </Box>

          {/* Camera & Location Information */}
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
            Detection Details
          </Typography>
          <Stack spacing={2} sx={{ mb: 3 }}>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
              <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <CameraAlt color="primary" sx={{ mt: 0.5 }} />
                  <Box flex={1}>
                    <Typography variant="caption" color="text.secondary">
                      Camera
                    </Typography>
                    <Typography variant="body2" fontWeight="600">
                      {alert.camera.camera_id}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      at {alert.camera.site_name}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
              <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <LocationOn color="primary" sx={{ mt: 0.5 }} />
                  <Box flex={1}>
                    <Typography variant="caption" color="text.secondary">
                      Location
                    </Typography>
                    <Typography variant="body2" fontWeight="600">
                      {alert.camera.location_name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Zone: {alert.camera.location_id}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Stack>

          {/* Alert Details */}
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
            Alert Details
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
            <Paper elevation={0} sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Alert Type
              </Typography>
              <Typography variant="body2" fontWeight="600" sx={{ textTransform: 'capitalize' }}>
                {alert.alert_type}
              </Typography>
            </Paper>
            <Paper elevation={0} sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Status
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <Typography variant="body2" fontWeight="600" sx={{ textTransform: 'capitalize' }}>
                  {alert.status}
                </Typography>
                <Typography>{getStatusIcon(alert.status)}</Typography>
              </Box>
            </Paper>
          </Box>

          {alert.description && (
            <>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Description
              </Typography>
              <Paper elevation={0} sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 1, mb: 3 }}>
                <Typography variant="body2">{alert.description}</Typography>
              </Paper>
            </>
          )}

          {/* Timestamp */}
          <Box sx={{ bgcolor: 'action.hover', p: 1.5, borderRadius: 1, mb: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Detected: {new Date(alert.audit.created_at).toLocaleString()}
            </Typography>
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              color={alert.severity === 'critical' ? 'error' : 'primary'}
              sx={{ flex: '1 1 auto', minWidth: '100px' }}
              onClick={() => {
                // Acknowledge via API will be handled by parent
                console.log('Acknowledge:', alert.alert_id);
              }}
              startIcon={<CheckCircle />}
            >
              Acknowledge
            </Button>
            <Button
              variant="outlined"
              color="success"
              sx={{ flex: '1 1 auto', minWidth: '100px' }}
              onClick={() => {
                console.log('Resolve:', alert.alert_id);
              }}
            >
              Resolve
            </Button>
            <Button
              variant="outlined"
              color="warning"
              sx={{ flex: '1 1 auto', minWidth: '100px' }}
              onClick={() => {
                console.log('Ignore:', alert.alert_id);
              }}
            >
              Ignore
            </Button>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default AlertModal;