/** @format */

import { useMemo } from 'react';
import { QueryRecord, FilterState } from '../types/queryRecords';

export const useFilteredRecords = (records: QueryRecord[], filters: FilterState) => {
    return useMemo(() => {
        return records.filter(record => {
            const matchesSearch =
                !filters.searchTerm ||
                record.registrationNumber.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                record.siteName.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                record.cameraLocation.toLowerCase().includes(filters.searchTerm.toLowerCase());

            const matchesVehicleType =
                filters.vehicleType === "all" || record.vehicleType === filters.vehicleType;

            const matchesSite =
                filters.siteFilter === "all" || record.siteName === filters.siteFilter;

            const matchesLocation =
                filters.locationFilter === "all" || record.cameraLocation === filters.locationFilter;

            const matchesDate = !filters.dateRange ||
                (record.date === new Date(filters.dateRange).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                }));

            return matchesSearch && matchesVehicleType && matchesSite && matchesLocation && matchesDate;
        });
    }, [records, filters]);
};

export const useUniqueValues = (records: QueryRecord[]) => {
    return useMemo(() => {
        return {
            sites: Array.from(new Set(records.map(record => record.siteName))),
            locations: Array.from(new Set(records.map(record => record.cameraLocation)))
        };
    }, [records]);
};