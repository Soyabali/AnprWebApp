export interface StatCardItem {
  label: string;
  value: string | number;
  description: string;
  gradient: string;
  icon?: string;
  path?: string;
}


export interface DashboardKPIs {
  platecapured: number;
  vehicleclassified: number;
  totalreports: number;
  totalhotlistvehicle: number;
  totaluser: number;
  total: number;
}

export interface VehicleCategoryCount {
  type: string;
  count: number;
}


export interface MapFeatures {
  geofencing: boolean;
  heatmaps: boolean;
  traffic: boolean;
}

export interface MapManagement {
  map_provider: "google" | "leaflet";
  map_style: "roadmap" | "satellite" | "hybrid" | "terrain";
  api_key: string;
  features: MapFeatures;
}



export interface DashboardSummaryResponse {
  kpis: DashboardKPIs;
  vehicleCategory: VehicleCategoryCount[];
  map_management: MapManagement;
}

export interface DashboardStatsProps {
  data: StatCardItem[];
}

export interface VehicleDistributionCardProps {
  loading:boolean;
  vehicleCategory: VehicleDataItem[];
}



export interface VehicleDataItem {
  name: string;
  value: number;
  color: string;
  [key: string]: string | number;
}



export interface VehicleTimeSeriesRecord {
  label: string;
  two_wheeler: number;
  three_wheeler: number;
  four_wheeler: number;
  heavy_vehicle: number;
}

export interface VehicleTimeSeriesData {
  records: VehicleTimeSeriesRecord[];
}

export interface VehicleTimeSeriesApiResponse {
  data: VehicleTimeSeriesData;
}


export interface VehicleTimeSeriesFilterState {
  timeFilter: string;
  vehicleTypeFilter: string;
}


export interface VehicleDetectionsCardProps {
  loading:boolean;
  data: VehicleTimeSeriesRecord[];
  appliedFilters: VehicleTimeSeriesFilterState;
  onApplyFilters: (filters: VehicleTimeSeriesFilterState) => void;
}




export interface Site {
  site_id: string;
  site_name: string;
}

export interface Location {
  location_id: string;
  location_name: string;
}

export type CameraHealthStatus =
  | "online"
  | "offline"
  | "warning"
  | "maintenance";




export interface Camera {
  id: number;
  camera_id: string;
  ip_address: string;
  port: number;
  protocol: string;
  username: string;
  password: string;
  channel: number;
  subtype: number;
  fps: number;
  model: string;
  stream_url: string;
  status: "active" | "offline" | "warning" | "maintenance";
  health_status: CameraHealthStatus;
  site: Site;
  location: Location;
  created_at: string;
  latitude: number;
  longitude: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface CameraListApiResponse {
  data: Camera[];
  meta: PaginationMeta;
}

export interface CameraDetailsModalProps {
  open: boolean;
  onClose: () => void;
  camera: Camera | null;
  handleViewVideo: (camera: Camera) => void;
}



export interface VideoFeedModalProps {
  open: boolean;
  onClose: () => void;
  camera: Camera | null;
  streamurl: CameraStreamInfo | null;
  streamingonloading: boolean;
  streamingoffloading: boolean;
}

export interface CameraTableRowProps {
  loading:boolean;
  cameraData: Camera[];
  page: number;
  rowsPerPage: number;
  total: number;
  handleChangePage: (
    event: unknown,
    newPage: number
  ) => void;
  handleChangeRowsPerPage: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;

  onViewDetails: (camera: Camera) => void;
  onViewVideo: (camera: Camera) => void;

}


export interface CameraMapProps {
  cameraData: Camera[];
  mapStyle?: "roadmap" | "satellite" | "hybrid" | "terrain";
  api_key?: string;
  features?: {
    geofencing?: boolean;
    heatmaps?: boolean;
    traffic?: boolean;
  };
  total:number
}



export interface CameraLocation {
  id: string;
  name: string;
  location: string;
  site: string;
  status: "Online" | "Offline" | "Warning" | "Maintenance";
  position: [number, number];
  lastActive: string;
  resolution: string;
}


export interface CameraStreamInfo {
  camera_id: string;
  stream_status: "running" | "stopped";
  protocol: "ws" | "http";
  ws_url: string;
  fps: number;
}

export interface CameraStreamResponse {
  message: string;
  data: CameraStreamInfo;
}


export interface CameraStreamData {
  camera_id: string;
}


// type/dashboard.ts
