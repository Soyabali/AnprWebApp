export interface LocationResponse {
  location: ApiLocation;
  project_id: number;
  project_name: string;
  created_at: string; // ISO timestamp
}

export interface ApiLocation {
  location_id: number;
  location_name: string;
}


export interface CreateLocationPayload {
  name: string;
  project_id: number | null;
}



export interface LocationFilterState {
  searchTerm: string;
  projectId: number | null;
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
  location?: LocationResponse | null;
  isEdit: boolean;
}

export interface SiteLocationResponse {
  site: ApiSite;
  location: ApiLocation;
  created_at: string;
}


export interface ApiSite {
  site_id: number;
  site_name: string;
}

export interface ApiLocation {
  location_id: number;
  location_name: string;
}


export interface CreateSitePayload {
  name: string;
  location_id: number | null;
}


export interface AddEditSiteModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (vehicle: Partial<CreateSitePayload>) => void;
  site?: SiteLocationResponse | null;
  isEdit: boolean;
}

export interface SiteFilterState {
  searchTerm: string;
}

export interface SiteFiltersModalProps {
  open: boolean;
  onClose: () => void;
  onApplyFilters: (filters: SiteFilterState) => void;
  initialFilters: SiteFilterState;
}



export interface projects {
  name: number;
  id: number;
}