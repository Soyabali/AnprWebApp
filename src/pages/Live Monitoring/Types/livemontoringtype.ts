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
    vehicle_type: string;
    vehicle_make: string | null;
    vehicle_model: string | null;
    captured_at: string;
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

export interface counts {
    today: number,
    week: number,
    month: number,
    year: number
}


export interface LiveMonitoringApiResponse {
    data: LiveMonitoringData;
    counts: counts
}



export interface LiveMonitoringCameraProps {
    currentDetection: DetectionRecord | null;
    loading: boolean;
    hasLoadedOnce: boolean;
}


export interface LiveMonitorFilterState {
    locationFilter: string;
    siteFilter: string;
    cameraFilter: string;
}

export interface LiveMonitoringTableProps {
    loading: boolean,
    hasLoadedOnce: boolean,
    data: DetectionRecord[];
    page: number;
    rowsPerPage: number;
    total: number;
    appliedFilters: LiveMonitorFilterState;
    onPageChange: (page: number) => void;
    onRowsPerPageChange: (rows: number) => void;
    onApplyFilters: (filters: LiveMonitorFilterState) => void;
}

export interface LiveMonitoringFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: LiveMonitorFilterState) => void;
    initialFilters: LiveMonitorFilterState;
}



export interface AppliedFilterState extends LiveMonitorFilterState { }