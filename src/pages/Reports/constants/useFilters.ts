/** @format */

import { useMemo } from 'react';
import { QueryRecord, FilterState, DownloadHistory, FileFilterState } from './Types/types';

export const useFilteredRecords = (records: QueryRecord[], appliedFilters: FilterState) => {
    return useMemo(() => {
        return records.filter(record => {
            const matchesSearch = appliedFilters.searchTerm === "" ||
                record.registrationNumber.toLowerCase().includes(appliedFilters.searchTerm.toLowerCase()) ||
                record.siteName.toLowerCase().includes(appliedFilters.searchTerm.toLowerCase()) ||
                record.cameraLocation.toLowerCase().includes(appliedFilters.searchTerm.toLowerCase());

            const matchesVehicleType = appliedFilters.vehicleType === "all" || 
                record.vehicleType === appliedFilters.vehicleType;
            const matchesSite = appliedFilters.siteFilter === "all" || 
                record.siteName === appliedFilters.siteFilter;
            const matchesCamera = appliedFilters.cameraFilter === "all" || 
                record.cameraLocation === appliedFilters.cameraFilter;

            let matchesDate = true;
            if (appliedFilters.startDate || appliedFilters.endDate) {
                const recordDate = new Date(record.date);
                if (appliedFilters.startDate) {
                    const start = new Date(appliedFilters.startDate);
                    if (recordDate < start) matchesDate = false;
                }
                if (appliedFilters.endDate) {
                    const end = new Date(appliedFilters.endDate);
                    if (recordDate > end) matchesDate = false;
                }
            }

            return matchesSearch && matchesVehicleType && matchesSite &&
                matchesCamera  && matchesDate;
        });
    }, [records, appliedFilters]);
};

export const useActiveFiltersCount = (filters: FilterState) => {
    return useMemo(() => {
        return Object.values(filters).filter(val =>
            val !== "" && val !== "all" && val !== "detailed"
        ).length;
    }, [filters]);
};


export const downloadFilteredRecords = (records: DownloadHistory[], appliedFilters: FileFilterState) => {
    return useMemo(() => {
        return records.filter(record => {
            const matchesSearch = appliedFilters.searchTerm === "" ||
                record.fileName.toLowerCase().includes(appliedFilters.searchTerm.toLowerCase())

            const matchesFileType = appliedFilters.fileType === "all" || 
                record.fileType === appliedFilters.fileType;
            const matchesStatus = appliedFilters.status === "all" || 
                record.status === appliedFilters.status;

            let matchesDate = true;
            if (appliedFilters.startDate || appliedFilters.endDate) {
                const recordDate = new Date(record.generatedAt);
                if (appliedFilters.startDate) {
                    const start = new Date(appliedFilters.startDate);
                    if (recordDate < start) matchesDate = false;
                }
                if (appliedFilters.endDate) {
                    const end = new Date(appliedFilters.endDate);
                    if (recordDate > end) matchesDate = false;
                }
            }

            return matchesSearch && matchesFileType && matchesStatus &&
                   matchesDate;
        });
    }, [records, appliedFilters]);
};
