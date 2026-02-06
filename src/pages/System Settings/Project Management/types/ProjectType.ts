export interface projectdata {
  id: string;
  name: string;
  created_at: string;
}


export interface Pagination {
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
}

export interface projectResponse {
  data: projectdata[];
  meta: Pagination;
}



export interface CreateProjectPayload {
  name: string;
}



export interface ProjectFilterState {
  searchTerm: string;
}


export interface ProjectFiltersModalProps {
  open: boolean;
  onClose: () => void;
  onApplyFilters: (filters: ProjectFilterState) => void;
  initialFilters: ProjectFilterState;
}


export interface AddEditProjectModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (vehicle: Partial<CreateProjectPayload>) => void;
  project?: projectdata | null;
  isEdit: boolean;
  loading: boolean
}


