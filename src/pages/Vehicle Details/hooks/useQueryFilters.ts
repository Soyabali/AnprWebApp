/** @format */

import { useMemo } from 'react';
import { Vehicledetailstype, VehicleFilterState } from '../types/vehicleDetailsType';

export const useFilteredRecords = (records: Vehicledetailstype[], filters: VehicleFilterState) => {
    return useMemo(() => {
        return records.filter(record => {
            const matchesSearch =
                !filters.searchTerm ||
                record.siteName.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                record.cameraLocation.toLowerCase().includes(filters.searchTerm.toLowerCase());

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

            return matchesSearch && matchesSite && matchesLocation && matchesDate;
        });
    }, [records, filters]);
};

export const useUniqueValues = (records: Vehicledetailstype[]) => {
    return useMemo(() => {
        return {
            sites: Array.from(new Set(records.map(record => record.siteName))),
            locations: Array.from(new Set(records.map(record => record.cameraLocation)))
        };
    }, [records]);
};