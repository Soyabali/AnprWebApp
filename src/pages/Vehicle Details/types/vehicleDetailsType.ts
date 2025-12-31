/** @format */

export interface Vehicledetailstype {
    id: string;
    registrationNumber: string;
    licensePlateImage: string;
    date: string;
    time: string;
    siteName: string;
    cameraLocation: string;
}

export interface VehicleFilterState {
    searchTerm: string;
    dateRange: string;
    siteFilter: string;
    locationFilter: string;
    durationFilter: string;
}

export interface AppliedFilterState extends VehicleFilterState { }