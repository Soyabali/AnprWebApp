// serverStatus.types.ts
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

export interface GPUMemory {
    total_gb: number;
    used_gb: number;
    free_gb: number;
    usage_percent: number;
}

export interface GPUUtilization {
    gpu_percent: number;
    memory_percent: number;
}

export interface GPUPower {
    draw_watts: number | null;
    limit_watts: number | null;
}

export interface SystemGPU {
    name: string;
    vendor: string;
    driver_version: string;
    cuda_version: string | null;
    memory: GPUMemory;
    utilization: GPUUtilization;
    temperature_celsius: number;
    power: GPUPower;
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
    name: string;
    pid: number;
    cpu_percent: number;
    memory_percent: number;
    threads: number;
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
    status: "ok" | "error" | "warning";
    timestamp: number;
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

export interface ServerMetrics {
    id: string;
    name: string;
    hostname: string;
    ipAddress: string;
    status: 'online' | 'offline' | 'degraded' | 'maintenance';
    uptime: number;
    uptimePercentage: number;
    lastCheck: Date;
    responseTime: number;
    cpu: {
        usage: number;
        cores: number;
        loadAverage: [number, number, number];
        temperature?: number;
    };
    memory: {
        total: number;
        used: number;
        free: number;
        usagePercentage: number;
        swapTotal: number;
        swapUsed: number;
    };
    disk: {
        total: number;
        used: number;
        free: number;
        usagePercentage: number;
        readSpeed: number;
        writeSpeed: number;
    };
    network: {
        in: number;
        out: number;
        connections: number;
        packetsIn: number;
        packetsOut: number;
    };
    services: ServiceStatus[];
    alerts: AlertType[];
    location?: {
        dataCenter: string;
        region: string;
        coordinates?: {
            lat: number;
            lng: number;
        };
    };
}

export interface ServiceStatus {
    id: string;
    name: string;
    status: 'running' | 'stopped' | 'failed' | 'starting';
    uptime: number;
    cpuUsage: number;
    memoryUsage: number;
    port: number;
    lastRestart: Date;
    autoRestart: boolean;
}

export interface AlertType {
    id: string;
    severity: 'critical' | 'warning' | 'info';
    message: string;
    source: string;
    timestamp: Date;
    acknowledged: boolean;
    autoResolved: boolean;
    duration?: number;
}

export interface HealthCheck {
    id: string;
    name: string;
    type: 'http' | 'tcp' | 'ping' | 'ssl' | 'database';
    target: string;
    interval: number;
    timeout: number;
    lastCheck: Date;
    status: 'up' | 'down' | 'warning';
    responseTime: number;
    sslExpiry?: Date;
}

export interface ServerLog {
    id: string;
    timestamp: Date;
    level: 'info' | 'warning' | 'error' | 'debug';
    source: string;
    message: string;
    metadata?: any;
}

export interface ResourceTrend {
    timestamp: Date;
    cpu: number;
    memory: number;
    disk: number;
    networkIn: number;
    networkOut: number;
}

export interface ServerGroup {
    id: string;
    name: string;
    servers: string[];
    tags: string[];
    healthStatus: 'healthy' | 'warning' | 'critical';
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