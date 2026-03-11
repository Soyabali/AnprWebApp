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

export interface VehicledetailsRecords {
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

export interface DetectionSummary {
    today: number;
    this_week: number;
    this_month: number;
    this_year: number;
    total_records: number;
}

export interface DetectionRecords {
    records: VehicledetailsRecords[];
    meta: PaginationMeta
}
export interface DetectionData {
    detection_summary: DetectionSummary;
    detection_records: DetectionRecords;
}
export interface PaginationMeta {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
}

export interface DetectionApiResponse {
    data: DetectionData;
    meta: PaginationMeta;
}









export interface VehicleFilterState {
    // searchTerm: string;
    durationFilter: string;
    fromDateFilter: string | null;
    toDateFilter: string | null;
    locationFilter: string;
    siteFilter: string;
    cameraFilter: string;
}

export interface VehicleDetailsRowProps {
    record: VehicledetailsRecords;
    index: number;
    page: number;
    rowsPerPage: number;
    selected: boolean;
    onSelect: () => void;
}


export interface VehicleDetailsLeftProps {
    currentDetection: VehicledetailsRecords | null;
    loading: boolean;
    openModal: () => void;
}



export interface VehicleFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: VehicleFilterState) => void;
    initialFilters: VehicleFilterState;
}

export interface VehicleRegistrationNumber {
    registration_number: string;
}

export interface UpdateRegistrationPayload {
    new_plate_text: string;
}


export interface RegistrationNumberUpdateModalProps {
    open: boolean;
    onClose: () => void;
    onSave: (payload: Partial<UpdateRegistrationPayload>) => void;
    vehicle?: VehicleRegistrationNumber | null;
    editloading: boolean
}


export interface AppliedFilterState extends VehicleFilterState { }