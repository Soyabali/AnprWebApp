/** @format */

export interface HotlistVehicle {
    id: number;
    license_plate: string;
    vehicle_make: string;
    vehicle_model: string;
    vehicle_color: string;
    vehicle_type: 'CAR' | 'SUV' | 'TRUCK' | 'MOTORCYCLE' | 'BUS' | 'OTHER';
    reason: string;
    added_date: string;
    last_seen: string | null;
    last_seen_location: string | null;
    detection_count: number;
    notes: string | null;
    status: 'ACTIVE' | 'EXPIRED' | 'INACTIVE';
    is_alert_enabled: boolean;
    image_url: string | null;
}

export interface CreateHotlistPayload {
    license_plate: string;
    vehicle_make: string;
    vehicle_model: string;
    vehicle_color: string;
    vehicle_type: 'CAR' | 'SUV' | 'TRUCK' | 'MOTORCYCLE' | 'BUS' | 'OTHER';
    reason: string;
    notes?: string;
    is_alert_enabled: boolean;
    image_url?: File | null;
}


export interface AddEditHotlistVehicleModalProps {
    open: boolean;
    onClose: () => void;
    onSave: (vehicle: Partial<CreateHotlistPayload>) => void;
    vehicle?: CreateHotlistPayload | null;
    isEdit: boolean;
}

export interface HotlistVehicleDetailsModalProps {
    open: boolean;
    onClose: () => void;
     vehicle?: HotlistVehicle | null;
}



export interface UpdateHotlistPayload extends Partial<CreateHotlistPayload> {
    status?: 'ACTIVE' | 'EXPIRED' | 'INACTIVE';
}

export interface HotlistFilterState {
    search: string;
    list_type: ('BLACKLIST' | 'WATCHLIST' | 'WHITELIST' | 'PRIORITY')[];
    status: ('ACTIVE' | 'EXPIRED' | 'INACTIVE')[];
    severity: ('LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL')[];
    vehicle_type: ('CAR' | 'SUV' | 'TRUCK' | 'MOTORCYCLE' | 'BUS' | 'OTHER')[];
    start_date: string | null;
    end_date: string | null;
    has_image: boolean | null;
    has_expiry: boolean | null;
    sort_by: 'added_date' | 'expiry_date' | 'license_plate' | 'severity' | 'detection_count';
    sort_order: 'asc' | 'desc';
}

export interface NotificationState {
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'warning' | 'info';
}

export interface HotlistStats {
    total: number;
    blacklist: number;
    watchlist: number;
    whitelist: number;
    priority: number;
    expired: number;
    critical: number;
    today_detections: number;
}