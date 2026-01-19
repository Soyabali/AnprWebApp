
export type Permission = string;


export interface Role {
    id: string;
    name: string;
    permissions: Permission[];
    created_at: string; 
    updated_at: string;
}


export interface User {
    id: string;
    username: string;
    password_hash: string;
    role_id: string;
    is_active: boolean;
    created_at: string; // ISO string
    updated_at: string; // ISO string
    role: Role;
}

export interface Pagination {
    page: number;
    page_size: number;
    total: number;
    total_pages: number;
}

export interface UsersListResponse {
    data: User[];
    pagination: Pagination;
}


export interface CreateUserPayload {
  username: string;
  password: string;
  role_id: string;
}

export interface UserFormData {
  username: string;
  password: string;
  role_id: string | '';
}


export interface UserRole {
  id: number;
  name: string;
  permissions: string[];
}

export interface CreateUserRolePayload {
  name: string;
  permissions: string[];
}


export interface Permissions {
  id: number;
  name: string;
}





export interface UserFilterState {
  searchTerm: string;
  role: string;
}

export interface UserRoleFilterState {
  searchTerm: string;
}

export type NotificationSeverity = 'success' | 'error' | 'info';
export interface NotificationState {
  open: boolean;
  message: string;
  severity: NotificationSeverity;
}


export interface AddEditUserModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (user: Partial<CreateUserPayload>) => void;
  user?: User | null;
  isEdit: boolean;
}




export interface AddEditUserRoleModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (user: Partial<UserRole>) => void;
  userrole?: UserRole | null;
  isEdit: boolean;
}
