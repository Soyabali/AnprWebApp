// components/HealthChecksPanel.tsx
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
    LinearProgress,
    Tooltip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    SelectChangeEvent,
} from '@mui/material';
import {
  Add,
  Edit,
  Refresh,
  CheckCircle,
  Error,
  Warning,
  Http,
  Lan,
  Security,
  Dataset,
  NetworkCheck
} from "@mui/icons-material";

import { HealthCheck } from '../types/types';

interface HealthChecksPanelProps {
    healthChecks: HealthCheck[];
}

const HealthChecksPanel: React.FC<HealthChecksPanelProps> = ({ healthChecks }) => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingCheck, setEditingCheck] = useState<HealthCheck | null>(null);
    const [newCheck, setNewCheck] = useState<Partial<HealthCheck>>({
        name: '',
        type: 'http',
        target: '',
        interval: 30,
        timeout: 5,
        status: 'up'
    });

    const getCheckIcon = (type: HealthCheck['type']) => {
        switch (type) {
            case 'http': return <Http />;
            case 'tcp': return <Lan />;
            case 'ping': return <NetworkCheck />;
            case 'ssl': return <Security />;
            case 'database': return <Dataset />;
            default: return <CheckCircle />;
        }
    };

    const getStatusColor = (status: HealthCheck['status']) => {
        switch (status) {
            case 'up': return 'success';
            case 'warning': return 'warning';
            case 'down': return 'error';
            default: return 'default';
        }
    };

    const getStatusIcon = (status: HealthCheck['status']) => {
        switch (status) {
            case 'up': return <CheckCircle />;
            case 'warning': return <Warning />;
            case 'down': return <Error />;
            default: return <CheckCircle />;
        }
    };

    const formatTime = (date: Date) => {
        return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleRunCheck = (checkId: string) => {
        console.log('Running check:', checkId);
        // Implement API call to run health check
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">
                    Health Checks
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setIsDialogOpen(true)}
                >
                    Add Check
                </Button>
            </Box>

            <Grid container spacing={3}>
                {/* Health Check Cards */}
                {healthChecks.map((check) => (
                    <Grid  size={{ xs: 12, md: 6, lg: 4 }} key={check.id}>
                        <Card>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        {getCheckIcon(check.type)}
                                        <Box>
                                            <Typography variant="h6">
                                                {check.name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {check.type.toUpperCase()} Check
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Chip
                                        icon={getStatusIcon(check.status)}
                                        label={check.status}
                                        color={getStatusColor(check.status)}
                                        size="small"
                                    />
                                </Box>

                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {check.target}
                                </Typography>

                                <Grid container spacing={1} sx={{ mb: 2 }}>
                                    <Grid size={{ xs: 6 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Interval
                                        </Typography>
                                        <Typography variant="body2">
                                            {check.interval}s
                                        </Typography>
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Timeout
                                        </Typography>
                                        <Typography variant="body2">
                                            {check.timeout}s
                                        </Typography>
                                    </Grid>
                                </Grid>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Last check: {formatTime(check.lastCheck)}
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <Tooltip title="Run Now">
                                            <IconButton size="small" onClick={() => handleRunCheck(check.id)}>
                                                <Refresh fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Edit">
                                            <IconButton size="small" onClick={() => {
                                                setEditingCheck(check);
                                                setIsDialogOpen(true);
                                            }}>
                                                <Edit fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </Box>

                                {check.responseTime && (
                                    <Box sx={{ mt: 1 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Response Time
                                        </Typography>
                                        <LinearProgress
                                            variant="determinate"
                                            value={Math.min(check.responseTime / 1000 * 100, 100)}
                                            color={check.responseTime > 500 ? 'warning' : 'success'}
                                            sx={{ height: 4, borderRadius: 2 }}
                                        />
                                        <Typography variant="body2" align="right">
                                            {check.responseTime}ms
                                        </Typography>
                                    </Box>
                                )}

                                {check.sslExpiry && (
                                    <Box sx={{ mt: 2, p: 1, bgcolor: 'warning.light', borderRadius: 1 }}>
                                        <Typography variant="caption">
                                            SSL Expires: {new Date(check.sslExpiry).toLocaleDateString()}
                                        </Typography>
                                    </Box>
                                )}
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Health Check Stats */}
            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom>
                        Health Check Statistics
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <Box sx={{ textAlign: 'center', p: 2 }}>
                                <Typography variant="h2" color="success.main">
                                    {healthChecks.filter(h => h.status === 'up').length}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Passing
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <Box sx={{ textAlign: 'center', p: 2 }}>
                                <Typography variant="h2" color="warning.main">
                                    {healthChecks.filter(h => h.status === 'warning').length}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Warning
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <Box sx={{ textAlign: 'center', p: 2 }}>
                                <Typography variant="h2" color="error.main">
                                    {healthChecks.filter(h => h.status === 'down').length}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Failing
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <Box sx={{ textAlign: 'center', p: 2 }}>
                                <Typography variant="h2">
                                    {Math.round(healthChecks.reduce((acc, h) => acc + h.responseTime, 0) / healthChecks.length)}ms
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Avg Response Time
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Add/Edit Health Check Dialog */}
            <Dialog open={isDialogOpen} onClose={() => {
                setIsDialogOpen(false);
                setEditingCheck(null);
            }} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {editingCheck ? 'Edit Health Check' : 'Add Health Check'}
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <TextField
                            fullWidth
                            label="Check Name"
                            value={editingCheck?.name || newCheck.name}
                            onChange={(e) => editingCheck
                                ? setEditingCheck({ ...editingCheck, name: e.target.value })
                                : setNewCheck({ ...newCheck, name: e.target.value })
                            }
                            required
                        />

                        <FormControl fullWidth>
                            <InputLabel>Check Type</InputLabel>
                            <Select
                                value={editingCheck?.type || newCheck.type}
                                label="Check Type"
                                onChange={(e: SelectChangeEvent) => editingCheck
                                    ? setEditingCheck({ ...editingCheck, type: e.target.value as HealthCheck['type'] })
                                    : setNewCheck({ ...newCheck, type: e.target.value as HealthCheck['type'] })
                                }
                            >
                                <MenuItem value="http">HTTP/HTTPS</MenuItem>
                                <MenuItem value="tcp">TCP Port</MenuItem>
                                <MenuItem value="ping">Ping</MenuItem>
                                <MenuItem value="ssl">SSL Certificate</MenuItem>
                                <MenuItem value="database">Database</MenuItem>
                            </Select>
                        </FormControl>

                        <TextField
                            fullWidth
                            label="Target"
                            value={editingCheck?.target || newCheck.target || ''}
                            onChange={(e) => editingCheck
                                ? setEditingCheck({ ...editingCheck, target: e.target.value })
                                : setNewCheck({ ...newCheck, target: e.target.value })
                            }
                            placeholder="https://example.com/health or 192.168.1.1:8080"
                            required
                        />

                        <Grid container spacing={2}>
                            <Grid size={{ xs: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Check Interval"
                                    type="number"
                                    value={editingCheck?.interval || newCheck.interval}
                                    onChange={(e) => editingCheck
                                        ? setEditingCheck({ ...editingCheck, interval: parseInt(e.target.value) })
                                        : setNewCheck({ ...newCheck, interval: parseInt(e.target.value) })
                                    }
                                    InputProps={{ endAdornment: 'seconds' }}
                                    helperText="How often to run this check"
                                />
                            </Grid>
                            <Grid size={{ xs: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Timeout"
                                    type="number"
                                    value={editingCheck?.timeout || newCheck.timeout}
                                    onChange={(e) => editingCheck
                                        ? setEditingCheck({ ...editingCheck, timeout: parseInt(e.target.value) })
                                        : setNewCheck({ ...newCheck, timeout: parseInt(e.target.value) })
                                    }
                                    InputProps={{ endAdornment: 'seconds' }}
                                    helperText="Maximum wait time"
                                />
                            </Grid>
                        </Grid>

                        {newCheck.type === 'http' && (
                            <TextField
                                fullWidth
                                label="Expected Status Code"
                                placeholder="200"
                                helperText="Leave empty to accept any 2xx/3xx response"
                            />
                        )}

                        {newCheck.type === 'ssl' && (
                            <TextField
                                fullWidth
                                label="Days Before Expiry Warning"
                                type="number"
                                defaultValue="30"
                                helperText="Send warning when SSL expires within X days"
                            />
                        )}
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => {
                        setIsDialogOpen(false);
                        setEditingCheck(null);
                    }}>
                        Cancel
                    </Button>
                    <Button variant="contained">
                        {editingCheck ? 'Save Changes' : 'Add Check'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default HealthChecksPanel;