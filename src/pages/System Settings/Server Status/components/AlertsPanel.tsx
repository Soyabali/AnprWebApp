// components/AlertsPanel.tsx
import React, { useState } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Grid,
    Chip,
    Button,
    IconButton,
    Tooltip,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Switch,
    FormControlLabel,
    Checkbox,
    // Alert as MuiAlert,
    Badge,
    Tabs,
    Tab
} from '@mui/material';
import {
    Edit,
    Delete,
    Notifications,
    NotificationsActive,
    Warning,
    Error,
    Info,
    CheckCircle,
    ClearAll,
    Settings,
} from '@mui/icons-material';
import { AlertType } from '../types/types';

interface AlertsPanelProps {
    alerts: AlertType[];
    onAlertsChange: (alerts: AlertType[]) => void;
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts, onAlertsChange }) => {
    const [activeTab, setActiveTab] = useState(0);
    const [selectedAlerts, setSelectedAlerts] = useState<string[]>([]);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingAlert, setEditingAlert] = useState<AlertType | null>(null);

    const getSeverityIcon = (severity: AlertType['severity']) => {
        switch (severity) {
            case 'critical': return <Error />;
            case 'warning': return <Warning />;
            case 'info': return <Info />;
            default: return <Notifications />;
        }
    };

    const getSeverityColor = (severity: AlertType['severity']) => {
        switch (severity) {
            case 'critical': return 'error';
            case 'warning': return 'warning';
            case 'info': return 'info';
            default: return 'default';
        }
    };

    const formatTime = (date: Date) => {
        const now = new Date();
        const alertTime = new Date(date);
        const diffMs = now.getTime() - alertTime.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        return `${diffDays}d ago`;
    };

    const handleAcknowledgeAlert = (alertId: string) => {
        const updatedAlerts = alerts.map(alert =>
            alert.id === alertId ? { ...alert, acknowledged: true } : alert
        );
        onAlertsChange(updatedAlerts);
    };

    const handleAcknowledgeSelected = () => {
        const updatedAlerts = alerts.map(alert =>
            selectedAlerts.includes(alert.id) ? { ...alert, acknowledged: true } : alert
        );
        onAlertsChange(updatedAlerts);
        setSelectedAlerts([]);
    };

    const handleDeleteAlert = (alertId: string) => {
        onAlertsChange(alerts.filter(alert => alert.id !== alertId));
    };

    const handleSelectAll = () => {
        if (selectedAlerts.length === filteredAlerts.length) {
            setSelectedAlerts([]);
        } else {
            setSelectedAlerts(filteredAlerts.map(alert => alert.id));
        }
    };

    const handleSelectAlert = (alertId: string) => {
        setSelectedAlerts(prev =>
            prev.includes(alertId)
                ? prev.filter(id => id !== alertId)
                : [...prev, alertId]
        );
    };

    const filteredAlerts = alerts.filter(alert => {
        if (activeTab === 0) return !alert.acknowledged; // Active
        if (activeTab === 1) return alert.acknowledged; // Acknowledged
        if (activeTab === 2) return alert.severity === 'critical'; // Critical
        if (activeTab === 3) return alert.severity === 'warning'; // Warning
        return true; // All
    });

    const activeAlerts = alerts.filter(a => !a.acknowledged);
    const criticalAlerts = activeAlerts.filter(a => a.severity === 'critical');
    const warningAlerts = activeAlerts.filter(a => a.severity === 'warning');

    return (
        <Box>
            {/* Alert Summary */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 3 }}>
                    <Card sx={{ bgcolor: 'error.light', color: 'error.contrastText' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Error sx={{ fontSize: 40 }} />
                                <Box>
                                    <Typography variant="h4">
                                        {criticalAlerts.length}
                                    </Typography>
                                    <Typography variant="body2">
                                        Critical Alerts
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 3 }}>
                    <Card sx={{ bgcolor: 'warning.light', color: 'warning.contrastText' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Warning sx={{ fontSize: 40 }} />
                                <Box>
                                    <Typography variant="h4">
                                        {warningAlerts.length}
                                    </Typography>
                                    <Typography variant="body2">
                                        Warning Alerts
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 3 }}>
                    <Card sx={{ bgcolor: 'info.light', color: 'info.contrastText' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Info sx={{ fontSize: 40 }} />
                                <Box>
                                    <Typography variant="h4">
                                        {activeAlerts.length}
                                    </Typography>
                                    <Typography variant="body2">
                                        Total Active
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 3 }}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <CheckCircle sx={{ fontSize: 40, color: 'success.main' }} />
                                <Box>
                                    <Typography variant="h4" color="success.main">
                                        {alerts.filter(a => a.autoResolved).length}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Auto-Resolved
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Alert Actions Bar */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                    <Tab label="Active" icon={<Badge badgeContent={activeAlerts.length} color="error"><Notifications /></Badge>} />
                    <Tab label="Acknowledged" icon={<NotificationsActive />} />
                    <Tab label="Critical" icon={<Badge badgeContent={criticalAlerts.length} color="error"><Error /></Badge>} />
                    <Tab label="Warning" icon={<Badge badgeContent={warningAlerts.length} color="warning"><Warning /></Badge>} />
                    <Tab label="All" />
                </Tabs>
                
                <Box sx={{ display: 'flex', gap: 1 }}>
                    {selectedAlerts.length > 0 && (
                        <>
                            <Button
                                variant="contained"
                                color="primary"
                                startIcon={<CheckCircle />}
                                onClick={handleAcknowledgeSelected}
                            >
                                Acknowledge ({selectedAlerts.length})
                            </Button>
                            <Button
                                variant="outlined"
                                color="error"
                                startIcon={<Delete />}
                                onClick={() => {
                                    onAlertsChange(alerts.filter(alert => !selectedAlerts.includes(alert.id)));
                                    setSelectedAlerts([]);
                                }}
                            >
                                Delete
                            </Button>
                        </>
                    )}
                    <Button
                        variant="outlined"
                        startIcon={<ClearAll />}
                        onClick={() => {
                            onAlertsChange(alerts.map(alert => ({ ...alert, acknowledged: true })));
                            setSelectedAlerts([]);
                        }}
                    >
                        Acknowledge All
                    </Button>
                </Box>
            </Box>

            {/* Alerts Table */}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell padding="checkbox">
                                <Checkbox
                                    indeterminate={selectedAlerts.length > 0 && selectedAlerts.length < filteredAlerts.length}
                                    checked={filteredAlerts.length > 0 && selectedAlerts.length === filteredAlerts.length}
                                    onChange={handleSelectAll}
                                />
                            </TableCell>
                            <TableCell>Severity</TableCell>
                            <TableCell>Message</TableCell>
                            <TableCell>Source</TableCell>
                            <TableCell>Time</TableCell>
                            <TableCell>Duration</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredAlerts.map((alert) => (
                            <TableRow 
                                key={alert.id}
                                hover
                                selected={selectedAlerts.includes(alert.id)}
                                sx={{
                                    borderLeft: `4px solid ${getSeverityColor(alert.severity)}`
                                }}
                            >
                                <TableCell padding="checkbox">
                                    <Checkbox
                                        checked={selectedAlerts.includes(alert.id)}
                                        onChange={() => handleSelectAlert(alert.id)}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        icon={getSeverityIcon(alert.severity)}
                                        label={alert.severity}
                                        color={getSeverityColor(alert.severity)}
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" fontWeight="medium">
                                        {alert.message}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" color="text.secondary">
                                        {alert.source}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">
                                        {formatTime(alert.timestamp)}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {new Date(alert.timestamp).toLocaleString()}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    {alert.duration ? (
                                        <Typography variant="body2">
                                            {Math.floor(alert.duration / 60)}m {alert.duration % 60}s
                                        </Typography>
                                    ) : 'N/A'}
                                </TableCell>
                                <TableCell>
                                    {alert.acknowledged ? (
                                        <Chip label="Acknowledged" color="success" size="small" />
                                    ) : alert.autoResolved ? (
                                        <Chip label="Auto-Resolved" color="info" size="small" />
                                    ) : (
                                        <Chip label="Active" color="warning" size="small" />
                                    )}
                                </TableCell>
                                <TableCell align="right">
                                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                                        {!alert.acknowledged && (
                                            <Tooltip title="Acknowledge">
                                                <IconButton
                                                    size="small"
                                                    color="success"
                                                    onClick={() => handleAcknowledgeAlert(alert.id)}
                                                >
                                                    <CheckCircle fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        )}
                                        <Tooltip title="Delete">
                                            <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() => handleDeleteAlert(alert.id)}
                                            >
                                                <Delete fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {filteredAlerts.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <CheckCircle sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>
                        No {activeTab === 0 ? 'active' : activeTab === 1 ? 'acknowledged' : ''} alerts
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Everything is running smoothly
                    </Typography>
                </Box>
            )}

            {/* Alert Settings */}
            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Settings /> Alert Settings
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid  size={{ xs: 12, md: 6 }}>
                            <FormControlLabel
                                control={<Switch defaultChecked />}
                                label="Enable email notifications"
                            />
                            <FormControlLabel
                                control={<Switch defaultChecked />}
                                label="Enable Slack notifications"
                            />
                            <FormControlLabel
                                control={<Switch />}
                                label="Enable SMS notifications (Critical only)"
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                                <InputLabel>Alert Thresholds</InputLabel>
                                <Select defaultValue="medium" label="Alert Thresholds">
                                    <MenuItem value="low">Low (Conservative)</MenuItem>
                                    <MenuItem value="medium">Medium (Recommended)</MenuItem>
                                    <MenuItem value="high">High (Aggressive)</MenuItem>
                                </Select>
                            </FormControl>
                            <Button variant="outlined" startIcon={<Edit />}>
                                Configure Alert Rules
                            </Button>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
};

export default AlertsPanel;