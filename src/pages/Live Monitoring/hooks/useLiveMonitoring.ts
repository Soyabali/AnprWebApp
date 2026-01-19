/** @format */

import { useMemo } from 'react';
import { DetectionRecord, LiveMonitorFilterState } from '../Types/livemontoringtype';


export const useFilteredLivemontoring = (
    records: DetectionRecord[],
    filters: LiveMonitorFilterState
) => {
    return useMemo(() => {
        return records.filter(record => {
            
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

            return (
                matchesSite &&
                matchesLocation &&
                matchesCamera 
            );
        });
    }, [records, filters]);
};

export const useUniqueValues = (records: DetectionRecord[]) => {
    return useMemo(() => {
        return {
            sites: Array.from(new Set(records.map(record => record.camera.site.site_name))),
            locations: Array.from(new Set(records.map(record => record.camera.location.location_name))),
            cameraId: Array.from(new Set(records.map(record => record.camera.camera_id)))
        };
    }, [records]);
};