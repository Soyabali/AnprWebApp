// types/alert.types.ts
export type AlertType = 'hotlist' | 'violation' | 'system' | 'custom';
export type AlertSeverity = 'info' | 'warning' | 'error' | 'critical';
export type AlertStatus = 'pending' | 'acknowledged' | 'resolved' | 'ignored';

export interface Vehicle {
  plate_number: string;
  confidence: number; // 0-1
  type: string;
  make: string;
  model: string;
  color: string | null;
}

export interface Camera {
  camera_id: string;
  location_id: string;
  location_name: string;
  site_id: string;
  site_name: string;
}

export interface Hotlist {
  hotlist_id: string;
}

export interface Media {
  image_url: string | null;
}

export interface Audit {
  created_at: string;
  updated_at: string;
  acknowledged_by: string | null;
  acknowledged_at: string | null;
}

export interface HotlistAlert {
  alert_id: string;
  alert_type: AlertType;
  severity: AlertSeverity;
  status: AlertStatus;
  title: string;
  description: string;
  vehicle: Vehicle;
  camera: Camera;
  hotlist: Hotlist;
  media: Media;
  audit: Audit;
}

export interface WebSocketMessage<T = any> {
  event: string;
  version: string;
  source: string;
  timestamp: string;
  data: T;
}

export interface AlertState {
  activeAlerts: HotlistAlert[];
  acknowledgedAlerts: Set<string>;
  wsAlertIds: Set<string>;  // alert_ids received via WebSocket (for modal + sound)
  soundEnabled: boolean;
  wsConnected: boolean;
  loadingAlerts?: boolean;
  error?: string | null;
}