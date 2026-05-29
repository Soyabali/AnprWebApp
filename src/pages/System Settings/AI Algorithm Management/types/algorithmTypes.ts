/** @format */

export type AlgorithmStatus = "active" | "inactive" | "maintenance";
export type AlgorithmCategory = "anpr" | "violation" | "classification";

export interface AIAlgorithm {
    algorithm_id: string;
    name: string;
    description: string;
    category: AlgorithmCategory;
    status: AlgorithmStatus;
    version: string;
    accuracy: number;
    last_updated: string;
    is_enabled: boolean;
    configuration: AlgorithmConfiguration;
}

export interface AlgorithmConfiguration {
    confidence_threshold: number;
    processing_fps: number;
    gpu_enabled: boolean;
    model_path?: string;
}

export interface AlgorithmFilterState {
    searchTerm: string;
    categoryFilter: AlgorithmCategory | "all";
    statusFilter: AlgorithmStatus | "all";
}

export interface AlgorithmListApiResponse {
    data: AIAlgorithm[];
    meta: {
        total: number;
        page: number;
        page_size: number;
    };
}

export interface AlgorithmTogglePayload {
    algorithm_id: string;
    is_enabled: boolean;
}

export interface AlgorithmUpdatePayload {
    name?: string;
    description?: string;
    status?: AlgorithmStatus;
    is_enabled?: boolean;
    configuration?: Partial<AlgorithmConfiguration>;
}

export interface AIAlgorithmFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApplyFilters: (filters: AlgorithmFilterState) => void;
    initialFilters: AlgorithmFilterState;
}


export const INITIAL_ALGORITHM_FILTERS: AlgorithmFilterState = {
    searchTerm: "",
    categoryFilter: "all",
    statusFilter: "all",
};

export const ALGORITHM_CATEGORIES: { value: AlgorithmCategory | "all"; label: string }[] = [
    { value: "all", label: "All Categories" },
    { value: "anpr", label: "Number Plate Recognition" },
    { value: "violation", label: "Violation Detection" },
    { value: "classification", label: "Vehicle Classification" },
];

export const ALGORITHM_STATUSES: { value: AlgorithmStatus | "all"; label: string }[] = [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
    { value: "maintenance", label: "Maintenance" },
];
