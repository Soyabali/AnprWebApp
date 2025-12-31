// components/VehicleDetectionChart.tsx
import React, { useState, useEffect } from 'react';
import {
    Card,
    CardContent,
    Typography,
    Box,
    Grid,
    Chip,
    Button,
    IconButton,
    Menu,
    MenuItem,
    TextField,
    FormControl,
    InputLabel,
    Select,
    SelectChangeEvent,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    LinearProgress,
    ToggleButton,
    ToggleButtonGroup,
    CircularProgress,
    Divider
} from '@mui/material';
import {
    Timeline,
    FilterList,
    Download,
    Refresh,
    CalendarToday,
    LocationOn,
    Videocam,
    Search,
    ArrowDropDown,
    BarChart,
    ShowChart,
    PieChart as PieChartIcon,
    Info,
    Warning,
    TrendingUp,
    Event,
    AccessTime
} from '@mui/icons-material';
import {
    BarChart as RechartsBarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as RechartsTooltip,
    Legend,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format, subDays, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isWithinInterval } from 'date-fns';

interface DetectionRecord {
    id: string;
    timestamp: Date;
    vehicleType: string;
    vehicleNumber: string;
    location: string;
    site: string;
    cameraId: string;
    confidence: number;
    status: 'detected' | 'verified' | 'alert';
    speed?: number;
    violationType?: string;
    imageUrl?: string;
}

interface DetectionStats {
    total: number;
    byVehicleType: { type: string; count: number; percentage: number }[];
    byLocation: { location: string; count: number; percentage: number }[];
    byHour: { hour: string; count: number }[];
    trendData: { date: string; count: number }[];
}

const VehicleDetectionChart: React.FC = () => {
    // State Management
    const [dateRange, setDateRange] = useState<'today' | 'yesterday' | 'week' | 'month' | 'custom'>('today');
    const [startDate, setStartDate] = useState<Date>(new Date());
    const [endDate, setEndDate] = useState<Date>(new Date());
    const [viewType, setViewType] = useState<'chart' | 'table' | 'both'>('both');
    const [chartType, setChartType] = useState<'bar' | 'line' | 'area' | 'pie'>('bar');
    const [filterVehicleType, setFilterVehicleType] = useState<string>('all');
    const [filterLocation, setFilterLocation] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
    const [selectedDetection, setSelectedDetection] = useState<DetectionRecord | null>(null);
    const [loading, setLoading] = useState(false);
    const [detections, setDetections] = useState<DetectionRecord[]>([]);
    const [stats, setStats] = useState<DetectionStats>({
        total: 0,
        byVehicleType: [],
        byLocation: [],
        byHour: [],
        trendData: []
    });

    // Mock Data Generation
    const generateMockData = () => {
        const vehicleTypes = ['Two Wheeler', 'Three Wheeler', 'Four Wheeler', 'Six Wheeler', 'Bus', 'Truck'];
        const locations = ['Agra Crossing', 'Main Gate Junction', 'Crime Branch Road', 'Office Square', 'Warehouse Road'];
        const sites = ['Agra', 'Main Gate', 'Crime Branch', 'Office', 'Warehouse'];
        const cameras = ['HQ-D00', 'HQ-Q10', 'CR-B05', 'OF-A12', 'WH-C08'];
        const violationTypes = ['None', 'Over Speed', 'No Helmet', 'Red Light', 'Wrong Way', 'Triple Riding'];

        const mockDetections: DetectionRecord[] = [];
        const now = new Date();

        for (let i = 0; i < 150; i++) {
            const hoursAgo = Math.floor(Math.random() * 24 * 7); // Random time within last 7 days
            const timestamp = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);
            const vehicleType = vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)];
            const location = locations[Math.floor(Math.random() * locations.length)];
            const site = sites[Math.floor(Math.random() * sites.length)];
            const cameraId = cameras[Math.floor(Math.random() * cameras.length)];

            mockDetections.push({
                id: `det-${Date.now()}-${i}`,
                timestamp,
                vehicleType,
                vehicleNumber: `UP-${Math.floor(Math.random() * 90)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${Math.floor(1000 + Math.random() * 9000)}`,
                location,
                site,
                cameraId,
                confidence: Math.floor(85 + Math.random() * 15),
                status: Math.random() > 0.7 ? 'alert' : Math.random() > 0.5 ? 'verified' : 'detected',
                speed: vehicleType === 'Two Wheeler' ? Math.floor(40 + Math.random() * 40) : Math.floor(50 + Math.random() * 50),
                violationType: Math.random() > 0.5 ? violationTypes[Math.floor(Math.random() * violationTypes.length)] : undefined,
                imageUrl: `https://example.com/detection-${i}.jpg`
            });
        }

        return mockDetections;
    };

    // Filter Detections based on date range and filters
    const filterDetections = () => {
        let filtered = [...detections];

        // Apply date range filter
        const now = new Date();
        let startFilter: Date;
        let endFilter: Date = now;

        switch (dateRange) {
            case 'today':
                startFilter = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                break;
            case 'yesterday':
                const yesterday = subDays(now, 1);
                startFilter = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());
                endFilter = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                break;
            case 'week':
                startFilter = startOfWeek(now);
                endFilter = endOfWeek(now);
                break;
            case 'month':
                startFilter = startOfMonth(now);
                endFilter = endOfMonth(now);
                break;
            case 'custom':
                startFilter = startDate;
                endFilter = endDate;
                break;
            default:
                startFilter = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        }

        filtered = filtered.filter(detection =>
            detection.timestamp >= startFilter && detection.timestamp <= endFilter
        );

        // Apply vehicle type filter
        if (filterVehicleType !== 'all') {
            filtered = filtered.filter(detection => detection.vehicleType === filterVehicleType);
        }

        // Apply location filter
        if (filterLocation !== 'all') {
            filtered = filtered.filter(detection => detection.location === filterLocation);
        }

        // Apply search filter
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filtered = filtered.filter(detection =>
                detection.vehicleNumber.toLowerCase().includes(term) ||
                detection.location.toLowerCase().includes(term) ||
                detection.site.toLowerCase().includes(term) ||
                detection.cameraId.toLowerCase().includes(term)
            );
        }

        return filtered;
    };

    // Calculate Statistics
    const calculateStats = (filteredDetections: DetectionRecord[]) => {
        const total = filteredDetections.length;

        // Group by vehicle type
        const vehicleTypeCounts = filteredDetections.reduce((acc, detection) => {
            acc[detection.vehicleType] = (acc[detection.vehicleType] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const byVehicleType = Object.entries(vehicleTypeCounts).map(([type, count]) => ({
            type,
            count,
            percentage: (count / total) * 100
        })).sort((a, b) => b.count - a.count);

        // Group by location
        const locationCounts = filteredDetections.reduce((acc, detection) => {
            acc[detection.location] = (acc[detection.location] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const byLocation = Object.entries(locationCounts).map(([location, count]) => ({
            location,
            count,
            percentage: (count / total) * 100
        })).sort((a, b) => b.count - a.count);

        // Group by hour
        const hourCounts: Record<string, number> = {};
        filteredDetections.forEach(detection => {
            const hour = format(detection.timestamp, 'HH:00');
            hourCounts[hour] = (hourCounts[hour] || 0) + 1;
        });

        const byHour = Object.entries(hourCounts)
            .map(([hour, count]) => ({ hour, count }))
            .sort((a, b) => a.hour.localeCompare(b.hour));

        // Generate trend data (last 7 days)
        const trendData = Array.from({ length: 7 }, (_, i) => {
            const date = subDays(new Date(), 6 - i);
            const dateStr = format(date, 'MMM dd');
            const count = filteredDetections.filter(d =>
                format(d.timestamp, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
            ).length;
            return { date: dateStr, count };
        });

        return {
            total,
            byVehicleType,
            byLocation,
            byHour,
            trendData
        };
    };

    // Initialize Data
    useEffect(() => {
        setLoading(true);
        const mockData = generateMockData();
        setDetections(mockData);
        const filtered = filterDetections();
        setStats(calculateStats(filtered));
        setLoading(false);
    }, []);

    // Update stats when filters change
    useEffect(() => {
        const filtered = filterDetections();
        setStats(calculateStats(filtered));
    }, [dateRange, startDate, endDate, filterVehicleType, filterLocation, searchTerm]);

    const handleDateRangeChange = (newRange: 'today' | 'yesterday' | 'week' | 'month' | 'custom') => {
        setDateRange(newRange);
        if (newRange !== 'custom') {
            const now = new Date();
            switch (newRange) {
                case 'today':
                    setStartDate(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
                    setEndDate(now);
                    break;
                case 'yesterday':
                    const yesterday = subDays(now, 1);
                    setStartDate(new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate()));
                    setEndDate(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
                    break;
                case 'week':
                    setStartDate(startOfWeek(now));
                    setEndDate(endOfWeek(now));
                    break;
                case 'month':
                    setStartDate(startOfMonth(now));
                    setEndDate(endOfMonth(now));
                    break;
            }
        }
    };

    const handleViewDetails = (detection: DetectionRecord) => {
        setSelectedDetection(detection);
        setDetailsDialogOpen(true);
    };

    const handleExportData = () => {
        const dataStr = JSON.stringify(filterDetections(), null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        const exportFileDefaultName = `vehicle-detections-${format(new Date(), 'yyyy-MM-dd')}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'alert': return 'error';
            case 'verified': return 'success';
            case 'detected': return 'info';
            default: return 'default';
        }
    };

    const getVehicleTypeColor = (type: string) => {
        switch (type) {
            case 'Two Wheeler': return '#ff5252';
            case 'Three Wheeler': return '#ff9800';
            case 'Four Wheeler': return '#2196f3';
            case 'Six Wheeler': return '#9c27b0';
            case 'Bus': return '#4caf50';
            case 'Truck': return '#795548';
            default: return '#757575';
        }
    };

    const renderChart = () => {
        const dataToShow = chartType === 'pie' ? stats.byVehicleType : stats.trendData;

        switch (chartType) {
            case 'bar':
                return (
                    <RechartsBarChart data={dataToShow}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis stroke="#666" />
                        <RechartsTooltip />
                        <Legend />
                        <Bar
                            dataKey="count"
                            name="Detections"
                            fill="#0077ff"
                            radius={[4, 4, 0, 0]}
                        />
                    </RechartsBarChart>
                );

            case 'line':
                return (
                    <LineChart data={dataToShow}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis stroke="#666" />
                        <RechartsTooltip />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="count"
                            name="Detections"
                            stroke="#00c853"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                );

            case 'area':
                return (
                    <AreaChart data={dataToShow}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis stroke="#666" />
                        <RechartsTooltip />
                        <Legend />
                        <Area
                            type="monotone"
                            dataKey="count"
                            name="Detections"
                            stroke="#ff9800"
                            fill="#ff9800"
                            fillOpacity={0.3}
                            strokeWidth={2}
                        />
                    </AreaChart>
                );

            case 'pie':
                return (
                    <PieChart>
                        <Pie
                            data={dataToShow}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ payload, percent }) =>
                                `${payload.type}: ${((percent ?? 0) * 100).toFixed(1)}%`
                            }

                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="count"
                        >
                            {stats.byVehicleType.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={getVehicleTypeColor(entry.type)} />
                            ))}
                        </Pie>
                        <RechartsTooltip />
                        <Legend />
                    </PieChart>
                );
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Card>
                <CardContent>
                    {/* Header Section */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Timeline color="primary" />
                            <Typography variant="h6">Vehicle Detection Analytics</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button
                                variant="outlined"
                                startIcon={<Download />}
                                onClick={handleExportData}
                                size="small"
                            >
                                Export
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<Refresh />}
                                onClick={() => setLoading(true)}
                                size="small"
                            >
                                Refresh
                            </Button>
                        </Box>
                    </Box>

                    {/* Filters Section */}
                    <Paper sx={{ p: 2, mb: 3, bgcolor: 'background.default' }}>
                        <Grid container spacing={2} alignItems="center">
                            {/* Date Range Selector */}
                            <Grid size={{ xs: 12, md: 3 }}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Date Range</InputLabel>
                                    <Select
                                        value={dateRange}
                                        label="Date Range"
                                        onChange={(e) => handleDateRangeChange(e.target.value as any)}
                                        startAdornment={<CalendarToday sx={{ mr: 1, color: 'action.active' }} />}
                                    >
                                        <MenuItem value="today">Today</MenuItem>
                                        <MenuItem value="yesterday">Yesterday</MenuItem>
                                        <MenuItem value="week">This Week</MenuItem>
                                        <MenuItem value="month">This Month</MenuItem>
                                        <MenuItem value="custom">Custom Range</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>

                            {/* Custom Date Range Picker */}
                            {dateRange === 'custom' && (
                                <>
                                    <Grid size={{ xs: 12, md: 3 }}>
                                        <DatePicker
                                            label="Start Date"
                                            value={startDate}
                                            onChange={(newValue) => newValue && setStartDate(newValue)}
                                            slotProps={{ textField: { size: 'small', fullWidth: true } }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3 }}>
                                        <DatePicker
                                            label="End Date"
                                            value={endDate}
                                            onChange={(newValue) => newValue && setEndDate(newValue)}
                                            slotProps={{ textField: { size: 'small', fullWidth: true } }}
                                        />
                                    </Grid>
                                </>
                            )}

                            {/* Vehicle Type Filter */}
                            <Grid size={{ xs: 12, md: 2 }}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Vehicle Type</InputLabel>
                                    <Select
                                        value={filterVehicleType}
                                        label="Vehicle Type"
                                        onChange={(e) => setFilterVehicleType(e.target.value)}
                                    >
                                        <MenuItem value="all">All Types</MenuItem>
                                        <MenuItem value="Two Wheeler">Two Wheeler</MenuItem>
                                        <MenuItem value="Three Wheeler">Three Wheeler</MenuItem>
                                        <MenuItem value="Four Wheeler">Four Wheeler</MenuItem>
                                        <MenuItem value="Six Wheeler">Six Wheeler</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>

                            {/* Location Filter */}
                            <Grid size={{ xs: 12, md: 2 }}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Location</InputLabel>
                                    <Select
                                        value={filterLocation}
                                        label="Location"
                                        onChange={(e) => setFilterLocation(e.target.value)}
                                    >
                                        <MenuItem value="all">All Locations</MenuItem>
                                        {stats.byLocation.map(loc => (
                                            <MenuItem key={loc.location} value={loc.location}>
                                                {loc.location}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            {/* Search */}
                            <Grid size={{ xs: 12, md: 2 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Search..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    InputProps={{
                                        startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />
                                    }}
                                />
                            </Grid>
                        </Grid>
                    </Paper>

                    {/* Quick Stats */}
                    <Box sx={{ mb: 3 }}>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 6, md: 2 }}>
                                <Paper sx={{ p: 2, textAlign: 'center' }}>
                                    <Typography variant="h4" color="primary.main">
                                        {stats.total}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Total Detections
                                    </Typography>
                                </Paper>
                            </Grid>

                            {stats.byVehicleType.slice(0, 4).map((item, index) => (
                                <Grid size={{ xs: 6, md: 2 }} key={index}>
                                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                                        <Typography variant="h4" sx={{ color: getVehicleTypeColor(item.type) }}>
                                            {item.count}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {item.type}
                                        </Typography>
                                        <LinearProgress
                                            variant="determinate"
                                            value={item.percentage}
                                            sx={{ mt: 1, height: 4 }}
                                        />
                                    </Paper>
                                </Grid>
                            ))}

                            <Grid size={{ xs: 6, md: 2 }}>
                                <Paper sx={{ p: 2, textAlign: 'center' }}>
                                    <Typography variant="h4">
                                        {stats.byLocation.length}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Locations
                                    </Typography>
                                </Paper>
                            </Grid>
                        </Grid>
                    </Box>

                    {/* View Controls */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <ToggleButtonGroup
                            value={viewType}
                            exclusive
                            onChange={(e, newView) => newView && setViewType(newView)}
                            size="small"
                        >
                            <ToggleButton value="chart">
                                <BarChart /> Chart Only
                            </ToggleButton>
                            <ToggleButton value="table">
                                <FilterList /> Table Only
                            </ToggleButton>
                            <ToggleButton value="both">
                                <ShowChart /> Both
                            </ToggleButton>
                        </ToggleButtonGroup>

                        <ToggleButtonGroup
                            value={chartType}
                            exclusive
                            onChange={(e, newType) => newType && setChartType(newType)}
                            size="small"
                        >
                            <ToggleButton value="bar">
                                <BarChart />
                            </ToggleButton>
                            <ToggleButton value="line">
                                <ShowChart />
                            </ToggleButton>
                            <ToggleButton value="area">
                                <Timeline />
                            </ToggleButton>
                            <ToggleButton value="pie">
                                <PieChartIcon />
                            </ToggleButton>
                        </ToggleButtonGroup>
                    </Box>

                    {/* Main Content Area */}
                    <Grid container spacing={3}>
                        {/* Chart Section */}
                        {(viewType === 'chart' || viewType === 'both') && (
                            <Grid size={{ xs: 12, md: viewType === 'both' ? 8 : 12 }} >
                                <Paper sx={{ p: 2, height: 400 }}>
                                    {loading ? (
                                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                                            <CircularProgress />
                                        </Box>
                                    ) : (
                                        <ResponsiveContainer width="100%" height="100%">
                                            {renderChart()}
                                        </ResponsiveContainer>
                                    )}
                                </Paper>
                            </Grid>
                        )}

                        {/* Side Stats */}
                        {(viewType === 'chart' || viewType === 'both') && viewType === 'both' && (
                            <Grid size={{ xs: 12, md: 4 }}>
                                <Paper sx={{ p: 2, height: 400, overflow: 'auto' }}>
                                    <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <LocationOn /> Top Locations
                                    </Typography>

                                    {stats.byLocation.slice(0, 5).map((location, index) => (
                                        <Box key={index} sx={{ mb: 2 }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                                <Typography variant="body2">{location.location}</Typography>
                                                <Typography variant="body2" fontWeight="bold">{location.count}</Typography>
                                            </Box>
                                            <LinearProgress
                                                variant="determinate"
                                                value={location.percentage}
                                                sx={{ height: 6, borderRadius: 3 }}
                                            />
                                        </Box>
                                    ))}

                                    <Divider sx={{ my: 2 }} />

                                    <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <AccessTime /> Peak Hours
                                    </Typography>

                                    {stats.byHour.sort((a, b) => b.count - a.count).slice(0, 3).map((hour, index) => (
                                        <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                            <Typography variant="body2">{hour.hour}</Typography>
                                            <Chip label={hour.count} size="small" />
                                        </Box>
                                    ))}
                                </Paper>
                            </Grid>
                        )}

                        {/* Table Section */}
                        {(viewType === 'table' || viewType === 'both') && (
                            <Grid size={{ xs: 12, md: 12 }}>
                                <Paper sx={{ p: 2 }}>
                                    <Typography variant="subtitle2" gutterBottom>
                                        Detection Records ({filterDetections().length} records)
                                    </Typography>

                                    <TableContainer sx={{ maxHeight: 400 }}>
                                        <Table stickyHeader size="small">
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Time</TableCell>
                                                    <TableCell>Vehicle</TableCell>
                                                    <TableCell>Number</TableCell>
                                                    <TableCell>Location</TableCell>
                                                    <TableCell>Site</TableCell>
                                                    <TableCell>Camera</TableCell>
                                                    <TableCell>Status</TableCell>
                                                    <TableCell>Speed</TableCell>
                                                    <TableCell>Violation</TableCell>
                                                    <TableCell align="right">Actions</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {filterDetections().slice(0, 10).map((detection) => (
                                                    <TableRow key={detection.id} hover>
                                                        <TableCell>
                                                            <Typography variant="caption" display="block">
                                                                {format(detection.timestamp, 'HH:mm')}
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary">
                                                                {format(detection.timestamp, 'MMM dd')}
                                                            </Typography>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={detection.vehicleType}
                                                                size="small"
                                                                sx={{
                                                                    bgcolor: `${getVehicleTypeColor(detection.vehicleType)}20`,
                                                                    color: getVehicleTypeColor(detection.vehicleType)
                                                                }}
                                                            />
                                                        </TableCell>
                                                        <TableCell>
                                                            <Typography variant="body2" fontFamily="monospace">
                                                                {detection.vehicleNumber}
                                                            </Typography>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                                <LocationOn fontSize="small" color="action" />
                                                                <Typography variant="body2">{detection.location}</Typography>
                                                            </Box>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Chip label={detection.site} size="small" variant="outlined" />
                                                        </TableCell>
                                                        <TableCell>
                                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                                <Videocam fontSize="small" color="action" />
                                                                <Typography variant="body2">{detection.cameraId}</Typography>
                                                            </Box>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={detection.status}
                                                                size="small"
                                                                color={getStatusColor(detection.status)}
                                                            />
                                                        </TableCell>
                                                        <TableCell>
                                                            <Typography variant="body2">
                                                                {detection.speed} km/h
                                                            </Typography>
                                                        </TableCell>
                                                        <TableCell>
                                                            {detection.violationType && detection.violationType !== 'None' ? (
                                                                <Chip
                                                                    label={detection.violationType}
                                                                    size="small"
                                                                    color="error"
                                                                    variant="outlined"
                                                                />
                                                            ) : (
                                                                <Typography variant="caption" color="text.secondary">
                                                                    None
                                                                </Typography>
                                                            )}
                                                        </TableCell>
                                                        <TableCell align="right">
                                                            <Button
                                                                size="small"
                                                                onClick={() => handleViewDetails(detection)}
                                                            >
                                                                Details
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Paper>
                            </Grid>
                        )}
                    </Grid>

                    {/* Date Range Summary */}
                    <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                        <Typography variant="subtitle2" gutterBottom>
                            Date Range Summary
                        </Typography>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 3 }}>
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Selected Range
                                    </Typography>
                                    <Typography variant="body2" fontWeight="medium">
                                        {format(startDate, 'MMM dd, yyyy')} - {format(endDate, 'MMM dd, yyyy')}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 12, md: 3 }}>
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Average Daily Detections
                                    </Typography>
                                    <Typography variant="body2" fontWeight="medium">
                                        {Math.round(stats.total / 7).toLocaleString()}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 12, md: 3 }}>
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Peak Detection Time
                                    </Typography>
                                    <Typography variant="body2" fontWeight="medium">
                                        {stats.byHour.length > 0 ? stats.byHour.sort((a, b) => b.count - a.count)[0].hour : 'N/A'}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 12, md: 3 }}>
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Most Common Vehicle
                                    </Typography>
                                    <Typography variant="body2" fontWeight="medium">
                                        {stats.byVehicleType.length > 0 ? stats.byVehicleType[0].type : 'N/A'}
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                </CardContent>
            </Card>

            {/* Detection Details Dialog */}
            <Dialog
                open={detailsDialogOpen}
                onClose={() => setDetailsDialogOpen(false)}
                maxWidth="md"
                fullWidth
            >
                {selectedDetection && (
                    <>
                        <DialogTitle>
                            Detection Details
                            <Typography variant="caption" display="block" color="text.secondary">
                                ID: {selectedDetection.id}
                            </Typography>
                        </DialogTitle>

                        <DialogContent>
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Paper sx={{ p: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Vehicle Information
                                        </Typography>
                                        <Grid container spacing={2}>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Type
                                                </Typography>
                                                <Typography variant="body2">
                                                    {selectedDetection.vehicleType}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Number Plate
                                                </Typography>
                                                <Typography variant="body2" fontFamily="monospace">
                                                    {selectedDetection.vehicleNumber}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Speed
                                                </Typography>
                                                <Typography variant="body2">
                                                    {selectedDetection.speed} km/h
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Confidence
                                                </Typography>
                                                <Typography variant="body2">
                                                    {selectedDetection.confidence}%
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Paper>
                                </Grid>

                                <Grid size={{ xs: 6, md: 6 }}>
                                    <Paper sx={{ p: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Location Information
                                        </Typography>
                                        <Grid container spacing={2}>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Site
                                                </Typography>
                                                <Typography variant="body2">
                                                    {selectedDetection.site}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Location
                                                </Typography>
                                                <Typography variant="body2">
                                                    {selectedDetection.location}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Camera
                                                </Typography>
                                                <Typography variant="body2">
                                                    {selectedDetection.cameraId}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Time
                                                </Typography>
                                                <Typography variant="body2">
                                                    {format(selectedDetection.timestamp, 'HH:mm:ss')}
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Paper>
                                </Grid>

                                {selectedDetection.violationType && selectedDetection.violationType !== 'None' && (
                                    <Grid size={{ xs: 12 }}>
                                        <Alert severity="error" icon={<Warning />}>
                                            <Typography variant="subtitle2">
                                                Violation Detected: {selectedDetection.violationType}
                                            </Typography>
                                        </Alert>
                                    </Grid>
                                )}

                                <Grid size={{ xs: 12 }}>
                                    <Paper sx={{ p: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Detection Image
                                        </Typography>
                                        <Box sx={{
                                            height: 200,
                                            bgcolor: 'grey.100',
                                            borderRadius: 1,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Detection Image Preview
                                            </Typography>
                                        </Box>
                                    </Paper>
                                </Grid>
                            </Grid>
                        </DialogContent>

                        <DialogActions>
                            <Button onClick={() => setDetailsDialogOpen(false)}>Close</Button>
                            <Button variant="contained" onClick={() => {
                                // Handle action for violation
                                console.log('Take action on violation:', selectedDetection.id);
                                setDetailsDialogOpen(false);
                            }}>
                                Take Action
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>
        </LocalizationProvider>
    );
};

export default VehicleDetectionChart;