/** @format */

export interface QueryRecord {
    id: string;
    registrationNumber: string;
    licensePlateImage: string;
    vehicleImage: string;
    date: string;
    time: string;
    siteName: string;
    cameraLocation: string;
    vehicleType: string;
}

export interface FilterState {
    searchTerm: string;
    dateRange: string;
    vehicleType: string;
    siteFilter: string;
    locationFilter: string;
}

export interface AppliedFilterState extends FilterState { }