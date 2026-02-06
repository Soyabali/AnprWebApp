// types/alert.types.ts
export interface HotlistAlert {
  id: string;
  licensePlate: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleColor: string;
  alertType: 'STOLEN' | 'WANTED' | 'SUSPICIOUS' | 'EXPIRED_REGISTRATION' | 'NO_INSURANCE';
  confidence: number; // 0-100
  location: string;
  cameraId: string;
  timestamp: Date;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  description?: string;
}

export interface AlertState {
  activeAlerts: HotlistAlert[];
  acknowledgedAlerts: Set<string>;
  soundEnabled: boolean;
  autoAcknowledge: boolean;
}