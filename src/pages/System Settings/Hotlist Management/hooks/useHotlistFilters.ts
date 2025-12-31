/** @format */

import { useMemo } from 'react';
import { HotlistFilterState, HotlistStats, HotlistVehicle } from '../Types/hotlist';

export const useFilteredHotlists = (
    hotlists: HotlistVehicle[],
    filters: HotlistFilterState
): HotlistVehicle[] => {
    return useMemo(() => {
        return hotlists.filter((hotlist) => {
            // Search filter
            if (filters.search) {
                const searchLower = filters.search.toLowerCase();
                const matchesSearch =
                    hotlist.license_plate.toLowerCase().includes(searchLower) ||
                    hotlist.vehicle_make.toLowerCase().includes(searchLower) ||
                    hotlist.vehicle_model.toLowerCase().includes(searchLower) ||
                    hotlist.reason.toLowerCase().includes(searchLower) ||
                    hotlist.notes.toLowerCase().includes(searchLower);

                if (!matchesSearch) return false;
            }

            // List type filter
            if (filters.list_type.length > 0 && !filters.list_type.includes(hotlist.list_type)) {
                return false;
            }

            // Status filter
            if (filters.status.length > 0 && !filters.status.includes(hotlist.status)) {
                return false;
            }

            // Severity filter
            if (filters.severity.length > 0 && !filters.severity.includes(hotlist.severity)) {
                return false;
            }

            // Vehicle type filter
            if (filters.vehicle_type.length > 0 && !filters.vehicle_type.includes(hotlist.vehicle_type)) {
                return false;
            }

            // Date range filter
            if (filters.start_date) {
                const startDate = new Date(filters.start_date);
                const addedDate = new Date(hotlist.added_date);
                if (addedDate < startDate) return false;
            }

            if (filters.end_date) {
                const endDate = new Date(filters.end_date);
                const addedDate = new Date(hotlist.added_date);
                if (addedDate > endDate) return false;
            }

            // Has image filter
            if (filters.has_image !== null) {
                if (filters.has_image && !hotlist.image_url) return false;
                if (!filters.has_image && hotlist.image_url) return false;
            }

            // Has expiry filter
            if (filters.has_expiry !== null) {
                if (filters.has_expiry && !hotlist.expiry_date) return false;
                if (!filters.has_expiry && hotlist.expiry_date) return false;
            }

            return true;
        }).sort((a, b) => {
            // Sorting logic
            const order = filters.sort_order === 'asc' ? 1 : -1;
            
            switch (filters.sort_by) {
                case 'added_date':
                    return (new Date(a.added_date).getTime() - new Date(b.added_date).getTime()) * order;
                case 'expiry_date':
                    const aExpiry = a.expiry_date ? new Date(a.expiry_date).getTime() : Number.MAX_SAFE_INTEGER;
                    const bExpiry = b.expiry_date ? new Date(b.expiry_date).getTime() : Number.MAX_SAFE_INTEGER;
                    return (aExpiry - bExpiry) * order;
                case 'license_plate':
                    return a.license_plate.localeCompare(b.license_plate) * order;
                case 'severity':
                    const severityOrder = { 'LOW': 0, 'MEDIUM': 1, 'HIGH': 2, 'CRITICAL': 3 };
                    return (severityOrder[a.severity] - severityOrder[b.severity]) * order;
                case 'detection_count':
                    return (a.detection_count - b.detection_count) * order;
                default:
                    return 0;
            }
        });
    }, [hotlists, filters]);
};

export const useHotlistStats = (hotlists: HotlistVehicle[]): HotlistStats => {
    return useMemo(() => {
        const now = new Date();
        
        return {
            total: hotlists.length,
            blacklist: hotlists.filter(h => h.list_type === 'BLACKLIST').length,
            watchlist: hotlists.filter(h => h.list_type === 'WATCHLIST').length,
            whitelist: hotlists.filter(h => h.list_type === 'WHITELIST').length,
            priority: hotlists.filter(h => h.list_type === 'PRIORITY').length,
            expired: hotlists.filter(h => 
                h.expiry_date && new Date(h.expiry_date) < now
            ).length,
            critical: hotlists.filter(h => h.severity === 'CRITICAL').length,
            today_detections: hotlists.reduce((sum, h) => sum + h.detection_count, 0),
        };
    }, [hotlists]);
};