/** @format */

export const VEHICLE_TYPES = [
    { value: "all", label: "All Types" },
    { value: "4-Wheeler", label: "4-Wheeler" },
    { value: "Two-Wheeler", label: "Two-Wheeler" },
    { value: "Three-Wheeler", label: "Three-Wheeler" },
    { value: "6-Wheeler", label: "6-Wheeler" }
];



export const FILE_TYPES = {
    Excel: { icon: 'TableChart', color: '#00c853', extension: 'xlsx' },
    PDF: { icon: 'PictureAsPdf', color: '#ff4444', extension: 'pdf' },
    CSV: { icon: 'Description', color: '#2196f3', extension: 'csv' }
};

export const STATUS_CONFIG = {
    Completed: { color: 'success', icon: 'CheckCircle' },
    Processing: { color: 'warning', icon: 'Pending' },
    Pending: { color: 'info', icon: 'Pending' },
    Failed: { color: 'error', icon: 'Error' }
};


export const INITIAL_FILTER_STATE = {
    searchTerm: "",
    fromDateFilter: null,
    toDateFilter: null,
    vehicleTypeFilter: "all",
    siteFilter: "all",
    locationFilter: "all",
    cameraFilter: "all",
    reportTypeFilter: "all",
};

