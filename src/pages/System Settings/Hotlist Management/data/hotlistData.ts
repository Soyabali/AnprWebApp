/** @format */

import {  HotlistFilterState } from '../Types/hotlist';

export const INITIAL_HOTLIST_FILTERS: HotlistFilterState = {
    searchFilter: '',
    vehicleTypeFilter: 'all',
    fromDateFilter: null,
    toDateFilter: null,
    alertFilter: '',
    statusFilter: 'all'
};
export const HOTLIST_TYPES = [
    { value: 'BLACKLIST', label: 'Blacklist', color: '#ff3d00' },
    { value: 'WATCHLIST', label: 'Watchlist', color: '#ff9800' },
    { value: 'WHITELIST', label: 'Whitelist', color: '#4caf50' },
    { value: 'PRIORITY', label: 'Priority', color: '#9c27b0' },
] as const;

export const SEVERITY_LEVELS = [
    { value: 'LOW', label: 'Low', color: '#4caf50' },
    { value: 'MEDIUM', label: 'Medium', color: '#ff9800' },
    { value: 'HIGH', label: 'High', color: '#ff5722' },
    { value: 'CRITICAL', label: 'Critical', color: '#d32f2f' },
] as const;

export const VEHICLE_TYPES = [
    { value: 'CAR', label: 'Car' },
    { value: 'SUV', label: 'SUV' },
    { value: 'TRUCK', label: 'Truck' },
    { value: 'MOTORCYCLE', label: 'Motorcycle' },
    { value: 'BUS', label: 'Bus' },
    { value: 'OTHER', label: 'Other' },
] as const;

export const STATUS_OPTIONS = [
    { value: 'active', label: 'Active', color: '#4caf50' },
    { value: 'inactive', label: 'Expired', color: '#ff9800' },
    { value: 'INACTIVE', label: 'Inactive', color: '#9e9e9e' },
] as const;

export const SORT_OPTIONS = [
    { value: 'added_date', label: 'Added Date' },
    { value: 'expiry_date', label: 'Expiry Date' },
    { value: 'license_plate', label: 'License Plate' },
    { value: 'severity', label: 'Severity' },
    { value: 'detection_count', label: 'Detection Count' },
] as const;
