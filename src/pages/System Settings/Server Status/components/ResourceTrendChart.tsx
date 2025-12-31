// components/ResourceTrendChart.tsx
import React from 'react';
import {
    Card,
    CardContent,
    Typography,
    Box,
    ToggleButton,
    ToggleButtonGroup,
    Grid
} from '@mui/material';
import {
    Timeline,
    ShowChart,
    BarChart,
    AreaChart as AreaChartIcon
} from '@mui/icons-material';
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    BarChart as RechartsBarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';
import { ResourceTrend } from '../types/types';

interface ResourceTrendChartProps {
    data: ResourceTrend[];
}

const ResourceTrendChart: React.FC<ResourceTrendChartProps> = ({ data }) => {
    const [chartType, setChartType] = React.useState<'line' | 'area' | 'bar'>('line');
    const [timeRange, setTimeRange] = React.useState('6h');

    const handleChartTypeChange = (
        event: React.MouseEvent<HTMLElement>,
        newChartType: 'line' | 'area' | 'bar'
    ) => {
        if (newChartType !== null) {
            setChartType(newChartType);
        }
    };

    const handleTimeRangeChange = (
        event: React.MouseEvent<HTMLElement>,
        newTimeRange: string
    ) => {
        if (newTimeRange !== null) {
            setTimeRange(newTimeRange);
        }
    };

    const formatTime = (timestamp: Date) => {
        return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const renderChart = () => {
        const chartProps = {
            data,
            margin: { top: 5, right: 30, left: 20, bottom: 5 }
        };

        switch (chartType) {
            case 'line':
                return (
                    <LineChart {...chartProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                            dataKey="timestamp" 
                            tickFormatter={formatTime}
                            stroke="#666"
                        />
                        <YAxis stroke="#666" />
                        <Tooltip 
                            labelFormatter={formatTime}
                            formatter={(value: any) => [`${value}%`, 'Usage']}
                        />
                        <Legend />
                        <Line 
                            type="monotone" 
                            dataKey="cpu" 
                            name="CPU" 
                            stroke="#00c853" 
                            strokeWidth={2}
                            dot={{ r: 3 }}
                            activeDot={{ r: 6 }}
                        />
                        <Line 
                            type="monotone" 
                            dataKey="memory" 
                            name="Memory" 
                            stroke="#2196f3" 
                            strokeWidth={2}
                            dot={{ r: 3 }}
                        />
                        <Line 
                            type="monotone" 
                            dataKey="disk" 
                            name="Disk" 
                            stroke="#ff9800" 
                            strokeWidth={2}
                            dot={{ r: 3 }}
                        />
                    </LineChart>
                );
            case 'area':
                return (
                    <AreaChart {...chartProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                            dataKey="timestamp" 
                            tickFormatter={formatTime}
                            stroke="#666"
                        />
                        <YAxis stroke="#666" />
                        <Tooltip 
                            labelFormatter={formatTime}
                            formatter={(value: any) => [`${value}%`, 'Usage']}
                        />
                        <Legend />
                        <Area 
                            type="monotone" 
                            dataKey="cpu" 
                            name="CPU" 
                            stroke="#00c853" 
                            fill="#00c853" 
                            fillOpacity={0.3}
                            strokeWidth={2}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="memory" 
                            name="Memory" 
                            stroke="#2196f3" 
                            fill="#2196f3" 
                            fillOpacity={0.3}
                            strokeWidth={2}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="disk" 
                            name="Disk" 
                            stroke="#ff9800" 
                            fill="#ff9800" 
                            fillOpacity={0.3}
                            strokeWidth={2}
                        />
                    </AreaChart>
                );
            case 'bar':
                return (
                    <RechartsBarChart {...chartProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                            dataKey="timestamp" 
                            tickFormatter={formatTime}
                            stroke="#666"
                        />
                        <YAxis stroke="#666" />
                        <Tooltip 
                            labelFormatter={formatTime}
                            formatter={(value: any) => [`${value}%`, 'Usage']}
                        />
                        <Legend />
                        <Bar 
                            dataKey="cpu" 
                            name="CPU" 
                            fill="#00c853" 
                            radius={[2, 2, 0, 0]}
                        />
                        <Bar 
                            dataKey="memory" 
                            name="Memory" 
                            fill="#2196f3" 
                            radius={[2, 2, 0, 0]}
                        />
                        <Bar 
                            dataKey="disk" 
                            name="Disk" 
                            fill="#ff9800" 
                            radius={[2, 2, 0, 0]}
                        />
                    </RechartsBarChart>
                );
        }
    };

    return (
        <Card>
            <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Timeline /> Resource Trends
                    </Typography>
                    
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <ToggleButtonGroup
                            value={chartType}
                            exclusive
                            onChange={handleChartTypeChange}
                            size="small"
                        >
                            <ToggleButton value="line">
                                <ShowChart />
                            </ToggleButton>
                            <ToggleButton value="area">
                                <AreaChartIcon />
                            </ToggleButton>
                            <ToggleButton value="bar">
                                <BarChart />
                            </ToggleButton>
                        </ToggleButtonGroup>
                        
                        <ToggleButtonGroup
                            value={timeRange}
                            exclusive
                            onChange={handleTimeRangeChange}
                            size="small"
                        >
                            <ToggleButton value="1h">1H</ToggleButton>
                            <ToggleButton value="6h">6H</ToggleButton>
                            <ToggleButton value="24h">24H</ToggleButton>
                            <ToggleButton value="7d">7D</ToggleButton>
                        </ToggleButtonGroup>
                    </Box>
                </Box>
                
                <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        {renderChart()}
                    </ResponsiveContainer>
                </Box>
                
                {/* Mini Stats */}
                <Grid container spacing={2} sx={{ mt: 2 }}>
                    <Grid size={{ xs: 4 }}>
                        <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'success.light', borderRadius: 1 }}>
                            <Typography variant="caption" color="text.secondary">
                                Avg CPU
                            </Typography>
                            <Typography variant="h6" color="success.dark">
                                {Math.round(data.reduce((acc, d) => acc + d.cpu, 0) / data.length)}%
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 4 }}>
                        <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'info.light', borderRadius: 1 }}>
                            <Typography variant="caption" color="text.secondary">
                                Avg Memory
                            </Typography>
                            <Typography variant="h6" color="info.dark">
                                {Math.round(data.reduce((acc, d) => acc + d.memory, 0) / data.length)}%
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 4 }}>
                        <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'warning.light', borderRadius: 1 }}>
                            <Typography variant="caption" color="text.secondary">
                                Avg Disk
                            </Typography>
                            <Typography variant="h6" color="warning.dark">
                                {Math.round(data.reduce((acc, d) => acc + d.disk, 0) / data.length)}%
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );
};

export default ResourceTrendChart;