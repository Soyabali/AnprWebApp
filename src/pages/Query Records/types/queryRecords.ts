/** @format */

export interface QueryRecord {
    id: string;
    registrationNumber: string;
    licensePlateImage: string;
    vehicleImage: string;
    date: string;
    time: string;
    siteName: string;
    locationName: string;
    vehicleType: string;
    cameraId: string;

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

export interface AppliedFilterState extends FilterState { }