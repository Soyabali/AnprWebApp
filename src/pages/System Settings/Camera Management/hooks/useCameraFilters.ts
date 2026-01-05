/** @format */

import { useMemo } from 'react';
import { Camera, CameraFilterState } from '../types/camera';

export const useFilteredCameras = (cameras: Camera[], filters: CameraFilterState) => {
    return useMemo(() => {
        return cameras?.filter(camera => {
            const matchesSearch = filters.searchTerm === "" ||
                camera.camera_id.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                camera.ip_address.toLowerCase().includes(filters.searchTerm.toLowerCase());

            const matchesStatus = filters.statusFilter === "all" || camera.health_status === filters.statusFilter;
            const matchesSite = filters.siteFilter === "all" || camera.site.site_id === filters.siteFilter;
            const matchesLocation = filters.locationFilter === "all" || camera.location.location_id === filters.locationFilter;

            return matchesSearch && matchesStatus && matchesSite && matchesLocation;
        });
    }, [cameras, filters]);
};

export const useCameraStatistics = (cameras: Camera[]) => {
    return useMemo(() => {
        return {
            onlineCount: cameras?.filter(cam => cam.health_status === "online").length,
            offlineCount: cameras?.filter(cam => cam.health_status === "offline").length,
            warningCount: cameras?.filter(cam => cam.health_status === "warning").length,
            maintenanceCount: cameras?.filter(cam => cam.health_status === "maintenance").length
        };
    }, [cameras]);
};

export const useUniqueValues = (cameras: Camera[]) => {
    return useMemo(() => {
        return {
            sites: Array.from(new Set(cameras?.map(camera => camera.site))),
            location: Array.from(new Set(cameras?.map(camera => camera.location)))
        };
    }, [cameras]);
};

