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



export interface vehicleclassifiedRecord {
    id: string;
    vehicle_image: string;
    vehicle_type: string;
    vehicle_make: string | null;
    vehicle_model: string | null;
    captured_at: string
    camera: Camera;
}


export interface PaginationMeta {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
}

export interface VehicleCounts {
    two_wheeler: number;
    three_wheeler: number;
    four_wheeler: number;
    heavy_vehicle: number;
}

export interface CountSummary {
    total_detections: number;
    vehicle_counts: VehicleCounts;
    total_cameras: number;
}



export interface vehicleclassified {
    records: vehicleclassifiedRecord[];
    meta: PaginationMeta;
}

export interface vehicleclassifiedData {
    countsummary: CountSummary;
    current_detection: vehicleclassifiedRecord;
    live_detections: vehicleclassified;
}

export interface vehicleclassifiedApiResponse {
    data: vehicleclassifiedData;
}

export interface VehicleClassifiedFilterState {
    locationFilter: string;
    siteFilter: string;
    cameraFilter: string;
    vehicleTypeFilter: string;
}


export interface VehicleClassficationCameraProps {
    currentDetection: vehicleclassifiedRecord | null;
}


export interface VehicleImagePreviewModalProps {
    open: boolean;
    onClose: () => void;
    vehicleData: vehicleclassifiedRecord | null;
}

export interface VehicleClassficationTableProps {
    data: vehicleclassifiedRecord[];
    page: number;
    rowsPerPage: number;
    total: number;
    appliedFilters: VehicleClassifiedFilterState;
    onPageChange: (page: number) => void;
    onRowsPerPageChange: (rows: number) => void;
    onApplyFilters: (filters: VehicleClassifiedFilterState) => void;
}


export interface VehicleClassifiedFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: VehicleClassifiedFilterState) => void;
    initialFilters: VehicleClassifiedFilterState;
}



export interface AppliedFilterState extends VehicleClassifiedFilterState { }