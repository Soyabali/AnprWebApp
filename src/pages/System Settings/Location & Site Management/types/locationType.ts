export interface locationdata {
  id: string;
  name: string;
  project_id: string;
  project_name: string;
  created_at: string;
}


export interface Pagination {
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
}

export interface locationResponse {
  data: locationdata[];
  meta: Pagination;
}



export interface CreateLocationPayload {
  name: string;
  project_id: string;
}



export interface LocationFilterState {
  searchTerm: string;
  projectIdFilter: string;
}


export interface LocationFiltersModalProps {
  open: boolean;
  onClose: () => void;
  onApplyFilters: (filters: LocationFilterState) => void;
  initialFilters: LocationFilterState;
}


export interface AddEditLocationModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (vehicle: Partial<CreateLocationPayload>) => void;
  location?: locationdata | null;
  isEdit: boolean;
  loading: boolean
}




export interface ApiSite {
  site_id: string;
  site_name: string;
}

export interface ApiLocation {
  location_id: string;
  location_name: string;
}

export interface Pagination {
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
}

export interface SiteLocationdata {
  site: ApiSite;
  location: ApiLocation;
  created_at: string;
}

export interface SiteResponse {
  data: SiteLocationdata[];
  meta: Pagination;
}

export interface CreateSitePayload {
  name: string;
  location_id: string;
}




export interface AddEditSiteModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (vehicle: Partial<CreateSitePayload>) => void;
  site?: SiteLocationdata | null;
  isEdit: boolean;
  loading: boolean
}

export interface SiteFilterState {
  searchTerm: string;
  locationidFilter: string;
}

export interface SiteFiltersModalProps {
  open: boolean;
  onClose: () => void;
  onApplyFilters: (filters: SiteFilterState) => void;
  initialFilters: SiteFilterState;
}



export interface projects {
  name: number;
  id: string;
}