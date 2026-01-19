/** @format */
export const VEHICLE_TYPES = [
    { value: "all", label: "All Types" },
    { value: "two-wheeler", label: "Two-Wheeler" },
    { value: "three-Wheeler", label: "Three-Wheeler" },
    { value: "four-Wheeler", label: "Four-Wheeler" },
    { value: "heavy-vehicle", label: "Heavy Vehicle" }
];


export const INITIAL_FILTER_STATE = {
    searchFilter: "",
    fromDateFilter: null,
    toDateFilter: null,
    vehicleTypeFilter: "all",
    locationFilter: "all",
    siteFilter: "all",
    cameraFilter: "all",
};
