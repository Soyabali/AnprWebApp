/** @format */

import { useMemo } from 'react';
import { Detection, FilterState } from '../Types/livemontoringtype';


export const useFilteredLivemontoring = (
    records: Detection[],
    filters: FilterState
) => {
    return useMemo(() => {
        return records.filter(record => {
            /* ---------- SEARCH ---------- */
            const matchesSearch =
                !filters.searchTerm ||
                record.registration_number
                    .toLowerCase()
                    .includes(filters.searchTerm.toLowerCase()) ||
                record.camera.site.site_name
                    .toLowerCase()
                    .includes(filters.searchTerm.toLowerCase()) ||
                record.camera.location.location_name
                    .toLowerCase()
                    .includes(filters.searchTerm.toLowerCase());

            /* ---------- VEHICLE TYPE ---------- */
            const matchesVehicleType =
                filters.vehicleType === "all" ||
                record.vehicle_type === filters.vehicleType;

            /* ---------- SITE ---------- */
            const matchesSite =
                filters.siteFilter === "all" ||
                record.camera.site.site_name === filters.siteFilter;

            /* ---------- LOCATION ---------- */
            const matchesLocation =
                filters.locationFilter === "all" ||
                record.camera.location.location_name === filters.locationFilter;

            /* ---------- Camera Id ---------- */
            const matchesCamera =
                filters.cameraFilter === "all" ||
                record.camera.camera_id === filters.cameraFilter;

            /* ---------- DATE RANGE ---------- */
            const recordDate = parseRecordDate(record.captured_at);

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


export const useUniqueValues = (records: Detection[]) => {
    return useMemo(() => {
        return {
            sites: Array.from(new Set(records.map(record => record.camera.site.site_name))),
            locations: Array.from(new Set(records.map(record => record.camera.location.location_name))),
            cameraId: Array.from(new Set(records.map(record => record.camera.camera_id)))
        };
    }, [records]);
};