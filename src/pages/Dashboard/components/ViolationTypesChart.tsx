// components/ViolationTypesChart.tsx
import { Card, CardContent, Typography, Box, Chip, Grid } from '@mui/material';
import { Warning, Traffic, DirectionsCar, TwoWheeler, LocalPolice } from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useState } from 'react';

export const ViolationTypesChart = () => {
    const [timeRange, setTimeRange] = useState('today');

    const violationData = {
        today: [
            { name: 'No Helmet', value: 125, color: '#ff5252', icon: <TwoWheeler />, severity: 'high' },
            { name: 'Triple Riding', value: 85, color: '#ff9800', icon: <DirectionsCar />, severity: 'high' },
            { name: 'Red Light', value: 68, color: '#f44336', icon: <Traffic />, severity: 'critical' },
            { name: 'Seat Belt', value: 42, color: '#ffeb3b', icon: <DirectionsCar />, severity: 'medium' },
            { name: 'Wrong Way', value: 35, color: '#9c27b0', icon: <LocalPolice />, severity: 'critical' },
            { name: 'Over Speed', value: 92, color: '#2196f3', icon: <Warning />, severity: 'high' },
        ],
        week: [
            { name: 'No Helmet', value: 850, color: '#ff5252', icon: <TwoWheeler />, severity: 'high' },
            { name: 'Triple Riding', value: 620, color: '#ff9800', icon: <DirectionsCar />, severity: 'high' },
            { name: 'Red Light', value: 480, color: '#f44336', icon: <Traffic />, severity: 'critical' },
            { name: 'Seat Belt', value: 320, color: '#ffeb3b', icon: <DirectionsCar />, severity: 'medium' },
            { name: 'Wrong Way', value: 280, color: '#9c27b0', icon: <LocalPolice />, severity: 'critical' },
            { name: 'Over Speed', value: 650, color: '#2196f3', icon: <Warning />, severity: 'high' },
        ]
    };

    const data = violationData[timeRange as keyof typeof violationData];
    const totalViolations = data.reduce((acc, item) => acc + item.value, 0);

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'critical': return 'error';
            case 'high': return 'warning';
            case 'medium': return 'info';
            default: return 'default';
        }
    };

    return (
        <Card>
            <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Warning color="error" />
                        <Typography variant="h6">Traffic Violations</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <Chip
                            label="Today"
                            size="small"
                            color={timeRange === 'today' ? 'primary' : 'default'}
                            onClick={() => setTimeRange('today')}
                            clickable
                        />
                        <Chip
                            label="This Week"
                            size="small"
                            color={timeRange === 'week' ? 'primary' : 'default'}
                            onClick={() => setTimeRange('week')}
                            clickable
                        />
                    </Box>
                </Box>

                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ height: 250, position: 'relative' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={2}
                                        dataKey="value"
                                        labelLine={false}
                                        label={({ name, percent }) =>
                                            `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
                                        }

                                    >
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value: number) => [value, 'Violations']}
                                        contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <Box sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                textAlign: 'center'
                            }}>
                                <Typography variant="h4" fontWeight="bold" color="error">
                                    {totalViolations}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Total Violations
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ maxHeight: 250, overflow: 'auto', pr: 1 }}>
                            {data.map((violation, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2,
                                        p: 1.5,
                                        mb: 1,
                                        borderRadius: 2,
                                        bgcolor: 'background.default',
                                        transition: 'all 0.2s',
                                        '&:hover': {
                                            bgcolor: 'action.hover',
                                            transform: 'translateX(4px)'
                                        }
                                    }}
                                >
                                    <Box sx={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 2,
                                        bgcolor: `${violation.color}20`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {violation.icon}
                                    </Box>
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="body2" fontWeight="medium">
                                            {violation.name}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {violation.value} violations
                                        </Typography>
                                    </Box>
                                    <Box sx={{ textAlign: 'right' }}>
                                        <Chip
                                            label={`${((violation.value / totalViolations) * 100).toFixed(1)}%`}
                                            size="small"
                                            color={getSeverityColor(violation.severity)}
                                            variant="outlined"
                                        />
                                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                                            {violation.severity.toUpperCase()}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Grid>
                </Grid>

                <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 4 }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h6" color="error.main">
                                    {data.filter(v => v.severity === 'critical').reduce((acc, v) => acc + v.value, 0)}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Critical Violations
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 4 }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h6" color="warning.main">
                                    {data.filter(v => v.severity === 'high').reduce((acc, v) => acc + v.value, 0)}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    High Risk
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 4 }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h6" color="info.main">
                                    {data.filter(v => v.severity === 'medium').reduce((acc, v) => acc + v.value, 0)}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Medium Risk
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
            </CardContent>
        </Card>
    );
};