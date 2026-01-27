// serverStatus.types.ts
export interface ServerMetrics {
    id: string;
    name: string;
    hostname: string;
    ipAddress: string;
    status: 'online' | 'offline' | 'degraded' | 'maintenance';
    uptime: number; // in seconds
    uptimePercentage: number;
    lastCheck: Date;
    responseTime: number; // in ms
    cpu: {
        usage: number;
        cores: number;
        loadAverage: [number, number, number]; // 1min, 5min, 15min
        temperature?: number; // in celsius
    };
    memory: {
        total: number; // in MB
        used: number; // in MB
        free: number; // in MB
        usagePercentage: number;
        swapTotal: number;
        swapUsed: number;
    };
    disk: {
        total: number; // in GB
        used: number; // in GB
        free: number; // in GB
        usagePercentage: number;
        readSpeed: number; // MB/s
        writeSpeed: number; // MB/s
    };
    network: {
        in: number; // MB/s
        out: number; // MB/s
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
    interval: number; // in seconds
    timeout: number; // in seconds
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

export interface SystemCPU {
    total_cores: number;
    used_cores: number;
    cpu_usage: string; // "156.7%"
}


export interface SystemMemory {
    total: string;       // "251.4 GB"
    available: string;   // "233.2 GB"
    used: string;        // "18.2 GB"
    usage: string;       // "7.2%"
    free: string;        // "92.8%"
}

export interface SystemDisk {
    total: string;   // "195.8 GB"
    used: string;    // "79.8 GB"
    free: string;    // "106.0 GB"
    usage: string;   // "43.0%"
}

export interface SystemGPU {
    name: string;
    memory_total: string;
    memory_used: string;
    memory_free: string;
    memory_usage: string;
    utilization: string;
}

export interface SystemOS {
    system: string;
    release: string;
    version: string;
    architecture: string;
}


export interface ProcessInfo {
    pid: number;
    cpu_percent: number;
    memory_percent: number;
    uptime_seconds: number;
}

export interface SystemData {
    system: {
        cpu_percent: SystemCPU;
        memory: SystemMemory;
        disk: SystemDisk;
        gpu: SystemGPU;
        os: SystemOS;
    };
    process: ProcessInfo;
    status: "ok" | "error" | "warning";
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
