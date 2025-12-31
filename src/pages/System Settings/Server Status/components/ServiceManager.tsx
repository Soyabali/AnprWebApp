// components/ServiceManager.tsx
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
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Switch,
    FormControlLabel,
    Avatar,
} from '@mui/material';
import {
    PlayArrow,
    Stop,
    RestartAlt,
    Add,
    Edit,
    Settings,
    CheckCircle,
    Error,
    Warning,
    Cached,
    Timer,
    Memory,
} from '@mui/icons-material';
import { ServiceStatus } from '../types/types';

interface ServiceManagerProps {
    services: ServiceStatus[];
    onServicesChange: (services: ServiceStatus[]) => void;
}

const ServiceManager: React.FC<ServiceManagerProps> = ({ services, onServicesChange }) => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingService, setEditingService] = useState<ServiceStatus | null>(null);

    const getStatusIcon = (status: ServiceStatus['status']) => {
        switch (status) {
            case 'running': return <CheckCircle color="success" />;
            case 'stopped': return <Stop color="action" />;
            case 'failed': return <Error color="error" />;
            case 'starting': return <Cached color="warning" />;
            default: return <Warning color="warning" />;
        }
    };

    const getStatusColor = (status: ServiceStatus['status']) => {
        switch (status) {
            case 'running': return 'success';
            case 'stopped': return 'default';
            case 'failed': return 'error';
            case 'starting': return 'warning';
            default: return 'warning';
        }
    };

    const handleServiceAction = (serviceId: string, action: 'start' | 'stop' | 'restart') => {
        const updatedServices = services.map(service => {
            if (service.id === serviceId) {
                let newStatus: ServiceStatus['status'] = service.status;
                switch (action) {
                    case 'start':
                        newStatus = 'running';
                        break;
                    case 'stop':
                        newStatus = 'stopped';
                        break;
                    case 'restart':
                        newStatus = 'running';
                        break;
                }
                return {
                    ...service,
                    status: newStatus,
                    lastRestart: action === 'restart' ? new Date() : service.lastRestart
                };
            }
            return service;
        });
        onServicesChange(updatedServices);
    };

    const formatUptime = (seconds: number) => {
        if (seconds === 0) return 'N/A';
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        
        if (days > 0) return `${days}d ${hours}h`;
        if (hours > 0) return `${hours}h`;
        return '<1h';
    };

    const runningServices = services.filter(s => s.status === 'running').length;
    const totalServices = services.length;

    return (
        <Box>
            {/* Service Summary */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid  size={{ xs: 12, md: 3 }}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ bgcolor: 'success.light' }}>
                                    <CheckCircle sx={{ color: 'success.main' }} />
                                </Avatar>
                                <Box>
                                    <Typography variant="h4">
                                        {runningServices}/{totalServices}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Services Running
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
                                <Avatar sx={{ bgcolor: 'error.light' }}>
                                    <Error sx={{ color: 'error.main' }} />
                                </Avatar>
                                <Box>
                                    <Typography variant="h4">
                                        {services.filter(s => s.status === 'failed').length}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Services Failed
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid  size={{ xs: 12, md: 3 }}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ bgcolor: 'warning.light' }}>
                                    <Timer sx={{ color: 'warning.main' }} />
                                </Avatar>
                                <Box>
                                    <Typography variant="h4">
                                        {Math.round(services.reduce((acc, s) => acc + s.uptime, 0) / services.length / 86400)}d
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Avg Uptime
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
                                <Avatar sx={{ bgcolor: 'info.light' }}>
                                    <Memory sx={{ color: 'info.main' }} />
                                </Avatar>
                                <Box>
                                    <Typography variant="h4">
                                        {Math.round(services.reduce((acc, s) => acc + s.memoryUsage, 0) / 1024)} GB
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Total Memory Used
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Service Actions Bar */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">
                    Services ({services.length})
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setIsDialogOpen(true)}
                >
                    Add Service
                </Button>
            </Box>

            {/* Services Grid */}
            <Grid container spacing={2}>
                {services.map((service) => (
                    <Grid  size={{ xs: 12, md: 6, lg: 4 }} key={service.id}>
                        <Card>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                    <Box>
                                        <Typography variant="h6">
                                            {service.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Port: {service.port}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        {getStatusIcon(service.status)}
                                        <Chip
                                            label={service.status}
                                            color={getStatusColor(service.status)}
                                            size="small"
                                        />
                                    </Box>
                                </Box>
                                
                                {/* Resource Usage */}
                                <Grid container spacing={1} sx={{ mb: 2 }}>
                                    <Grid size={{ xs: 6 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            CPU Usage
                                        </Typography>
                                        <LinearProgress 
                                            variant="determinate" 
                                            value={service.cpuUsage} 
                                            color={service.cpuUsage > 80 ? 'error' : service.cpuUsage > 60 ? 'warning' : 'success'}
                                            sx={{ height: 6, borderRadius: 3, mb: 1 }}
                                        />
                                        <Typography variant="body2">
                                            {service.cpuUsage}%
                                        </Typography>
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Memory Usage
                                        </Typography>
                                        <LinearProgress 
                                            variant="determinate" 
                                            value={Math.min((service.memoryUsage / 1024) * 10, 100)} 
                                            color={service.memoryUsage > 800 ? 'error' : service.memoryUsage > 500 ? 'warning' : 'success'}
                                            sx={{ height: 6, borderRadius: 3, mb: 1 }}
                                        />
                                        <Typography variant="body2">
                                            {service.memoryUsage} MB
                                        </Typography>
                                    </Grid>
                                </Grid>
                                
                                {/* Service Info */}
                                <Box sx={{ mb: 2 }}>
                                    <Grid container spacing={1}>
                                        <Grid size={{ xs: 6 }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Uptime
                                            </Typography>
                                            <Typography variant="body2">
                                                {formatUptime(service.uptime)}
                                            </Typography>
                                        </Grid>
                                        <Grid  size={{ xs: 6 }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Auto Restart
                                            </Typography>
                                            <Typography variant="body2">
                                                {service.autoRestart ? 'Enabled' : 'Disabled'}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </Box>
                                
                                {/* Action Buttons */}
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                    <Tooltip title={service.status === 'running' ? 'Stop Service' : 'Start Service'}>
                                        <IconButton
                                            size="small"
                                            color={service.status === 'running' ? 'error' : 'success'}
                                            onClick={() => handleServiceAction(
                                                service.id, 
                                                service.status === 'running' ? 'stop' : 'start'
                                            )}
                                        >
                                            {service.status === 'running' ? <Stop /> : <PlayArrow />}
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Restart Service">
                                        <IconButton
                                            size="small"
                                            color="warning"
                                            onClick={() => handleServiceAction(service.id, 'restart')}
                                            disabled={service.status !== 'running'}
                                        >
                                            <RestartAlt />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Edit Service">
                                        <IconButton
                                            size="small"
                                            onClick={() => {
                                                setEditingService(service);
                                                setIsDialogOpen(true);
                                            }}
                                        >
                                            <Edit />
                                        </IconButton>
                                    </Tooltip>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Bulk Actions */}
            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom>
                        Bulk Actions
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button
                            variant="outlined"
                            startIcon={<PlayArrow />}
                            onClick={() => {
                                const updatedServices = services.map(service => ({
                                    ...service,
                                    status: 'running'
                                }));
                                // onServicesChange(updatedServices);
                            }}
                        >
                            Start All
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<Stop />}
                            color="error"
                            onClick={() => {
                                const updatedServices = services.map(service => ({
                                    ...service,
                                    status: 'stopped'
                                }));
                                // onServicesChange(updatedServices);
                            }}
                        >
                            Stop All
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<RestartAlt />}
                            color="warning"
                            onClick={() => {
                                const updatedServices = services.map(service => ({
                                    ...service,
                                    status: 'running',
                                    lastRestart: new Date()
                                }));
                                // onServicesChange(updatedServices);
                            }}
                        >
                            Restart All
                        </Button>
                    </Box>
                </CardContent>
            </Card>

            {/* Service Configuration */}
            <Card sx={{ mt: 3 }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Settings /> Service Configuration
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormControlLabel
                                control={<Switch defaultChecked />}
                                label="Auto-restart failed services"
                            />
                            <FormControlLabel
                                control={<Switch defaultChecked />}
                                label="Monitor service health"
                            />
                            <FormControlLabel
                                control={<Switch />}
                                label="Send alerts for service failures"
                            />
                        </Grid>
                        <Grid  size={{ xs: 12, md: 6 }}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Restart Policy</InputLabel>
                                <Select defaultValue="always" label="Restart Policy">
                                    <MenuItem value="no">No Restart</MenuItem>
                                    <MenuItem value="always">Always Restart</MenuItem>
                                    <MenuItem value="on-failure">On Failure</MenuItem>
                                    <MenuItem value="unless-stopped">Unless Stopped</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
};

export default ServiceManager;