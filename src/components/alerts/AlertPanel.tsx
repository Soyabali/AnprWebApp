// components/alerts/AlertPanel.tsx
import React, { useState } from 'react';
import {
  Box,
  Drawer,
  IconButton,
  Badge,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Chip,
  Button,
  Tooltip,
} from '@mui/material';
import {
  Notifications,
  Close,
  NotificationsActive,
  NotificationsOff,
  ClearAll,
} from '@mui/icons-material';
import { HotlistAlert } from '../context/types/alerttypes';
import { useAlert } from '../context/AlertContext';
import AlertModal from '../Modals/alerts/AlertModal';

const AlertPanel: React.FC = () => {
  const { state, acknowledgeAll } = useAlert();
  const [open, setOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<HotlistAlert | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const unreadCount = state.activeAlerts.length;

  const handleAlertClick = (alert: HotlistAlert) => {
    setSelectedAlert(alert);
  };

  const handlePlayAlertSound = () => {
    if (soundEnabled) {
      const audio = new Audio('/sounds/alert.mp3'); // Add alert sound file
      audio.play().catch(() => console.log('Audio play failed'));
    }
  };

  // Play sound when new alert arrives
  React.useEffect(() => {
    if (state.activeAlerts.length > 0 && soundEnabled) {
      handlePlayAlertSound();
    }
  }, [state.activeAlerts.length]);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'HIGH': return '🔴';
      case 'MEDIUM': return '🟡';
      case 'LOW': return '🔵';
      default: return '⚪';
    }
  };

  return (
    <>
      {/* Alert Bell Button */}
      <Tooltip title={`${unreadCount} unread alerts`}>
        <IconButton
          color="inherit"
          onClick={() => setOpen(true)}
          sx={{
            position: 'relative',
            animation: unreadCount > 0 ? 'bellRing 0.5s ease-in-out infinite alternate' : 'none',
            '@keyframes bellRing': {
              '0%': { transform: 'rotate(0deg)' },
              '25%': { transform: 'rotate(15deg)' },
              '50%': { transform: 'rotate(-15deg)' },
              '75%': { transform: 'rotate(10deg)' },
              '100%': { transform: 'rotate(-10deg)' },
            },
          }}
        >
          <Badge badgeContent={unreadCount} color="error">
            <Notifications  sx={{color:"#1976d2"}}/>
          </Badge>
        </IconButton>
      </Tooltip>

      {/* Alert Panel Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: { width: 400, maxWidth: '90vw' },
        }}
      >
        <Box sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Badge badgeContent={unreadCount} color="error">
                <Notifications sx={{ color: "#1976d2" }} />
              </Badge>
              <Typography variant="h6">Hotlist Alerts</Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title={soundEnabled ? "Mute sounds" : "Enable sounds"}>
                <IconButton size="small" onClick={() => setSoundEnabled(!soundEnabled)}>
                  {soundEnabled ? <NotificationsActive /> : <NotificationsOff />}
                </IconButton>
              </Tooltip>
              <Tooltip title="Clear all">
                <IconButton size="small" onClick={acknowledgeAll} disabled={unreadCount === 0}>
                  <ClearAll />
                </IconButton>
              </Tooltip>
              <IconButton size="small" onClick={() => setOpen(false)}>
                <Close />
              </IconButton>
            </Box>
          </Box>

          {/* Alert List */}
          <List sx={{ flex: 1, overflow: 'auto' }}>
            {state.activeAlerts.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Notifications sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                <Typography color="text.secondary">No active alerts</Typography>
              </Box>
            ) : (
              state.activeAlerts.map((alert) => (
                <ListItem
                  key={alert.id}
                  disablePadding
                  sx={{
                    mb: 1,
                    borderRadius: 1,
                    borderLeft: `4px solid ${
                      alert.severity === 'HIGH' ? '#d32f2f' :
                      alert.severity === 'MEDIUM' ? '#ed6c02' : '#0288d1'
                    }`,
                  }}
                >
                  <ListItemButton
                    onClick={() => handleAlertClick(alert)}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'action.hover',
                      },
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'transparent', fontSize: '1.5rem' }}>
                        {getSeverityIcon(alert.severity)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography fontWeight="bold" noWrap>
                          {alert.licensePlate}
                        </Typography>
                      }
                      secondary={
                        <Box>
                          <Typography variant="caption" display="block">
                            {alert.vehicleMake} • {alert.alertType}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(alert.timestamp).toLocaleTimeString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <Chip
                      label={`${alert.confidence}%`}
                      size="small"
                      color={alert.confidence > 90 ? 'error' : alert.confidence > 70 ? 'warning' : 'info'}
                    />
                  </ListItemButton>
                </ListItem>
              ))
            )}
          </List>

          {/* Footer */}
          <Box sx={{ pt: 2, borderTop: 1, borderColor: 'divider' }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={acknowledgeAll}
              disabled={unreadCount === 0}
              startIcon={<ClearAll />}
            >
              Acknowledge All ({unreadCount})
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* Alert Modal */}
      {selectedAlert && (
        <AlertModal
          alert={selectedAlert}
          open={!!selectedAlert}
          onClose={() => setSelectedAlert(null)}
        />
      )}
    </>
  );
};

export default AlertPanel;