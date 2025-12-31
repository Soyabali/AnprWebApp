// components/SystemLogs.tsx
import React, { useState } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Chip,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    SelectChangeEvent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Badge,
    Tabs,
    Tab,
    Grid
} from '@mui/material';
import {
    Search,
    FilterList,
    Download,
    Refresh,
    Info,
    Warning,
    Error,
    BugReport,
    Schedule
} from '@mui/icons-material';
import { ServerLog } from '../types/types';

interface SystemLogsProps {
    serverId: string;
}

const SystemLogs: React.FC<SystemLogsProps> = ({ serverId }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLevel, setSelectedLevel] = useState<string>('all');
    const [activeTab, setActiveTab] = useState(0);

    const mockLogs: ServerLog[] = [
        {
            id: 'log-1',
            timestamp: new Date(Date.now() - 300000),
            level: 'info',
            source: 'systemd',
            message: 'Service nginx started successfully'
        },
        {
            id: 'log-2',
            timestamp: new Date(Date.now() - 600000),
            level: 'warning',
            source: 'kernel',
            message: 'High memory usage detected'
        },
        {
            id: 'log-3',
            timestamp: new Date(Date.now() - 900000),
            level: 'error',
            source: 'postgresql',
            message: 'Database connection failed: Too many connections'
        },
        {
            id: 'log-4',
            timestamp: new Date(Date.now() - 1200000),
            level: 'info',
            source: 'cron',
            message: 'Scheduled backup completed successfully'
        },
        {
            id: 'log-5',
            timestamp: new Date(Date.now() - 1500000),
            level: 'debug',
            source: 'app',
            message: 'Processing request from 192.168.1.100'
        },
        {
            id: 'log-6',
            timestamp: new Date(Date.now() - 1800000),
            level: 'error',
            source: 'nginx',
            message: '502 Bad Gateway for /api/users'
        }
    ];

    const getLevelIcon = (level: ServerLog['level']) => {
        switch (level) {
            case 'info': return <Info color="info" />;
            case 'warning': return <Warning color="warning" />;
            case 'error': return <Error color="error" />;
            case 'debug': return <BugReport color="action" />;
            default: return <Info />;
        }
    };

    const getLevelColor = (level: ServerLog['level']) => {
        switch (level) {
            case 'info': return 'info';
            case 'warning': return 'warning';
            case 'error': return 'error';
            case 'debug': return 'default';
            default: return 'default';
        }
    };

    const formatTime = (timestamp: Date) => {
        return new Date(timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const filteredLogs = mockLogs.filter(log => {
        if (selectedLevel !== 'all' && log.level !== selectedLevel) return false;
        if (searchTerm && !log.message.toLowerCase().includes(searchTerm.toLowerCase()) && 
            !log.source.toLowerCase().includes(searchTerm.toLowerCase())) return false;
        return true;
    });

    const logLevels = [
        { value: 'all', label: 'All', count: mockLogs.length },
        { value: 'error', label: 'Errors', count: mockLogs.filter(l => l.level === 'error').length },
        { value: 'warning', label: 'Warnings', count: mockLogs.filter(l => l.level === 'warning').length },
        { value: 'info', label: 'Info', count: mockLogs.filter(l => l.level === 'info').length },
        { value: 'debug', label: 'Debug', count: mockLogs.filter(l => l.level === 'debug').length }
    ];

    return (
        <Box>
            {/* Log Controls */}
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                placeholder="Search logs..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                InputProps={{
                                    startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />
                                }}
                                size="small"
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Log Level</InputLabel>
                                <Select
                                    value={selectedLevel}
                                    label="Log Level"
                                    onChange={(e: SelectChangeEvent) => setSelectedLevel(e.target.value)}
                                >
                                    {logLevels.map(level => (
                                        <MenuItem key={level.value} value={level.value}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                                                <span>{level.label}</span>
                                                <Badge badgeContent={level.count} color="primary" />
                                            </Box>
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<Refresh />}
                                    size="small"
                                >
                                    Refresh
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Download />}
                                    size="small"
                                >
                                    Export
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Log Level Tabs */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                    {logLevels.map((level, index) => (
                        <Tab 
                            key={level.value}
                            label={
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    {getLevelIcon(level.value as ServerLog['level'])}
                                    {level.label}
                                    <Chip 
                                        label={level.count} 
                                        size="small" 
                                        sx={{ ml: 1 }}
                                    />
                                </Box>
                            }
                        />
                    ))}
                </Tabs>
            </Box>

            {/* Logs Table */}
            <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
                <Table stickyHeader size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell width="100px">Time</TableCell>
                            <TableCell width="100px">Level</TableCell>
                            <TableCell width="150px">Source</TableCell>
                            <TableCell>Message</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredLogs.map((log) => (
                            <TableRow 
                                key={log.id}
                                hover
                                sx={{
                                    borderLeft: `3px solid ${getLevelColor(log.level)}`
                                }}
                            >
                                <TableCell>
                                    <Typography variant="caption">
                                        {formatTime(log.timestamp)}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        icon={getLevelIcon(log.level)}
                                        label={log.level}
                                        color={getLevelColor(log.level)}
                                        size="small"
                                        variant="outlined"
                                    />
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">
                                        {log.source}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">
                                        {log.message}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {filteredLogs.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <FilterList sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>
                        No logs found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Try adjusting your search or filter criteria
                    </Typography>
                </Box>
            )}

            {/* Log Statistics */}
            <Grid container spacing={2} sx={{ mt: 3 }}>
                <Grid  size={{ xs: 12, md: 6 }}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Log Statistics
                            </Typography>
                            <Grid container spacing={2}>
                                {logLevels.slice(1).map(level => (
                                    <Grid  size={{ xs: 6 }} key={level.value}>
                                        <Box sx={{ p: 1, bgcolor: 'background.default', borderRadius: 1 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                                {getLevelIcon(level.value as ServerLog['level'])}
                                                <Typography variant="caption">
                                                    {level.label}
                                                </Typography>
                                            </Box>
                                            <Typography variant="h6">
                                                {level.count}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {Math.round((level.count / mockLogs.length) * 100)}% of total
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>
                
                <Grid  size={{ xs: 12, md: 6 }}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Log Settings
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="body2">Log Retention</Typography>
                                    <Typography variant="body2" fontWeight="medium">30 days</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="body2">Max Log Size</Typography>
                                    <Typography variant="body2" fontWeight="medium">100 MB</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="body2">Log Rotation</Typography>
                                    <Typography variant="body2" fontWeight="medium">Daily</Typography>
                                </Box>
                                <Button variant="outlined" size="small" startIcon={<Schedule />}>
                                    Configure Logging
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default SystemLogs;