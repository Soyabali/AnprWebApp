/** @format */

export interface HotlistVehicleRecord {
    registration_number: string;
    vehicle_make: string | null;
    vehicle_model: string | null;
    vehicle_color: string | null;
    vehicle_type: string | 'all';
    reason: string;
    notes: string;
    alert_enabled: boolean;
    id: string;
    added_date: string;
    status: "active" | "inactive";
    created_at: string;
    updated_at: string;
    last_seen: string | null;
    last_seen_location: string | null;
    detections_count: number;
    vehicle_image: string | null;
}

export interface PaginationMeta {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
}

export interface VehicleListResponse {
    records: HotlistVehicleRecord[];
    meta: PaginationMeta;
}

export interface HotlistFilterState {
    searchFilter: string;
    vehicleTypeFilter: string;
    fromDateFilter: string  | null;
    toDateFilter: string  | null;
    alertFilter: boolean | '';
    statusFilter: "all" | "active" | "inactive";
}





export interface HotlistFormData {
    registration_number: string;
    vehicle_make: string | null;
    vehicle_model: string | null;
    vehicle_color: string;
    vehicle_type: string;
    reason: string;
    notes: string;
    alert_enabled: boolean | null;
    vehicle_image: File | string | null;

}


export interface AddEditHotlistVehicleModalProps {
    open: boolean;
    onClose: () => void;
    onSave: (vehicle: Partial<HotlistFormData>) => void;
    vehicle?: HotlistVehicleRecord | null;
    isEdit: boolean;
    loading:boolean
}

export interface HotlistVehicleDetailsModalProps {
    open: boolean;
    onClose: () => void;
    vehicle?: HotlistVehicleRecord | null;
}


export interface HotlistVehicleFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: HotlistFilterState) => void;
    initialFilters: HotlistFilterState;
}


export interface HotlistFormDataAlert {
    alert_enabled: boolean | null;
}