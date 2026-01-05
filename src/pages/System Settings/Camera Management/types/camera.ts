/** @format */


export interface Site {
    site_id: number;
    site_name: string;
}

export interface Location {
    location_id: number;
    location_name: string;
}


export interface Camera {
    id: number;
    camera_id: string;
    ip_address: string;
    port: number;
    protocol: string;
    username: string;
    password: string;
    channel: number;
    subtype: number;
    fps: number;
    model: string;
    stream_url: string;
    status: "active" | "offline" | "warning" | "maintenance";
    health_status: "online" | "offline" | "warning" | "maintenance";
    site: Site;
    location: Location;
    created_at: string;
}

export interface CameraFilterState {
    searchTerm: string;
    statusFilter: "all" | Camera["health_status"];
    siteFilter: number | "all";
    locationFilter: number | "all";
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
    onSave: (payload: Partial<CameraFormData>) => void; // ✅ FIX
    camera?: Camera | null;
    isEdit: boolean;
}

export interface CameraFormData {
    camera_id: string;
    site_id: number | null;
    location_id: number | null;
    ip_address: string;
    port: number | null;
    protocol: string;
    username: string;
    password: string;
    channel: number | null,
    subtype: number | null,
    stream_url: string;
    fps: number | null;
    model: string;
    health_status: "online" | "offline" | "warning" | "maintenance";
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