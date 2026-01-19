export interface LocationResponse {
  id: string;
  name: string;
  project_id: string;
  project_name: string;
  created_at: string; 
}



export interface CreateLocationPayload {
  name: string;
  project_id: string ;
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
  site_id: string;
  site_name: string;
}

export interface ApiLocation {
  location_id: string;
  location_name: string;
}


export interface CreateSitePayload {
  name: string;
  location_id: string;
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