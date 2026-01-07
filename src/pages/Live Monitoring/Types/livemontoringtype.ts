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
    camera_id: string;
    site: Site;
    location: Location;
}


export interface DetectionRecord {
    id: string;
    registration_number: string;
    license_plate_image: string;
    vehicle_image: string;
    vehicle_type: string; // "2-Wheeler" | "3-Wheeler" | "4-Wheeler" | "Heavy Vehicle"
    vehicle_make: string | null;
    vehicle_model: string | null;
    captured_at: string; // ISO timestamp
    camera: Camera;
}


export interface PaginationMeta {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
}


export interface LiveDetections {
    records: DetectionRecord[];
    meta: PaginationMeta;
}


export interface LiveMonitoringData {
    current_detection: DetectionRecord;
    live_detections: LiveDetections;
}


export interface LiveMonitoringApiResponse {
    data: LiveMonitoringData;
}

export interface LiveMonitoringTableProps {
    data: DetectionRecord[];
    loading: boolean;

    page: number;
    rowsPerPage: number;
    total: number;

    onPageChange: (page: number) => void;
    onRowsPerPageChange: (rows: number) => void;
}

export interface LiveMonitoringCameraProps {
    currentDetection: DetectionRecord | null;
    loading: boolean;
}


export interface FilterState {
    searchTerm: string;
    vehicleType: string; // "all" | "2-Wheeler" | ...
    siteFilter: string;  // "all" | siteName
    locationFilter: string; // "all" | locationName
    cameraFilter: string; // "all" | cam-101
    fromDate: string | null; // "2024-12-15"
    toDate: string | null;   // "2024-12-18"
}

export interface FiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: FilterState) => void;
    initialFilters: FilterState;
    uniqueSites: string[];
    uniqueLocations: string[];
    uniqueCamera: string[];
}



export interface AppliedFilterState extends FilterState { }