/** @format */

import { CameraFilterState } from "../types/camera";




export const INITIAL_CAMERA_FILTERS: CameraFilterState = {
    searchTerm: '',
    statusFilter: "all",
    siteFilter: "all",
    locationFilter: "all",
};


export const CAMERA_STATUS_OPTIONS = [
    // { value: "all", label: "All Status" },
    { value: "online", label: "Online" },
    { value: "offline", label: "Offline" },
    { value: "warning", label: "Warning" },
    { value: "maintenance", label: "Maintenance" }
];
