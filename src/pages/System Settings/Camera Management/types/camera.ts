/** @format */


export interface Camera {
    camera_id: string;
    site: string;
    location: string;
    ip_address: string;
    port: number | null;
    channel: number | null,
    subtype: number | null,
    protocol: string;
    username: string;
    password: string;
    stream_url: string;
    fps: number | null;
    model: string;
    status: "active" | "Offline" | "Warning" | "Maintenance" | null;
    health_status: "online" | "offline" | "Warning" | "Maintenance" | null;
    created_at: string;
}

export interface CameraFilterState {
    searchTerm: string;
    statusFilter: string;
    siteFilter: string;
    locationFilter: string;
}

export interface CameraStatistics {
    onlineCount: number;
    offlineCount: number;
    warningCount: number;
    maintenanceCount: number;
}

export interface AddEditCameraModalProps {
    open: boolean;
    onClose: () => void;
    onSave: (camera: Partial<CameraFormData>) => void;
    camera?: Camera | null;
    isEdit: boolean;
}

export interface CameraFormData {
    camera_id: string;
    site: string;
    location: string;
    ip_address: string;
    port: number | null;
    channel: number | null,
    subtype: number | null,
    protocol: string;
    username: string;
    password: string;
    stream_url: string;
    fps: number | null;
    model: string;
}




export interface QueryRecord {
    id: string;
    registrationNumber: string;
    licensePlateImage: string;
    date: string;
    time: string;
    siteName: string;
    cameraLocation: string;
    vehicleType: string;
}



export interface AppliedFilterState extends CameraFilterState { }