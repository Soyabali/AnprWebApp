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
  // Speed,
  InfoOutlined,
  DesktopWindows,
  StorageOutlined,
  MemoryOutlined,
  // AccessTime,
  // Apps,
  Code,
  Build,
  LinearScale,
  Thermostat,
  Power,
} from '@mui/icons-material';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { getApi } from '../../../Repository/Api';
import { MetricCardProps, SystemData } from './types/types';
import endPoints from '../../../Repository/apiConfig';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {  getSeverityColor, getStatusColorServer } from '../../../utils/utils';
import { MetricCardSkeleton, SectionSkeleton } from '../../../components/Skeleton/ServerSkeleton';

export const getStatusIcon = (status: string) => {
  switch (status) {
    case 'ok': return <CheckCircle fontSize="small" />;
    case 'error': return <Error fontSize="small" />;
    case 'warning': return <Warning fontSize="small" />;
    default: return <Info fontSize="small" />;
  }
};

// Helper function to format GB values
const formatGB = (value: number): string => {
  return `${value.toFixed(1)} GB`;
};

// Helper function to format temperature
const formatTemperature = (temp: number): string => {
  return `${temp}°C`;
};

// Helper function to get GPU power status
const getGPUPowerStatus = (power: { draw_watts: number | null; limit_watts: number | null }) => {
  if (power.draw_watts === null && power.limit_watts === null) {
    return "N/A";
  }
  return `${power.draw_watts || 'N/A'}W / ${power.limit_watts || 'N/A'}W`;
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
              {typeof progress === 'number' ? `${progress.toFixed(1)}%` : progress}
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={typeof progress === 'number' ? (progress > 100 ? 100 : progress) : 0}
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

          {/* Metrics Skeleton - Updated for 4 cards */}
          <Grid container spacing={3} mb={2}>
            {[1, 2, 3, 4].map((i) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                <MetricCardSkeleton />
              </Grid>
            ))}
          </Grid>

          {/* Detail Sections Skeleton */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 12 }}>
              <SectionSkeleton rows={8} />
            </Grid>
            {/* <Grid size={{ xs: 12, md: 4 }}>
              <SectionSkeleton rows={4} />
            </Grid> */}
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

  // const { system, process, status } = systemData;
  const { system, status } = systemData;

  // Get values directly from the API response
  const cpuPercent = system.cpu.system_usage_percent;
  const memoryPercent = system.memory.usage_percent;
  const diskPercent = system.disk.usage_percent;
  const gpuMemoryPercent = system.gpu.memory.usage_percent;
  const gpuUtilization = system.gpu.utilization.gpu_percent;

  return (
    <DashboardLayout>
      <Box>
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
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
              <ArrowBackIcon sx={{ fontSize: "20px" }} />
            </IconButton>

            <Box>
              <Typography component="h2"
                sx={{
                  fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                  fontWeight: 600,
                  color: "text.primary",
                  lineHeight: 1.3,
                }}>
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

        {/* Key Metrics - 4 Cards */}
        <Grid container spacing={3} sx={{ mb: 2 }}>
          {/* CPU Usage */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <MetricCard
              title="CPU Usage"
              value={`${cpuPercent.toFixed(1)}%`}
              subtitle={`${system.cpu.used_cores} / ${system.cpu.total_cores} cores`}
              icon={<Memory />}
              color={getSeverityColor(cpuPercent)}
              progress={cpuPercent}
              progressColor={cpuPercent > 90 ? 'error' : cpuPercent > 70 ? 'warning' : 'success'}
            />
          </Grid>

          {/* Memory Usage */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <MetricCard
              title="Memory Usage"
              value={`${memoryPercent.toFixed(1)}%`}
              subtitle={`${formatGB(system.memory.used_gb)} / ${formatGB(system.memory.total_gb)}`}
              icon={<Memory />}
              color={getSeverityColor(memoryPercent)}
              progress={memoryPercent}
              progressColor={memoryPercent > 90 ? 'error' : memoryPercent > 70 ? 'warning' : 'success'}
            />
          </Grid>

          {/* Disk Usage */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <MetricCard
              title="Disk Usage"
              value={`${diskPercent.toFixed(1)}%`}
              subtitle={`${formatGB(system.disk.used_gb)} / ${formatGB(system.disk.total_gb)}`}
              icon={<Storage />}
              color={getSeverityColor(diskPercent)}
              progress={diskPercent}
              progressColor={diskPercent > 90 ? 'error' : diskPercent > 70 ? 'warning' : 'success'}
            />
          </Grid>

          {/* GPU Memory */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <MetricCard
              title="GPU Memory"
              value={`${gpuMemoryPercent.toFixed(1)}%`}
              subtitle={`${formatGB(system.gpu.memory.used_gb)} / ${formatGB(system.gpu.memory.total_gb)}`}
              icon={<Memory />}
              color={getSeverityColor(gpuMemoryPercent)}
              progress={gpuMemoryPercent}
              progressColor={gpuMemoryPercent > 90 ? 'error' : gpuMemoryPercent > 70 ? 'warning' : 'success'}
            />
          </Grid>
        </Grid>

        {/* Detailed Information Section */}
        <Grid container spacing={3}>
          {/* System Information */}
          <Grid size={{ xs: 12, md: 12 }}>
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
                  {/* OS Info */}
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
                      label="Distribution"
                      value={system.os.distribution}
                      color="primary"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Code />}
                      label="Kernel"
                      value={system.os.kernel}
                      color="primary"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<InfoOutlined />}
                      label="Architecture"
                      value={system.os.architecture}
                      color="primary"
                    />
                  </Grid>

                  {/* CPU Info */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Memory />}
                      label="CPU Cores"
                      value={`${system.cpu.used_cores} / ${system.cpu.total_cores} cores`}
                      color="info"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Memory />}
                      label="CPU Free"
                      value={`${system.cpu.system_free_percent.toFixed(1)}%`}
                      color={getSeverityColor(100 - system.cpu.system_free_percent)}
                    />
                  </Grid>

                  {/* GPU Info */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Memory />}
                      label="GPU Name"
                      value={system.gpu.name}
                      color="info"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Memory />}
                      label="GPU Vendor"
                      value={system.gpu.vendor}
                      color="info"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<LinearScale />}
                      label="GPU Utilization"
                      value={`${gpuUtilization.toFixed(1)}%`}
                      color={getSeverityColor(gpuUtilization)}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Thermostat />}
                      label="GPU Temperature"
                      value={formatTemperature(system.gpu.temperature_celsius)}
                      color={system.gpu.temperature_celsius > 80 ? 'error' : 
                             system.gpu.temperature_celsius > 70 ? 'warning' : 'success'}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<Power />}
                      label="GPU Power"
                      value={getGPUPowerStatus(system.gpu.power)}
                      color="info"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<InfoOutlined />}
                      label="GPU Driver"
                      value={system.gpu.driver_version}
                      color="info"
                    />
                  </Grid>

                  {/* Memory Info */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<MemoryOutlined />}
                      label="Memory Total"
                      value={formatGB(system.memory.total_gb)}
                      color="info"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<MemoryOutlined />}
                      label="Memory Available"
                      value={formatGB(system.memory.available_gb)}
                      color="success"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<MemoryOutlined />}
                      label="Memory Used"
                      value={formatGB(system.memory.used_gb)}
                      color={getSeverityColor(memoryPercent)}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<MemoryOutlined />}
                      label="Memory Free"
                      value={`${system.memory.usage_percent.toFixed(1)}% used`}
                      color={getSeverityColor(memoryPercent)}
                    />
                  </Grid>

                  {/* Disk Info */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<StorageOutlined />}
                      label="Disk Total"
                      value={formatGB(system.disk.total_gb)}
                      color="info"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<StorageOutlined />}
                      label="Disk Used"
                      value={formatGB(system.disk.used_gb)}
                      color={getSeverityColor(diskPercent)}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<StorageOutlined />}
                      label="Disk Free"
                      value={formatGB(system.disk.free_gb)}
                      color="success"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<StorageOutlined />}
                      label="Disk Usage"
                      value={`${diskPercent.toFixed(1)}%`}
                      color={getSeverityColor(diskPercent)}
                    />
                  </Grid>
                </Grid>

                {/* Resource Usage Visualization */}
                <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid #e2e8f0' }}>
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1.5 }}>
                    Resource Usage Visualization
                  </Typography>
                  <Grid container spacing={2}>
                    {/* CPU */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            CPU Usage
                          </Typography>
                          <Typography variant="caption" fontWeight={600}>
                            {cpuPercent.toFixed(1)}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={cpuPercent}
                          color={getSeverityColor(cpuPercent)}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: `${getSeverityColor(cpuPercent)}.100`,
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                          {system.cpu.used_cores} / {system.cpu.total_cores} cores
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Memory */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            Memory Usage
                          </Typography>
                          <Typography variant="caption" fontWeight={600}>
                            {memoryPercent.toFixed(1)}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={memoryPercent}
                          color={getSeverityColor(memoryPercent)}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: `${getSeverityColor(memoryPercent)}.100`,
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                          {formatGB(system.memory.used_gb)} / {formatGB(system.memory.total_gb)} ({formatGB(system.memory.available_gb)} available)
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Disk */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            Disk Usage
                          </Typography>
                          <Typography variant="caption" fontWeight={600}>
                            {diskPercent.toFixed(1)}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={diskPercent}
                          color={getSeverityColor(diskPercent)}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: `${getSeverityColor(diskPercent)}.100`,
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                          {formatGB(system.disk.used_gb)} / {formatGB(system.disk.total_gb)} ({formatGB(system.disk.free_gb)} free)
                        </Typography>
                      </Box>
                    </Grid>

                    {/* GPU Memory */}
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            GPU Memory Usage
                          </Typography>
                          <Typography variant="caption" fontWeight={600}>
                            {gpuMemoryPercent.toFixed(1)}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={gpuMemoryPercent}
                          color={getSeverityColor(gpuMemoryPercent)}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: `${getSeverityColor(gpuMemoryPercent)}.100`,
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                          {formatGB(system.gpu.memory.used_gb)} / {formatGB(system.gpu.memory.total_gb)} ({formatGB(system.gpu.memory.free_gb)} free)
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* <Grid size={{ xs: 12, md: 4 }}>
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
                    label="Process Name"
                    value={process.name}
                    color="primary"
                  />
                  
                  <InfoItem
                    icon={<Apps />}
                    label="Process ID"
                    value={process.pid.toString()}
                    color="primary"
                  />

                  <InfoItem
                    icon={<Code />}
                    label="Threads"
                    value={process.threads.toString()}
                    color="info"
                  />

                  <Box sx={{
                    p: 1.5,
                    borderRadius: '5px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, display: 'block', mb: 1 }}>
                      Process CPU Usage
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
                        {process.cpu_percent?.toFixed(1)}%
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
                      Process Memory Usage
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={process.memory_percent}
                        color={getSeverityColor(process.memory_percent)}
                        sx={{
                          flex: 1,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: `${getSeverityColor(process.memory_percent)}.100`,
                        }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 700, minWidth: 50, color: getSeverityColor(process.memory_percent) + '.main' }}>
                        {process.memory_percent?.toFixed(2)}%
                      </Typography>
                    </Box>
                  </Box>

                  <InfoItem
                    icon={<AccessTime />}
                    label="Process Uptime"
                    value={
                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {formatUptime(process.uptime_seconds)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {process.uptime_seconds?.toFixed(0)} seconds
                        </Typography>
                      </Box>
                    }
                    color="success"
                  />
                  
                  <InfoItem
                    icon={<AccessTime />}
                    label="System Uptime"
                    value={
                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {formatUptime(system.os.uptime_seconds)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {system.os.uptime_seconds?.toFixed(0)} seconds
                        </Typography>
                      </Box>
                    }
                    color="success"
                  />
                </Box>

                <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #e2e8f0' }}>
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1.5 }}>
                    Process Health
                  </Typography>
                  <Box sx={{
                    p: 1.5,
                    borderRadius: '5px',
                    backgroundColor: getSeverityColor(Math.max(process.cpu_percent, process.memory_percent)) + '.50',
                    border: '1px solid',
                    borderColor: getSeverityColor(Math.max(process.cpu_percent, process.memory_percent)) + '.200'
                  }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Overall Process Status
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {Math.max(process.cpu_percent, process.memory_percent) < 70 ? 'Healthy' :
                        Math.max(process.cpu_percent, process.memory_percent) < 90 ? 'Warning' : 'Critical'}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid> */}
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