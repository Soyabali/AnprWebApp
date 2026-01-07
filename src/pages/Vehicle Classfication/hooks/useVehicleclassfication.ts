/** @format */

import { useMemo } from 'react';
import { vehicleclassified, VehicleFilterState } from '../types/vehicleclassficationType';


export const useFilteredVehicleClassification = (
    records: vehicleclassified[],
    filters: VehicleFilterState
) => {
    return useMemo(() => {
        return records.filter(record => {
            /* ---------- SEARCH ---------- */
            const matchesSearch =
                !filters.searchTerm ||
                record.registrationNumber
                    .toLowerCase()
                    .includes(filters.searchTerm.toLowerCase()) ||
                record.siteName
                    .toLowerCase()
                    .includes(filters.searchTerm.toLowerCase()) ||
                record.locationName
                    .toLowerCase()
                    .includes(filters.searchTerm.toLowerCase());

            /* ---------- VEHICLE TYPE ---------- */
            const matchesVehicleType =
                filters.vehicleType === "all" ||
                record.vehicleType === filters.vehicleType;

            /* ---------- SITE ---------- */
            const matchesSite =
                filters.siteFilter === "all" ||
                record.siteName === filters.siteFilter;

            /* ---------- LOCATION ---------- */
            const matchesLocation =
                filters.locationFilter === "all" ||
                record.locationName === filters.locationFilter;

            /* ---------- Camera Id ---------- */
            const matchesCamera =
                filters.cameraFilter === "all" ||
                record.cameraId === filters.cameraFilter;

            /* ---------- DATE RANGE ---------- */
            const recordDate = parseRecordDate(record.date);

            const fromDateValid = !filters.fromDate
                ? true
                : recordDate >= new Date(filters.fromDate);

            const toDateValid = !filters.toDate
                ? true
                : recordDate <= new Date(filters.toDate);

            const matchesDate = fromDateValid && toDateValid;

            return (
                matchesSearch &&
                matchesVehicleType &&
                matchesSite &&
                matchesLocation &&
                matchesCamera && 
                matchesDate
            );
        });
    }, [records, filters]);
};

/* ---------- DATE PARSER ---------- */
const parseRecordDate = (dateStr: string) => {
    return new Date(dateStr.replace(/(\d{2}) (\w{3}) (\d{4})/, "$2 $1, $3"));
};


export const useUniqueValues = (records: vehicleclassified[]) => {
    return useMemo(() => {
        return {
            sites: Array.from(new Set(records.map(record => record.siteName))),
            locations: Array.from(new Set(records.map(record => record.locationName))),
            cameraId: Array.from(new Set(records.map(record => record.cameraId)))
        };
    }, [records]);
};