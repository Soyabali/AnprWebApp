/** @format */


export interface Site {
    site_id: string;
    site_name: string;
}

export interface Location {
    location_id: string;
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
    latitude: number;
    longitude: number;
}

export interface PaginationMeta {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
}

export interface CameraListApiResponse {
    data: Camera[];
    meta: PaginationMeta;
}


export interface CameraFilterState {
    searchTerm: number | null;
    statusFilter: "all" | Camera["health_status"];
    siteFilter: string | "all";
    locationFilter: string | "all";
}

export interface CameraStatistics {
    onlineCount: number;
    offlineCount: number;
    warningCount: number;
    maintenanceCount: number;
}



export interface CameraFormData {
    camera_id: string;
    site_id: string | null;
    location_id: string | null;
    ip_address: string;
    port: number | null;
    protocol: string;
    username: string;
    password: string;
    channel: number | null,
    subtype: number | null,
    stream_url: string;
    latitude: number | null;
    longitude: number | null;
    fps: number | null;
    model: string;
    health_status: "online" | "offline" | "warning" | "maintenance";
}

export interface AddEditCameraModalProps {
    open: boolean;
    onClose: () => void;
    onSave: (payload: Partial<CameraFormData>) => void;
    camera?: Camera | null;
    isEdit: boolean;
    loading: boolean;
}



export interface CameraFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: CameraFilterState) => void;
    initialFilters: CameraFilterState;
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