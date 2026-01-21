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
  IconButton,
  Button,
  Stack,
  Skeleton,
} from '@mui/material';
import {
  Memory,
  Storage,
  Refresh,
  CheckCircle,
  Error,
  Warning,
  Info,
  Terminal,
  Speed,
  InfoOutlined,
  DesktopWindows,
  StorageOutlined,
  MemoryOutlined,
  AccessTime,
  Apps,
  Code,
  Build
} from '@mui/icons-material';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { getApi } from '../../../Repository/Api';
import { HealthMetric, MetricCardProps, SystemData } from './types/types';
import endPoints from '../../../Repository/apiConfig';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { formatBytes, formatUptime, getSeverityColor, getStatusColorServer } from '../../../utils/utils';
import { MetricCardSkeleton, SectionSkeleton } from '../../../components/Skeleton/ServerSkeleton';

export const getStatusIcon = (status: string) => {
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
  <Card sx={{
    height: '100%',
    borderRadius: "5px",
    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.08)',
    }
  }}>
    <CardContent sx={{ p: 2.5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 600, fontSize: '1rem' }}>
          {title}
        </Typography>
        <Box sx={{
          color: `${color}.main`,
          backgroundColor: `${color}.50`,
          borderRadius: '50%',
          width: 32,
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {React.cloneElement(icon as React.ReactElement, { fontSize: 'small' } as any)}
        </Box>
      </Box>

      <Typography variant="h4" fontWeight={700} sx={{ mb: 0.5 }}>
        {value}
      </Typography>

      {subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', opacity: 0.8 }}>
          {subtitle}
        </Typography>
      )}

      {progress !== undefined && (
        <Box sx={{ mt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
              Usage
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              {progress.toFixed(1)}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progress > 100 ? 100 : progress}
            color={progressColor}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: `${progressColor}.100`,
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
              }
            }}
          />
        </Box>
      )}
    </CardContent>
  </Card>
);

const InfoItem = ({ icon, label, value, color = 'primary' }: {
  icon: React.ReactNode,
  label: string,
  value: string | React.ReactNode,
  color?: string
}) => (
  <Box sx={{
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    p: 1.5,
    borderRadius: '5px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0'
  }}>
    <Box sx={{
      color: `${color}.main`,
      backgroundColor: `${color}.50`,
      borderRadius: '50%',
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {React.cloneElement(icon as React.ReactElement, { fontSize: 'small' } as any)}
    </Box>
    <Box sx={{ flex: 1 }}>
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, display: 'block' }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
        {value}
      </Typography>
    </Box>
  </Box>
);

// ==================== MAIN COMPONENT ====================
const ServerStatusPage: React.FC = () => {
  const [systemData, setSystemData] = useState<SystemData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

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
    const intervalId = setInterval(fetchSystemHealth, 30000);
    return () => clearInterval(intervalId);
  }, [fetchSystemHealth]);

  if (loading) {
    return (
      <DashboardLayout>
        <Box>
          {/* Header Skeleton */}
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <Skeleton variant="circular" width={40} height={40} />
              <Skeleton variant="text" width={240} height={30} />
              <Skeleton variant="text" width={120} height={20} />
            </Box>
            <Box display="flex" gap={2}>
              <Skeleton variant="rectangular" width={120} height={36} sx={{ borderRadius: 5 }} />
              <Skeleton variant="rectangular" width={100} height={36} sx={{ borderRadius: 5 }} />
            </Box>
          </Box>

          {/* Metrics Skeleton */}
          <Grid container spacing={3} mb={2}>
            {[1, 2, 3].map((i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                <MetricCardSkeleton />
              </Grid>
            ))}
          </Grid>

          {/* Detail Sections Skeleton */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 8 }}>
              <SectionSkeleton rows={6} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <SectionSkeleton rows={4} />
            </Grid>
          </Grid>

          {/* Footer Skeleton */}
          <Box mt={2} p={2}>
            <Skeleton variant="text" width="60%" height={20} />
            <Skeleton variant="text" width="40%" height={20} />
          </Box>
        </Box>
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
        {/* Header - UNCHANGED */}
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
              color={getStatusColorServer(status)}
              variant="outlined"
              sx={{ borderRadius: "5px" }}
            />
            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={fetchSystemHealth}
              disabled={loading}
              sx={{ borderRadius: "5px" }}
            >
              {loading ? <CircularProgress size={20} /> : 'Refresh'}
            </Button>
          </Stack>
        </Box>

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

        {/* Detailed Information Section */}
        <Grid container spacing={3}>
          {/* System Information - All data shown without expand */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Card sx={{
              borderRadius: "5px",
              background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
              border: '1px solid #e2e8f0',
              height: '100%'
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Terminal sx={{ color: 'primary.main', fontSize: 24 }} />
                  <Typography variant="h6" fontWeight={600}>
                    System Information
                  </Typography>
                </Box>

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<DesktopWindows />}
                      label="Operating System"
                      value={system.os.system}
                      color="primary"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Build />}
                      label="Kernel Version"
                      value={system.os.release}
                      color="primary"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Code />}
                      label="Kernel Build"
                      value={system.os.version}
                      color="primary"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<MemoryOutlined />}
                      label="Memory Total"
                      value={formatBytes(system.memory.total)}
                      color="info"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<MemoryOutlined />}
                      label="Memory Used"
                      value={formatBytes(system.memory.used)}
                      color={getSeverityColor(system.memory.percent)}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<StorageOutlined />}
                      label="Disk Total"
                      value={formatBytes(system.disk.total)}
                      color="info"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<StorageOutlined />}
                      label="Disk Used"
                      value={formatBytes(system.disk.used)}
                      color={getSeverityColor(system.disk.percent)}
                    />
                  </Grid>
                </Grid>

                {/* Memory and Disk Usage Visualization */}
                <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid #e2e8f0' }}>
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1.5 }}>
                    Resource Usage Visualization
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            Memory Usage
                          </Typography>
                          <Typography variant="caption" fontWeight={600}>
                            {system.memory.percent.toFixed(1)}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={system.memory.percent}
                          color={getSeverityColor(system.memory.percent)}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: `${getSeverityColor(system.memory.percent)}.100`,
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                          {formatBytes(system.memory.used)} / {formatBytes(system.memory.total)}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            Disk Usage
                          </Typography>
                          <Typography variant="caption" fontWeight={600}>
                            {system.disk.percent.toFixed(1)}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={system.disk.percent}
                          color={getSeverityColor(system.disk.percent)}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: `${getSeverityColor(system.disk.percent)}.100`,
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                          {formatBytes(system.disk.used)} / {formatBytes(system.disk.total)}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Process Information - All data shown without expand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{
              borderRadius: "5px",
              background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
              border: '1px solid #e2e8f0',
              height: '100%'
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Speed sx={{ color: 'primary.main', fontSize: 24 }} />
                  <Typography variant="h6" fontWeight={600}>
                    Application Process
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <InfoItem
                    icon={<Apps />}
                    label="Process ID"
                    value={process.pid}
                    color="primary"
                  />

                  <Box sx={{
                    p: 1.5,
                    borderRadius: '5px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, display: 'block', mb: 1 }}>
                      CPU Usage
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={process.cpu_percent}
                        color={getSeverityColor(process.cpu_percent)}
                        sx={{
                          flex: 1,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: `${getSeverityColor(process.cpu_percent)}.100`,
                        }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 700, minWidth: 50, color: getSeverityColor(process.cpu_percent) + '.main' }}>
                        {process.cpu_percent.toFixed(1)}%
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{
                    p: 1.5,
                    borderRadius: '5px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, display: 'block', mb: 1 }}>
                      Memory Usage
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={process.memory_percent}
                        color={getSeverityColor(process.memory_percent * 100)}
                        sx={{
                          flex: 1,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: `${getSeverityColor(process.memory_percent * 100)}.100`,
                        }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 700, minWidth: 50, color: getSeverityColor(process.memory_percent * 100) + '.main' }}>
                        {process.memory_percent.toFixed(2)}%
                      </Typography>
                    </Box>
                  </Box>

                  <InfoItem
                    icon={<AccessTime />}
                    label="Uptime"
                    value={
                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {formatUptime(process.uptime_seconds)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {process.uptime_seconds.toFixed(0)} seconds
                        </Typography>
                      </Box>
                    }
                    color="success"
                  />
                </Box>

                {/* Process Health Summary */}
                <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #e2e8f0' }}>
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1.5 }}>
                    Process Health
                  </Typography>
                  <Box sx={{
                    p: 1.5,
                    borderRadius: '5px',
                    backgroundColor: getSeverityColor(Math.max(process.cpu_percent, process.memory_percent * 100)) + '.50',
                    border: '1px solid',
                    borderColor: getSeverityColor(Math.max(process.cpu_percent, process.memory_percent * 100)) + '.200'
                  }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Overall Process Status
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {Math.max(process.cpu_percent, process.memory_percent * 100) < 70 ? 'Healthy' :
                        Math.max(process.cpu_percent, process.memory_percent * 100) < 90 ? 'Warning' : 'Critical'}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Footer */}
        <Box sx={{
          mt: 2,
          pt: 2,
          borderTop: 1,
          borderColor: 'divider',
          bgcolor: '#f8fafc',
          borderRadius: '5px',
          p: 2
        }}>
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <InfoOutlined fontSize="small" />
                <Box>
                  <span style={{ fontWeight: 600 }}>System monitoring</span> updates every 30 seconds •
                  Auto-refresh enabled • Last updated: {lastUpdated.toLocaleTimeString()}
                </Box>
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'right', fontWeight: 500 }}>
                Server Time: {new Date(systemData.timestamp * 1000).toLocaleString()}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </DashboardLayout>
  );
};

export default ServerStatusPage;