export interface vehicleclassified {
    id: string;
    registrationNumber: string;
    licensePlateImage: string;
    date: string;
    time: string;
    siteName: string;
    locationName: string;
    vehicleType: string;
    cameraId: string;
}


export interface VehicleFilterState {
    searchTerm: string;
    vehicleType: string; 
    siteFilter: string;  
    locationFilter: string; 
    cameraFilter: string; 
    fromDate: string | null; 
    toDate: string | null;   
}

export interface FiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: VehicleFilterState) => void;
    initialFilters: VehicleFilterState;
    uniqueSites: string[];
    uniqueLocations: string[];
    uniqueCamera: string[];
}



export interface AppliedFilterState extends VehicleFilterState { }