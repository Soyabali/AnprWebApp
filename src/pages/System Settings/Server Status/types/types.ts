export interface SystemCPU {
  system_usage_percent: number;
  system_free_percent: number;
  total_cores: number;
  used_cores: number;
}

export interface SystemMemory {
  total_gb: number;
  used_gb: number;
  available_gb: number;
  usage_percent: number;
}

export interface SystemDisk {
  total_gb: number;
  used_gb: number;
  free_gb: number;
  usage_percent: number;
}

export interface SystemGPU {
  name: string;
  vendor: string;
  driver_version: string;
  memory: {
    total_gb: number;
    used_gb: number;
    free_gb: number;
    usage_percent: number;
  };
  utilization: {
    gpu_percent: number;
    memory_percent: number;
  };
  temperature_celsius: number;
  status: string;
}

export interface SystemOS {
  system: string;
  distribution: string;
  kernel: string;
  architecture: string;
  uptime_seconds: number;
}

export interface ProcessInfo {
  pid: number;
  cpu_percent: number;
  memory_percent: number;
  uptime_seconds: number;
}

export interface SystemData {
  system: {
    cpu: SystemCPU;
    memory: SystemMemory;
    disk: SystemDisk;
    gpu: SystemGPU;
    os: SystemOS;
  };
  process: ProcessInfo;
  status: "ok" | "warning" | "error";
  timestamp: number;
}


export interface HealthMetric {
    label: string;
    value: number;
    total?: number;
    unit: string;
    icon: React.ReactNode;
    color: 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info';
    severity: 'low' | 'medium' | 'high';
}

export interface MetricCardProps {
    title: string;
    value: string;
    subtitle?: string;
    icon: React.ReactNode;
    color?: 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info';
    progress?: number;
    progressColor?: 'primary' | 'secondary' | 'error' | 'warning' | 'success';
}
