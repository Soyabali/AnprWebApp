// ServerStatusPage.tsx
import React, { useState, useEffect } from 'react';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Tabs,
    Tab,
    Button,
    Chip,
    IconButton,
    LinearProgress,
    Paper,
    Avatar,
    Badge,
    Switch,
    FormControlLabel,
    Menu,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions
} from '@mui/material';
import {
    MonitorHeart,
    Refresh,
    Notifications,
    AddAlert,
    Settings,
    Download,
    Storage,
    NetworkCheck,
    Dns,
    Cached,
    Timeline,
    Warning,
    CheckCircle,
    Error,
    History,
    MoreVert
} from '@mui/icons-material';
// import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import ServerMetricsCard from './components/ServerMetricsCard';
import HealthChecksPanel from './components/HealthChecksPanel';
import AlertsPanel from './components/AlertsPanel';
import ServiceManager from './components/ServiceManager';
import ResourceTrendChart from './components/ResourceTrendChart';
import SystemLogs from './components/SystemLogs';
import { ServerMetrics, ServiceStatus, AlertType, HealthCheck, ResourceTrend } from './types/types';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const ServerStatusPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [servers, setServers] = useState<ServerMetrics[]>([
        {
            id: 'server-1',
            name: 'Primary Web Server',
            hostname: 'web01.prod.example.com',
            ipAddress: '192.168.1.100',
            status: 'online',
            uptime: 86400 * 45, // 45 days
            uptimePercentage: 99.8,
            lastCheck: new Date(),
            responseTime: 45,
            cpu: {
                usage: 42,
                cores: 8,
                loadAverage: [2.1, 1.8, 1.5],
                temperature: 65
            },
            memory: {
                total: 16384,
                used: 11100,
                free: 5284,
                usagePercentage: 68,
                swapTotal: 8192,
                swapUsed: 1024
            },
            disk: {
                total: 500,
                used: 320,
                free: 180,
                usagePercentage: 64,
                readSpeed: 120,
                writeSpeed: 45
            },
            network: {
                in: 45,
                out: 23,
                connections: 1250,
                packetsIn: 45000,
                packetsOut: 23000
            },
            services: [],
            alerts: [],
            location: {
                dataCenter: 'US-East-1',
                region: 'Virginia',
                coordinates: { lat: 38.9072, lng: -77.0369 }
            }
        },
        {
            id: 'server-2',
            name: 'Database Server',
            hostname: 'db01.prod.example.com',
            ipAddress: '192.168.1.101',
            status: 'online',
            uptime: 86400 * 60,
            uptimePercentage: 99.9,
            lastCheck: new Date(),
            responseTime: 12,
            cpu: {
                usage: 28,
                cores: 16,
                loadAverage: [4.2, 3.8, 3.2],
                temperature: 58
            },
            memory: {
                total: 32768,
                used: 24576,
                free: 8192,
                usagePercentage: 75,
                swapTotal: 16384,
                swapUsed: 2048
            },
            disk: {
                total: 2000,
                used: 1500,
                free: 500,
                usagePercentage: 75,
                readSpeed: 450,
                writeSpeed: 320
            },
            network: {
                in: 25,
                out: 18,
                connections: 450,
                packetsIn: 12000,
                packetsOut: 8500
            },
            services: [],
            alerts: [],
            location: {
                dataCenter: 'US-East-1',
                region: 'Virginia'
            }
        },
        {
            id: 'server-3',
            name: 'Cache Server',
            hostname: 'cache01.prod.example.com',
            ipAddress: '192.168.1.102',
            status: 'degraded',
            uptime: 86400 * 15,
            uptimePercentage: 98.5,
            lastCheck: new Date(),
            responseTime: 85,
            cpu: {
                usage: 85,
                cores: 4,
                loadAverage: [3.5, 3.2, 2.8],
                temperature: 72
            },
            memory: {
                total: 8192,
                used: 7500,
                free: 692,
                usagePercentage: 91,
                swapTotal: 4096,
                swapUsed: 3500
            },
            disk: {
                total: 250,
                used: 220,
                free: 30,
                usagePercentage: 88,
                readSpeed: 85,
                writeSpeed: 42
            },
            network: {
                in: 15,
                out: 8,
                connections: 850,
                packetsIn: 8500,
                packetsOut: 4200
            },
            services: [],
            alerts: [],
            location: {
                dataCenter: 'US-East-1',
                region: 'Virginia'
            }
        }
    ]);

    const [selectedServer, setSelectedServer] = useState<ServerMetrics>(servers[0]);
    const [isRefreshing, setIsRefreshing] = useState(false);
    // const [showNotifications, setShowNotifications] = useState(true);
    const [autoRefresh, setAutoRefresh] = useState(true);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [showAddServer, setShowAddServer] = useState(false);

    const [healthChecks, setHealthChecks] = useState<HealthCheck[]>([
        {
            id: 'hc-1',
            name: 'Web Server HTTP',
            type: 'http',
            target: 'https://example.com/health',
            interval: 30,
            timeout: 5,
            lastCheck: new Date(),
            status: 'up',
            responseTime: 120
        },
        {
            id: 'hc-2',
            name: 'Database Connection',
            type: 'tcp',
            target: '192.168.1.101:5432',
            interval: 60,
            timeout: 10,
            lastCheck: new Date(Date.now() - 30000),
            status: 'up',
            responseTime: 8
        },
        {
            id: 'hc-3',
            name: 'SSL Certificate',
            type: 'ssl',
            target: 'example.com:443',
            interval: 3600,
            timeout: 30,
            lastCheck: new Date(),
            status: 'warning',
            responseTime: 45,
            sslExpiry: new Date(Date.now() + 86400000 * 7) // 7 days from now
        }
    ]);

    const [alerts, setAlerts] = useState<AlertType[]>([
        {
            id: 'alert-1',
            severity: 'warning',
            message: 'High memory usage on cache server',
            source: 'server-3',
            timestamp: new Date(Date.now() - 3600000),
            acknowledged: false,
            autoResolved: false,
            duration: 3600
        },
        {
            id: 'alert-2',
            severity: 'critical',
            message: 'Database response time exceeded threshold',
            source: 'server-2',
            timestamp: new Date(Date.now() - 1800000),
            acknowledged: true,
            autoResolved: true
        },
        {
            id: 'alert-3',
            severity: 'info',
            message: 'Scheduled maintenance completed',
            source: 'system',
            timestamp: new Date(Date.now() - 86400000),
            acknowledged: true,
            autoResolved: true
        }
    ]);

    const [services, setServices] = useState<ServiceStatus[]>([
        {
            id: 'srv-1',
            name: 'nginx',
            status: 'running',
            uptime: 86400 * 30,
            cpuUsage: 12,
            memoryUsage: 450,
            port: 80,
            lastRestart: new Date(Date.now() - 86400000 * 30),
            autoRestart: true
        },
        {
            id: 'srv-2',
            name: 'postgresql',
            status: 'running',
            uptime: 86400 * 60,
            cpuUsage: 28,
            memoryUsage: 2048,
            port: 5432,
            lastRestart: new Date(Date.now() - 86400000 * 60),
            autoRestart: true
        },
        {
            id: 'srv-3',
            name: 'redis',
            status: 'running',
            uptime: 86400 * 45,
            cpuUsage: 8,
            memoryUsage: 512,
            port: 6379,
            lastRestart: new Date(Date.now() - 86400000 * 45),
            autoRestart: true
        },
        {
            id: 'srv-4',
            name: 'node-app',
            status: 'failed',
            uptime: 0,
            cpuUsage: 0,
            memoryUsage: 0,
            port: 3000,
            lastRestart: new Date(Date.now() - 3600000),
            autoRestart: true
        }
    ]);

    const [resourceTrend, setResourceTrend] = useState<ResourceTrend[]>([
        { timestamp: new Date(Date.now() - 3600000 * 5), cpu: 35, memory: 62, disk: 58, networkIn: 40, networkOut: 22 },
        { timestamp: new Date(Date.now() - 3600000 * 4), cpu: 42, memory: 65, disk: 60, networkIn: 45, networkOut: 25 },
        { timestamp: new Date(Date.now() - 3600000 * 3), cpu: 38, memory: 63, disk: 61, networkIn: 42, networkOut: 24 },
        { timestamp: new Date(Date.now() - 3600000 * 2), cpu: 45, memory: 68, disk: 63, networkIn: 48, networkOut: 26 },
        { timestamp: new Date(Date.now() - 3600000), cpu: 41, memory: 66, disk: 64, networkIn: 43, networkOut: 23 },
        { timestamp: new Date(), cpu: 42, memory: 68, disk: 64, networkIn: 45, networkOut: 23 }
    ]);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const refreshMetrics = async () => {
        setIsRefreshing(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Update metrics with random variations
            const updatedServers = servers.map(server => ({
                ...server,
                cpu: {
                    ...server.cpu,
                    usage: Math.max(5, Math.min(95, server.cpu.usage + (Math.random() * 10 - 5)))
                },
                memory: {
                    ...server.memory,
                    usagePercentage: Math.max(10, Math.min(95, server.memory.usagePercentage + (Math.random() * 5 - 2.5)))
                },
                lastCheck: new Date(),
                responseTime: Math.max(10, Math.min(200, server.responseTime + (Math.random() * 20 - 10)))
            }));

            setServers(updatedServers);
            setSelectedServer(updatedServers.find(s => s.id === selectedServer.id) || updatedServers[0]);

        } catch (error) {
            console.error('Failed to refresh metrics:', error);
        } finally {
            setIsRefreshing(false);
        }
    };

    useEffect(() => {
        if (autoRefresh) {
            const interval = setInterval(refreshMetrics, 30000); // Refresh every 30 seconds
            return () => clearInterval(interval);
        }
    }, [autoRefresh]);

    const getOverallHealth = () => {
        const criticalAlerts = alerts.filter(a => a.severity === 'critical' && !a.acknowledged);
        const warningAlerts = alerts.filter(a => a.severity === 'warning' && !a.acknowledged);

        if (criticalAlerts.length > 0) return 'critical';
        if (warningAlerts.length > 0) return 'warning';
        return 'healthy';
    };

    const getOverallHealthColor = () => {
        switch (getOverallHealth()) {
            case 'critical': return '#f44336';
            case 'warning': return '#ff9800';
            case 'healthy': return '#4caf50';
            default: return '#757575';
        }
    };

    const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const formatUptime = (seconds: number) => {
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);

        if (days > 0) return `${days}d ${hours}h`;
        if (hours > 0) return `${hours}h ${minutes}m`;
        return `${minutes}m`;
    };

    const handleServerAction = (action: string, serverId: string) => {
        console.log(`Action ${action} on server ${serverId}`);
        handleMenuClose();
    };

    const navigate = useNavigate()

    return (
        <DashboardLayout>
            <Box>
                {/* Header Section */}
                <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <IconButton
                                onClick={() => navigate(-1)}
                                sx={{
                                    background: "rgba(0, 119, 255, 0.1)",
                                    "&:hover": {
                                        background: "rgba(0, 119, 255, 0.2)",
                                    },
                                }}
                            >
                                <ArrowBackIcon />
                            </IconButton>

                            <Box>
                                <Typography variant="h5" fontWeight={700}>
                                    Server Status & Health
                                </Typography>
                            </Box>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={autoRefresh}
                                        onChange={(e) => setAutoRefresh(e.target.checked)}
                                        color="success"
                                    />
                                }
                                label="Auto Refresh"
                            />
                            <Button
                                variant="contained"
                                startIcon={<Refresh />}
                                onClick={refreshMetrics}
                                disabled={isRefreshing}
                                sx={{ bgcolor: '#00c853', '&:hover': { bgcolor: '#00b248' } }}
                            >
                                {isRefreshing ? 'Refreshing...' : 'Refresh'}
                            </Button>
                            <IconButton onClick={handleMenuClick}>
                                <MoreVert />
                            </IconButton>
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={handleMenuClose}
                            >
                                <MenuItem onClick={() => setShowAddServer(true)}>
                                    <AddAlert sx={{ mr: 1 }} /> Add New Server
                                </MenuItem>
                                <MenuItem>
                                    <Download sx={{ mr: 1 }} /> Export Metrics
                                </MenuItem>
                                <MenuItem>
                                    <Settings sx={{ mr: 1 }} /> Settings
                                </MenuItem>
                            </Menu>
                        </Box>
                    </Box>

                    {/* Health Summary Bar */}
                    <Paper sx={{ p: 2, mb: 3, bgcolor: 'background.default' }}>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 3 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Badge
                                        color="success"
                                        variant="dot"
                                        invisible={getOverallHealth() !== 'healthy'}
                                        anchorOrigin={{
                                            vertical: 'top',
                                            horizontal: 'left',
                                        }}
                                    >
                                        <Avatar sx={{ bgcolor: getOverallHealthColor() }}>
                                            {getOverallHealth() === 'critical' ? <Error /> :
                                                getOverallHealth() === 'warning' ? <Warning /> :
                                                    <CheckCircle />}
                                        </Avatar>
                                    </Badge>
                                    <Box>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Overall Health
                                        </Typography>
                                        <Typography variant="h5" fontWeight="bold" color={getOverallHealthColor()}>
                                            {getOverallHealth() === 'critical' ? 'Critical' :
                                                getOverallHealth() === 'warning' ? 'Warning' :
                                                    'Healthy'}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 6, md: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">
                                    Servers
                                </Typography>
                                <Typography variant="h5">
                                    {servers.length} <span style={{ fontSize: '0.8rem', color: '#757575' }}>({servers.filter(s => s.status === 'online').length} online)</span>
                                </Typography>
                            </Grid>

                            <Grid size={{ xs: 6, md: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">
                                    Avg Uptime
                                </Typography>
                                <Typography variant="h5">
                                    {Math.round(servers.reduce((acc, s) => acc + s.uptimePercentage, 0) / servers.length)}%
                                </Typography>
                            </Grid>

                            <Grid size={{ xs: 6, md: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">
                                    Active Alerts
                                </Typography>
                                <Typography variant="h5" color={alerts.filter(a => !a.acknowledged).length > 0 ? 'error' : 'text.primary'}>
                                    {alerts.filter(a => !a.acknowledged).length}
                                </Typography>
                            </Grid>

                            <Grid size={{ xs: 6, md: 3 }}>
                                <Typography variant="subtitle2" color="text.secondary">
                                    Last Updated
                                </Typography>
                                <Typography variant="h6">
                                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </Typography>
                            </Grid>
                        </Grid>
                    </Paper>
                </Box>



                {/* Server Selection Cards */}
                <Typography variant="h6" gutterBottom>
                    Servers
                </Typography>
                <Grid container spacing={2} sx={{ mb: 4 }}>
                    {servers.map((server) => (
                        <Grid size={{ xs: 12, md: 4 }} key={server.id}>
                            <Card
                                sx={{
                                    border: selectedServer.id === server.id ? '2px solid #00c853' : '1px solid #e0e0e0',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    '&:hover': {
                                        boxShadow: 6,
                                        borderColor: '#00c853'
                                    }
                                }}
                                onClick={() => setSelectedServer(server)}
                            >
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                        <Box>
                                            <Typography variant="h6">
                                                {server.name}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {server.hostname}
                                            </Typography>
                                        </Box>
                                        <Chip
                                            label={server.status}
                                            color={server.status === 'online' ? 'success' :
                                                server.status === 'degraded' ? 'warning' : 'error'}
                                            size="small"
                                        />
                                    </Box>

                                    <Grid container spacing={1} sx={{ mb: 2 }}>
                                        <Grid size={{ xs: 6 }}>
                                            <Typography variant="caption" color="text.secondary">
                                                CPU
                                            </Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={server.cpu.usage}
                                                color={server.cpu.usage > 80 ? 'error' : server.cpu.usage > 60 ? 'warning' : 'success'}
                                                sx={{ height: 6, borderRadius: 3, mt: 0.5 }}
                                            />
                                            <Typography variant="body2">
                                                {server.cpu.usage}%
                                            </Typography>
                                        </Grid>
                                        <Grid size={{ xs: 6 }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Memory
                                            </Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={server.memory.usagePercentage}
                                                color={server.memory.usagePercentage > 80 ? 'error' : server.memory.usagePercentage > 60 ? 'warning' : 'success'}
                                                sx={{ height: 6, borderRadius: 3, mt: 0.5 }}
                                            />
                                            <Typography variant="body2">
                                                {server.memory.usagePercentage}%
                                            </Typography>
                                        </Grid>
                                    </Grid>

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Uptime: {formatUptime(server.uptime)}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {server.responseTime}ms
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Main Content Tabs */}
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                    <Tabs value={activeTab} onChange={handleTabChange}>
                        <Tab label="Metrics Dashboard" icon={<Timeline />} iconPosition="start" />
                        <Tab label="Health Checks" icon={<CheckCircle />} iconPosition="start" />
                        <Tab label="Alerts" icon={<Notifications />} iconPosition="start" />
                        <Tab label="Services" icon={<Dns />} iconPosition="start" />
                        <Tab label="Logs" icon={<History />} iconPosition="start" />
                    </Tabs>
                </Box>

                {activeTab === 0 && (
                    <Grid container spacing={3}>
                        {/* Main Metrics Card */}
                        <Grid size={{ xs: 6 }}>
                            <ServerMetricsCard server={selectedServer} />
                        </Grid>

                        {/* Resource Trend Charts */}
                        <Grid size={{ xs: 6 }}>
                            <ResourceTrendChart data={resourceTrend} />
                        </Grid>

                        {/* Quick Stats */}
                        <Grid size={{ xs: 6, md: 4 }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Cached /> Load Average
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                1 minute
                                            </Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={Math.min(selectedServer.cpu.loadAverage[0] * 25, 100)}
                                                sx={{ height: 8, borderRadius: 4 }}
                                            />
                                            <Typography variant="body2">
                                                {selectedServer.cpu.loadAverage[0].toFixed(2)}
                                            </Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                5 minutes
                                            </Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={Math.min(selectedServer.cpu.loadAverage[1] * 25, 100)}
                                                sx={{ height: 8, borderRadius: 4 }}
                                            />
                                            <Typography variant="body2">
                                                {selectedServer.cpu.loadAverage[1].toFixed(2)}
                                            </Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                15 minutes
                                            </Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={Math.min(selectedServer.cpu.loadAverage[2] * 25, 100)}
                                                sx={{ height: 8, borderRadius: 4 }}
                                            />
                                            <Typography variant="body2">
                                                {selectedServer.cpu.loadAverage[2].toFixed(2)}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Network Stats */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <NetworkCheck /> Network
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                Inbound
                                            </Typography>
                                            <Typography variant="h5">
                                                {selectedServer.network.in} MB/s
                                            </Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                Outbound
                                            </Typography>
                                            <Typography variant="h5">
                                                {selectedServer.network.out} MB/s
                                            </Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                Connections
                                            </Typography>
                                            <Typography variant="h5">
                                                {selectedServer.network.connections.toLocaleString()}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Disk Stats */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Storage /> Disk
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary">
                                                Usage
                                            </Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={selectedServer.disk.usagePercentage}
                                                color={selectedServer.disk.usagePercentage > 80 ? 'error' : 'primary'}
                                                sx={{ height: 8, borderRadius: 4, mb: 1 }}
                                            />
                                            <Typography variant="body2">
                                                {selectedServer.disk.used}GB / {selectedServer.disk.total}GB
                                            </Typography>
                                        </Box>
                                        <Grid container spacing={2}>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Read
                                                </Typography>
                                                <Typography variant="body2">
                                                    {selectedServer.disk.readSpeed} MB/s
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Write
                                                </Typography>
                                                <Typography variant="body2">
                                                    {selectedServer.disk.writeSpeed} MB/s
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                )}

                {activeTab === 1 && (
                    <HealthChecksPanel healthChecks={healthChecks} />
                )}

                {activeTab === 2 && (
                    <AlertsPanel alerts={alerts} onAlertsChange={setAlerts} />
                )}

                {activeTab === 3 && (
                    <ServiceManager services={services} onServicesChange={setServices} />
                )}

                {activeTab === 4 && (
                    <SystemLogs serverId={selectedServer.id} />
                )}

                {/* Add Server Dialog */}
                <Dialog open={showAddServer} onClose={() => setShowAddServer(false)} maxWidth="sm" fullWidth>
                    <DialogTitle>Add New Server</DialogTitle>
                    <DialogContent>
                        <Typography variant="body2" color="text.secondary" paragraph>
                            Configure monitoring for a new server. You'll need server credentials and network access.
                        </Typography>
                        {/* Add server form would go here */}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setShowAddServer(false)}>Cancel</Button>
                        <Button variant="contained" onClick={() => setShowAddServer(false)}>
                            Add Server
                        </Button>
                    </DialogActions>
                </Dialog>
            </Box>
        </DashboardLayout>
    );
};

export default ServerStatusPage;