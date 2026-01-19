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
    fromDateFilter: number | null;
    toDateFilter: number | null;
    vehicleTypeFilter: string;
    siteFilter: string;
    locationFilter: string;
    cameraFilter: string;
    reportTypeFilter: string;
}

export interface Filter {
    vehicle_type: string
    site_id?: string;
    location_id?: string;
    camera_id?: string;
    from_date?: string | null;
    to_date?: string | null;
    search_text?: string;
}

export interface ReportFormData {
    report_type: string;
    filters: Filter | null;
}

export interface FilterPreviewResponse {
    status: "success" | "error";
    message: string;
    record_count: number;
    filters_applied: FiltersApplied;
    preview_id: string;
}

export interface FiltersApplied {
    from_date: string | null;
    to_date: string | null;
    vehicle_type: "two-wheeler" | "three-wheeler" | "four-wheeler" | string;
    site_id: string | null;
    location_id: string | null;
    camera_id: string | null;
    registration_number: string | null;
    search_text: string | null;
}

export interface FileFilterState {
    searchTerm: string;
    fromDateFilter: number | null;
    toDateFilter: number | null;
    fileTypeFilter: string;
    statusFilter: string;
};


export interface FiltersSectionProps {
    filters: FilterState;
    showExportButtons: boolean;
    filteredRecordsCount: number;
    activeFiltersCount: number;
    onFilterChange: (key: keyof FilterState, value: string) => void;
    onResetFilters: () => void;
    onApplyFilters: () => void;

    onExportExcel: () => void;
    onExportPDF: () => void;
    onExportCSV: () => void;
}




export interface ReportHistoryResponse {
    data: {
        records: ReportHistoryRecord[];
        meta: PaginationMeta;
    };
}

export interface ReportHistoryRecord {
    report_id: string;
    file_name: string;
    file_type: "Csv" | "Pdf" | "Excel" | string;
    status: "pending" | "processing" | "completed" | "failed";
    file_size: string;
    record_count: number;
    created_at: number | null;
    download_url: string;
}

export interface PaginationMeta {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
}


export interface downloadreportresponse {
    res: File
}

export interface GenerateReportPayload {
    report_format: "csv" | "pdf" | "excel";
    preview_id: string;
}
