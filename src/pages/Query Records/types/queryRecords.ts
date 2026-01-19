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

export interface QueryRecord {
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


export interface QueryRecordsResponse {
    records: QueryRecord[];
    meta: PaginationMeta;
}


export interface QueryRecordFilterState {
    searchFilter: string;
    vehicleTypeFilter: string;
    fromDateFilter: number | null;
    toDateFilter: number | null;
    locationFilter: string;
    siteFilter: string;
    cameraFilter: string;
}

export interface QueryRecordFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: QueryRecordFilterState) => void;
    initialFilters: QueryRecordFilterState;
}



export interface AppliedFilterState extends QueryRecordFilterState { }