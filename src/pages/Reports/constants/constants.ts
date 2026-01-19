/** @format */

export const VEHICLE_TYPES = [
    { value: "all", label: "All Types" },
    { value: "two-wheeler", label: "Two-Wheeler" },
    { value: "three-wheeler", label: "Three-Wheeler" },
    { value: "four-wheeler", label: "Four-Wheeler" },
    { value: "heavy-vehicle", label: "Heavy Vehicle" }
];




export const FILE_TYPES = {
    Excel: { icon: 'TableChart', color: '#00c853', extension: 'xlsx' },
    PDF: { icon: 'PictureAsPdf', color: '#ff4444', extension: 'pdf' },
    CSV: { icon: 'Description', color: '#2196f3', extension: 'csv' }
};

export const STATUS_CONFIG = {
    completed: { color: 'success', icon: 'CheckCircle' },
    processing: { color: 'warning', icon: 'Pending' },
    pending: { color: 'info', icon: 'Pending' },
    failed: { color: 'error', icon: 'Error' }
};


export const INITIAL_FILTER_STATE = {
    searchTerm: "",
    fromDateFilter: null,
    toDateFilter: null,
    vehicleTypeFilter: "all",
    siteFilter: "all",
    locationFilter: "all",
    cameraFilter: "all",
    reportTypeFilter: "vehicle_summary",
};


export const INITIAL_FILTER_STATE_1 = {
    searchTerm: "",
    fromDateFilter: null,
    toDateFilter: null,
    fileTypeFilter: "all",
    statusFilter: "all",
};

