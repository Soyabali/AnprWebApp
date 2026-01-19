import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Button,
  Stack,
} from '@mui/material';
import {
  Memory,
  Storage,
  Refresh,
  CheckCircle,
  Error,
  Warning,
  Info,
  ExpandMore,
  ExpandLess
} from '@mui/icons-material';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { getApi } from '../../../Repository/Api';
import { HealthMetric, MetricCardProps, SystemData } from './types/types';
import endPoints from '../../../Repository/apiConfig';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// ==================== UTILITY FUNCTIONS ====================
const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const formatUptime = (seconds: number): string => {
  const days = Math.floor(seconds / (24 * 3600));
  const hours = Math.floor((seconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else {
    return `${minutes}m`;
  }
};

const getSeverityColor = (percent: number): 'success' | 'warning' | 'error' => {
  if (percent < 70) return 'success';
  if (percent < 90) return 'warning';
  return 'error';
};

const getStatusColor = (
  status: string
): 'success' | 'error' | 'warning' | 'info' => {
  switch (status) {
    case 'ok':
      return 'success';
    case 'error':
      return 'error';
    case 'warning':
      return 'warning';
    default:
      return 'info';
  }
};


const getStatusIcon = (status: string) => {
  switch (status) {
    case 'ok': return <CheckCircle fontSize="small" />;
    case 'error': return <Error fontSize="small" />;
    case 'warning': return <Warning fontSize="small" />;
    default: return <Info fontSize="small" />;
  }
};

// ==================== COMPONENTS ====================
const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  color = 'primary',
  progress,
  progressColor = 'primary'
}) => (
  <Card sx={{ height: '100%', borderRadius: "5px" }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>
        <Box sx={{ color: `${color}.main` }}>
          {icon}
        </Box>
      </Box>

      <Typography variant="h4" gutterBottom>
        {value}
      </Typography>

      {subtitle && (
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      )}

      {progress !== undefined && (
        <Box sx={{ mt: 2 }}>
          <LinearProgress
            variant="determinate"
            value={progress > 100 ? 100 : progress}
            color={progressColor}
            sx={{ height: 6, borderRadius: 3 }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
            {progress.toFixed(1)}%
          </Typography>
        </Box>
      )}
    </CardContent>
  </Card>
);

// ==================== MAIN COMPONENT ====================
const ServerStatusPage: React.FC = () => {
  const [systemData, setSystemData] = useState<SystemData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const navigate = useNavigate()

  const fetchSystemHealth = useCallback(async () => {
    await getApi<SystemData>(
      endPoints.getserverOverview, {
      setLoading,
      useAuth: true,
      errorMsg: "Failed to fetch server data!",
      additionalFunctions: [
        (res) => {
          setSystemData(res);
          setLastUpdated(new Date());
        },
      ],
    }
    );
  }, []);

  useEffect(() => {
    fetchSystemHealth();
    // Auto-refresh every 30 seconds
    const intervalId = setInterval(fetchSystemHealth, 30000);
    return () => clearInterval(intervalId);
  }, [fetchSystemHealth]);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (loading && !systemData) {
    return (
      <DashboardLayout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <CircularProgress />
        </Box>
      </DashboardLayout>
    );
  }

  if (error && !systemData) {
    return (
      <DashboardLayout>
        <Alert severity="error" sx={{ m: 2 }}>
          {error}
        </Alert>
      </DashboardLayout>
    );
  }

  if (!systemData) {
    return (
      <DashboardLayout>
        <Alert severity="warning" sx={{ m: 2 }}>
          No system health data available
        </Alert>
      </DashboardLayout>
    );
  }

  const { system, process, status } = systemData;

  // Prepare metrics
  const metrics: HealthMetric[] = [
    {
      label: 'CPU Usage',
      value: system.cpu_percent,
      unit: '%',
      icon: <Memory />,
      color: getSeverityColor(system.cpu_percent),
      severity: system.cpu_percent > 90 ? 'high' : system.cpu_percent > 70 ? 'medium' : 'low'
    },
    {
      label: 'Memory Usage',
      value: system.memory.percent,
      total: system.memory.total,
      unit: '%',
      icon: <Memory />,
      color: getSeverityColor(system.memory.percent),
      severity: system.memory.percent > 90 ? 'high' : system.memory.percent > 70 ? 'medium' : 'low'
    },
    {
      label: 'Disk Usage',
      value: system.disk.percent,
      total: system.disk.total,
      unit: '%',
      icon: <Storage />,
      color: getSeverityColor(system.disk.percent),
      severity: system.disk.percent > 90 ? 'high' : system.disk.percent > 70 ? 'medium' : 'low'
    }
  ];

  return (
    <DashboardLayout>
      <Box>
        {/* Header */}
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
                System Health Dashboard
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <Chip
              icon={getStatusIcon(status)}
              label={status.toUpperCase()}
              color={getStatusColor(status)}
              variant="outlined"
            />
            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={fetchSystemHealth}
              disabled={loading}
            >
              {loading ? <CircularProgress size={20} /> : 'Refresh'}
            </Button>
          </Stack>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Key Metrics */}
        <Grid container spacing={3} sx={{ mb: 2 }}>
          {metrics.map((metric, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <MetricCard
                title={metric.label}
                value={`${metric.value.toFixed(1)}${metric.unit}`}
                subtitle={metric.total ? `${formatBytes(system.memory.used)} / ${formatBytes(metric.total)}` : undefined}
                icon={metric.icon}
                color={metric.color}
                progress={metric.value}
                progressColor={metric.severity === 'high' ? 'error' : metric.severity === 'medium' ? 'warning' : 'success'}
              />
            </Grid>
          ))}
        </Grid>

        {/* Detailed System Information */}
        <Grid container spacing={3}>
          {/* System Information */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Card sx={{ borderRadius: "5px" }}>
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: 2,
                    cursor: 'pointer'
                  }}
                  onClick={() => toggleSection('system')}
                >
                  <Typography variant="h6" fontWeight={600}>
                    System Information
                  </Typography>
                  <IconButton size="small">
                    {expandedSection === 'system' ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </Box>

                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableBody>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>Operating System</TableCell>
                        <TableCell>{system.os.system}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>Kernel Version</TableCell>
                        <TableCell>{system.os.release}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>Kernel Build</TableCell>
                        <TableCell>{system.os.version}</TableCell>
                      </TableRow>

                      {expandedSection === 'system' && (
                        <>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 600 }}>Memory Total</TableCell>
                            <TableCell>{formatBytes(system.memory.total)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 600 }}>Memory Used</TableCell>
                            <TableCell>{formatBytes(system.memory.used)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 600 }}>Disk Total</TableCell>
                            <TableCell>{formatBytes(system.disk.total)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 600 }}>Disk Used</TableCell>
                            <TableCell>{formatBytes(system.disk.used)}</TableCell>
                          </TableRow>
                        </>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Process Information */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: "5px" }}>
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: 2,
                    cursor: 'pointer'
                  }}
                  onClick={() => toggleSection('process')}
                >
                  <Typography variant="h6" fontWeight={600}>
                    Application Process
                  </Typography>
                  <IconButton size="small">
                    {expandedSection === 'process' ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </Box>

                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableBody>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>Process ID</TableCell>
                        <TableCell>{process.pid}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>CPU Usage</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={process.cpu_percent}
                              color={getSeverityColor(process.cpu_percent)}
                              sx={{ flex: 1, height: 6, borderRadius: 3 }}
                            />
                            <Typography variant="body2">{process.cpu_percent.toFixed(1)}%</Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>Memory Usage</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={process.memory_percent}
                              color={getSeverityColor(process.memory_percent * 100)}
                              sx={{ flex: 1, height: 6, borderRadius: 3 }}
                            />
                            <Typography variant="body2">{process.memory_percent.toFixed(2)}%</Typography>
                          </Box>
                        </TableCell>
                      </TableRow>

                      {expandedSection === 'process' && (
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Uptime</TableCell>
                          <TableCell>
                            <Tooltip title={`${process.uptime_seconds.toFixed(0)} seconds`}>
                              <span>{formatUptime(process.uptime_seconds)}</span>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Health Status Summary */}
        <Card sx={{ mt: 2, borderRadius: "5px" }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Health Status
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Chip
                    label="SYSTEM"
                    color={getSeverityColor(system.cpu_percent)}
                    sx={{ mb: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    CPU: {system.cpu_percent.toFixed(1)}%
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Chip
                    label="MEMORY"
                    color={getSeverityColor(system.memory.percent)}
                    sx={{ mb: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    Usage: {system.memory.percent.toFixed(1)}%
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Chip
                    label="DISK"
                    color={getSeverityColor(system.disk.percent)}
                    sx={{ mb: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    Usage: {system.disk.percent.toFixed(1)}%
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Footer */}
        <Box sx={{ mt: 2, pt: 1, borderTop: 1, borderColor: 'divider', bgcolor:"#0077ff" }}>
          <Typography variant="body2" color="text.secondary" align="center" sx={{color:"black", fontWeight:'800'}}>
            System monitoring updates every 30 seconds • Timestamp: {new Date(systemData.timestamp * 1000).toLocaleString()}
          </Typography>
        </Box>
      </Box>
    </DashboardLayout>
  );
};

export default ServerStatusPage;