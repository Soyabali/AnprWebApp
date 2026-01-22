/** @format */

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

export interface FilterPreviewResponse {
    status: "success" | "error";
    message: string;
    record_count: number;
    filters_applied: FiltersApplied;
    preview_id: string;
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
    loadingfilter: boolean;
    generatloading: boolean;
    onFilterChange: (key: keyof FilterState, value: string) => void;
    onResetFilters: () => void;
    onApplyFilters: () => void;

    onExportExcel: () => void;
    onExportPDF: () => void;
    onExportCSV: () => void;
}





export interface ReportHistoryRecord {
    report_id: string;
    file_name: string;
    file_type: "Csv" | "Pdf" | "Excel" | string;
    status: "pending" | "processing" | "completed" | "failed";
    file_size: string;
    record_count: number;
    downloaded_at: number | null;
    download_url: string;
}

export interface PaginationMeta {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
}

export interface ReportHistoryResponse {
    history: ReportHistoryRecord[];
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



export interface DownloadFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: FileFilterState) => void;
    initialFilters: FileFilterState;
}