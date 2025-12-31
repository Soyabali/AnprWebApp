import { useMemo } from 'react';
import { Location, LocationFilterState, Site, SiteFilterState } from '../types/locationType';

export const useLocationFilters = (location: Location[], filters: LocationFilterState) => {
    return useMemo(() => {
        return location.filter(location => {
            const matchesSearch = filters.searchTerm === "" ||
                location.name.toLowerCase().includes(filters.searchTerm.toLowerCase())

            return matchesSearch;
        });
    }, [location, filters]);
};


export const useSiteFilters = (site: Site[], filters: SiteFilterState) => {
    return useMemo(() => {
        return site.filter(site => {
            const matchesSearch = filters.searchTerm === "" ||
                site.name.toLowerCase().includes(filters.searchTerm.toLowerCase())

            return matchesSearch;
        });
    }, [site, filters]);
};