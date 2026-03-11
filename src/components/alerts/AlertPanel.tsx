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
  Divider,
  Card,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Notifications,
  Close,
  NotificationsActive,
  NotificationsOff,
  ClearAll,
  CloudOff,
  Delete,
  CheckCircle,
  Block,
  Refresh,
} from '@mui/icons-material';
import { HotlistAlert } from '../context/types/alerttypes';
import { useAlert } from '../context/AlertContext';
import AlertModal from '../Modals/alerts/AlertModal';

const AlertPanel: React.FC = () => {
  const { state, acknowledgeAll, wsConnected, deleteAlert, updateAlertStatus, fetchRecentAlerts, loadingAlerts, error } = useAlert();
  const [open, setOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<HotlistAlert | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [alertToDelete, setAlertToDelete] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const unreadCount = state.activeAlerts.length;

  const handleAlertClick = (alert: HotlistAlert) => {
    setSelectedAlert(alert);
  };

  const handleDeleteClick = (alertId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAlertToDelete(alertId);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!alertToDelete) return;
    
    try {
      setDeleteLoading(true);
      await deleteAlert(alertToDelete);
      setDeleteConfirmOpen(false);
      setAlertToDelete(null);
    } catch (error) {
      console.error('Failed to delete alert:', error);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleResolveAlert = async (alertId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await updateAlertStatus(alertId, 'resolved');
    } catch (error) {
      console.error('Failed to resolve alert:', error);
    }
  };

  const handleIgnoreAlert = async (alertId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await updateAlertStatus(alertId, 'ignored');
    } catch (error) {
      console.error('Failed to ignore alert:', error);
    }
  };

  const handleRefreshAlerts = async () => {
    try {
      await fetchRecentAlerts(20);
    } catch (error) {
      console.error('Failed to refresh alerts:', error);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#d32f2f';
      case 'error': return '#f57c00';
      case 'warning': return '#fbc02d';
      case 'info': return '#0288d1';
      default: return '#757575';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'error': return '🟠';
      case 'warning': return '🟡';
      case 'info': return '🔵';
      default: return '⚪';
    }
  };

  return (
    <>
      {/* Alert Bell Button */}
      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 1 }}>
        {!wsConnected && (
          <Tooltip title="WebSocket disconnected">
            <CircularProgress
              size={20}
              sx={{
                color: 'warning.main',
              }}
            />
          </Tooltip>
        )}
        <Tooltip title={`${unreadCount} unread alerts${!wsConnected ? ' - Disconnected' : ''}`}>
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
              <Notifications sx={{ color: '#1976d2' }} />
            </Badge>
          </IconButton>
        </Tooltip>
      </Box>

      {/* Alert Panel Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: { width: 450, maxWidth: '90vw' },
        }}
      >
        <Box sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Badge badgeContent={unreadCount} color="error">
                <Notifications sx={{ color: '#1976d2' }} />
              </Badge>
              <Box>
                <Typography variant="h6">Hotlist Alerts</Typography>
                {wsConnected ? (
                  <Typography variant="caption" color="success.main">
                    ● Connected
                  </Typography>
                ) : (
                  <Typography variant="caption" color="error">
                    ○ Disconnected
                  </Typography>
                )}
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title="Refresh alerts">
                <IconButton 
                  size="small" 
                  onClick={handleRefreshAlerts}
                  disabled={loadingAlerts}
                >
                  <Refresh />
                </IconButton>
              </Tooltip>
              <Tooltip title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}>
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

          <Divider sx={{ mb: 2 }} />

          {/* Loading indicator */}
          {loadingAlerts && (
            <LinearProgress sx={{ mb: 2 }} />
          )}

          {/* Connection Status */}
          {!wsConnected && (
            <Card
              variant="outlined"
              sx={{
                mb: 2,
                p: 1.5,
                bgcolor: 'rgba(244, 67, 54, 0.1)',
                borderColor: 'error.main',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CloudOff fontSize="small" color="error" />
                <Typography variant="caption" color="error">
                  WebSocket connection lost. Attempting to reconnect...
                </Typography>
              </Box>
            </Card>
          )}

          {/* Error message */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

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
                  key={alert.alert_id}
                  disablePadding
                  sx={{
                    mb: 1,
                    borderRadius: 1,
                    borderLeft: `4px solid ${getSeverityColor(alert.severity)}`,
                    bgcolor: 'action.hover',
                  }}
                >
                  <ListItemButton
                    onClick={() => handleAlertClick(alert)}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'action.selected',
                      },
                      pr: 0,
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          bgcolor: 'transparent',
                          fontSize: '1.5rem',
                          width: 40,
                          height: 40,
                        }}
                      >
                        {getSeverityIcon(alert.severity)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography fontWeight="bold" noWrap>
                          {alert.vehicle.plate_number}
                        </Typography>
                      }
                      secondary={
                        <Box>
                          <Typography variant="caption" display="block">
                            {alert.vehicle.make} • {alert.alert_type}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(alert.audit.created_at).toLocaleTimeString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <Chip
                      label={`${Math.round(alert.vehicle.confidence * 100)}%`}
                      size="small"
                      color={
                        alert.vehicle.confidence > 0.9
                          ? 'success'
                          : alert.vehicle.confidence > 0.7
                          ? 'warning'
                          : 'error'
                      }
                      sx={{ mr: 1 }}
                    />
                  </ListItemButton>
                  {/* Alert Actions */}
                  <Box sx={{ display: 'flex', gap: 0.5, pr: 1 }}>
                    <Tooltip title="Resolve">
                      <IconButton
                        size="small"
                        onClick={(e) => handleResolveAlert(alert.alert_id, e)}
                      >
                        <CheckCircle fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Ignore">
                      <IconButton
                        size="small"
                        onClick={(e) => handleIgnoreAlert(alert.alert_id, e)}
                      >
                        <Block fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        onClick={(e) => handleDeleteClick(alert.alert_id, e)}
                      >
                        <Delete fontSize="small" color="error" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </ListItem>
              ))
            )}
          </List>

          {/* Footer */}
          <Box sx={{ pt: 2, borderTop: 1, borderColor: 'divider' }}>
            <Button
              fullWidth
              variant="contained"
              onClick={acknowledgeAll}
              disabled={unreadCount === 0}
              startIcon={<ClearAll />}
            >
              Acknowledge All ({unreadCount})
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Delete Alert</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this alert? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)} disabled={deleteLoading}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            disabled={deleteLoading}
          >
            {deleteLoading ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>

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