// components/ServerMetricsCard.tsx
import React from 'react';
import {
    Card,
    CardContent,
    Typography,
    Grid,
    Box,
    LinearProgress,
    Chip,
    Divider,
} from '@mui/material';
import {
    Memory,
    Storage,
    NetworkCheck,
    Speed,
    Thermostat,
    Timer,
    Cloud,
    LocationOn
} from '@mui/icons-material';
import { ServerMetrics } from '../types/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

interface ServerMetricsCardProps {
    server: ServerMetrics;
}

const ServerMetricsCard: React.FC<ServerMetricsCardProps> = ({ server }) => {
    const cpuData = [
        { time: '05:00', usage: 35 },
        { time: '06:00', usage: 42 },
        { time: '07:00', usage: 38 },
        { time: '08:00', usage: 45 },
        { time: '09:00', usage: 41 },
        { time: '10:00', usage: server.cpu.usage }
    ];

    const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <Card>
            <CardContent>
                <Grid container spacing={3}>
                    {/* Header */}
                    <Grid  size={{ xs: 12 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Box>
                                <Typography variant="h5" gutterBottom>
                                    {server.name}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Chip 
                                        label={server.hostname} 
                                        size="small" 
                                        variant="outlined" 
                                    />
                                    <Chip 
                                        label={server.ipAddress} 
                                        size="small" 
                                        variant="outlined" 
                                        icon={<Cloud />}
                                    />
                                    {server.location && (
                                        <Chip 
                                            label={`${server.location.dataCenter} • ${server.location.region}`}
                                            size="small" 
                                            variant="outlined"
                                            icon={<LocationOn />}
                                        />
                                    )}
                                </Box>
                            </Box>
                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <Typography variant="h4" color="success.main">
                                    {server.uptimePercentage.toFixed(1)}%
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Uptime
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                        <Divider />
                    </Grid>

                    {/* CPU Section */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Speed /> CPU
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Usage
                                    </Typography>
                                    <LinearProgress 
                                        variant="determinate" 
                                        value={server.cpu.usage} 
                                        color={server.cpu.usage > 80 ? 'error' : server.cpu.usage > 60 ? 'warning' : 'success'}
                                        sx={{ height: 10, borderRadius: 5, mb: 1 }}
                                    />
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="body2">
                                            {server.cpu.usage}%
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {server.cpu.cores} cores
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                            
                            <Box sx={{ height: 100, mt: 2 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={cpuData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                        <XAxis dataKey="time" stroke="#666" fontSize={12} />
                                        <YAxis stroke="#666" fontSize={12} />
                                        <RechartsTooltip />
                                        <Line 
                                            type="monotone" 
                                            dataKey="usage" 
                                            stroke="#00c853" 
                                            strokeWidth={2}
                                            dot={{ r: 3 }}
                                            activeDot={{ r: 6 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </Box>
                        </Box>
                    </Grid>

                    {/* Memory Section */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Memory /> Memory
                            </Typography>
                            <Box sx={{ mb: 2 }}>
                                <Typography variant="caption" color="text.secondary">
                                    Usage
                                </Typography>
                                <LinearProgress 
                                    variant="determinate" 
                                    value={server.memory.usagePercentage} 
                                    color={server.memory.usagePercentage > 80 ? 'error' : server.memory.usagePercentage > 60 ? 'warning' : 'success'}
                                    sx={{ height: 10, borderRadius: 5, mb: 1 }}
                                />
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="body2">
                                        {formatBytes(server.memory.used * 1024 * 1024)} / {formatBytes(server.memory.total * 1024 * 1024)}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {server.memory.usagePercentage}%
                                    </Typography>
                                </Box>
                            </Box>
                            
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ p: 1, bgcolor: 'background.default', borderRadius: 1 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Free
                                        </Typography>
                                        <Typography variant="body2" fontWeight="medium">
                                            {formatBytes(server.memory.free * 1024 * 1024)}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ p: 1, bgcolor: 'background.default', borderRadius: 1 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Swap Used
                                        </Typography>
                                        <Typography variant="body2" fontWeight="medium">
                                            {formatBytes(server.memory.swapUsed * 1024 * 1024)}
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </Box>
                    </Grid>

                    {/* Additional Stats */}
                    <Grid  size={{ xs: 12 }}>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 6, md: 3 }}>
                                <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, textAlign: 'center' }}>
                                    <Timer sx={{ fontSize: 30, color: 'primary.main', mb: 1 }} />
                                    <Typography variant="caption" color="text.secondary">
                                        Response Time
                                    </Typography>
                                    <Typography variant="h6">
                                        {server.responseTime}ms
                                    </Typography>
                                </Box>
                            </Grid>
                            
                            <Grid size={{ xs: 6, md: 3 }}>
                                <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, textAlign: 'center' }}>
                                    <Thermostat sx={{ fontSize: 30, color: server.cpu.temperature && server.cpu.temperature > 70 ? 'error.main' : 'warning.main', mb: 1 }} />
                                    <Typography variant="caption" color="text.secondary">
                                        CPU Temp
                                    </Typography>
                                    <Typography variant="h6">
                                        {server.cpu.temperature || 'N/A'}°C
                                    </Typography>
                                </Box>
                            </Grid>
                            
                            <Grid size={{ xs: 6, md: 3 }}>
                                <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, textAlign: 'center' }}>
                                    <Storage sx={{ fontSize: 30, color: 'info.main', mb: 1 }} />
                                    <Typography variant="caption" color="text.secondary">
                                        Disk Speed (R/W)
                                    </Typography>
                                    <Typography variant="h6">
                                        {server.disk.readSpeed}/{server.disk.writeSpeed} MB/s
                                    </Typography>
                                </Box>
                            </Grid>
                            
                            <Grid size={{ xs: 6, md: 3 }}>
                                <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, textAlign: 'center' }}>
                                    <NetworkCheck sx={{ fontSize: 30, color: 'success.main', mb: 1 }} />
                                    <Typography variant="caption" color="text.secondary">
                                        Connections
                                    </Typography>
                                    <Typography variant="h6">
                                        {server.network.connections.toLocaleString()}
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );
};

export default ServerMetricsCard;