/** @format */

export interface QueryRecord {
    id: string;
    registrationNumber: string;
    licensePlateImage: string;
    date: string;
    time: string;
    siteName: string;
    cameraLocation: string;
    vehicleType: string;
}

export interface DownloadHistory {
    id: string;
    fileName: string;
    fileType: 'Excel' | 'PDF' | 'CSV';
    filtersApplied: string[];
    recordCount: number;
    generatedAt: Date;
    status: 'Pending' | 'Processing' | 'Completed' | 'Failed';
    progress?: number;
    downloadUrl?: string;
    size?: string;
}

export interface FilterState {
    searchTerm: string;
    startDate: string;
    endDate: string;
    vehicleType: string;
    siteFilter: string;
    cameraFilter: string;
}

export interface FileFilterState {
    searchTerm: string;
    startDate: string;
    endDate: string;
    fileType: string;
    status: string;
};

export type NotificationSeverity = 'success' | 'error' | 'info';
export interface NotificationState {
    open: boolean;
    message: string;
    severity: NotificationSeverity;
}