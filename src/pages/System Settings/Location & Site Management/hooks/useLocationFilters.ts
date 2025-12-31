import { useMemo } from 'react';
import { LocationResponse, LocationFilterState, SiteLocationResponse, SiteFilterState } from '../types/locationType';

export const useLocationFilters = (location: LocationResponse[], filters: LocationFilterState) => {
    return useMemo(() => {
        return location.filter(location => {
            const matchesSearch = filters.searchTerm === "" ||
                location.location.location_name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                location.project_name.toLowerCase().includes(filters.searchTerm.toLowerCase())

            const matchesProject = filters.projectId === null || location.project_id === filters.projectId;

            return matchesSearch && matchesProject;
        });
    }, [location, filters]);
};


export const useSiteFilters = (site: SiteLocationResponse[], filters: SiteFilterState) => {
    return useMemo(() => {
        return site.filter(site => {
            const matchesSearch = filters.searchTerm === "" ||
                site.site.site_name.toLowerCase().includes(filters.searchTerm.toLowerCase())

            return matchesSearch;
        });
    }, [site, filters]);
};