// services/mockAlertService.ts
import { HotlistAlert } from '../components/context/types/alerttypes';

const mockLicensePlates = [
  'ABC-123', 'XYZ-789', 'DEF-456', 'GHI-789', 'JKL-012',
  'MNO-345', 'PQR-678', 'STU-901', 'VWX-234', 'YZA-567'
];

const mockVehicleMakes = ['Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes', 'Audi', 'Tesla', 'Hyundai'];
const mockVehicleModels = ['Camry', 'Civic', 'F-150', 'X5', 'C-Class', 'A4', 'Model 3', 'Elantra'];
const mockColors = ['Red', 'Blue', 'Black', 'White', 'Silver', 'Gray', 'Green'];
const mockLocations = [
  'Main Street Intersection',
  'Highway Exit 5',
  'Downtown Plaza',
  'Shopping Mall Entrance',
  'School Zone Camera',
  'Bridge Toll Plaza'
];
const mockCameraIds = ['CAM-001', 'CAM-002', 'CAM-003', 'CAM-004', 'CAM-005'];

const alertTypes: Array<HotlistAlert['alertType']> = [
  'STOLEN', 'WANTED', 'SUSPICIOUS', 'EXPIRED_REGISTRATION', 'NO_INSURANCE'
];

const severities: Array<HotlistAlert['severity']> = ['HIGH', 'MEDIUM', 'LOW'];

export class MockAlertService {
  private alertCallbacks: ((alert: HotlistAlert) => void)[] = [];
  private intervalId: NodeJS.Timeout | null = null;

  // Subscribe to alerts
  subscribe(callback: (alert: HotlistAlert) => void) {
    this.alertCallbacks.push(callback);
    return () => {
      this.alertCallbacks = this.alertCallbacks.filter(cb => cb !== callback);
    };
  }

  // Start generating mock alerts
  startGenerating(intervalMs: number = 10000) {
    this.stopGenerating();
    
    this.intervalId = setInterval(() => {
      const alert = this.generateMockAlert();
      this.alertCallbacks.forEach(callback => callback(alert));
    }, intervalMs);

    // Also generate one immediately
    setTimeout(() => {
      const initialAlert = this.generateMockAlert();
      this.alertCallbacks.forEach(callback => callback(initialAlert));
    }, 1000);
  }

  // Stop generating alerts
  stopGenerating() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  // Generate a single mock alert on demand
  generateMockAlert(): HotlistAlert {
    const now = new Date();
    const randomMinutesAgo = Math.floor(Math.random() * 60);
    const timestamp = new Date(now.getTime() - randomMinutesAgo * 60000);

    const severity = severities[Math.floor(Math.random() * severities.length)];
    const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
    
    // Higher confidence for higher severity
    const baseConfidence = severity === 'HIGH' ? 85 : severity === 'MEDIUM' ? 70 : 50;
    const confidence = baseConfidence + Math.floor(Math.random() * 15);

    return {
      id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      licensePlate: mockLicensePlates[Math.floor(Math.random() * mockLicensePlates.length)],
      vehicleMake: mockVehicleMakes[Math.floor(Math.random() * mockVehicleMakes.length)],
      vehicleModel: mockVehicleModels[Math.floor(Math.random() * mockVehicleModels.length)],
      vehicleColor: mockColors[Math.floor(Math.random() * mockColors.length)],
      alertType,
      confidence,
      location: mockLocations[Math.floor(Math.random() * mockLocations.length)],
      cameraId: mockCameraIds[Math.floor(Math.random() * mockCameraIds.length)],
      timestamp,
      severity,
      description: this.generateDescription(alertType, severity),
    };
  }

  private generateDescription(alertType: string, severity: string): string {
    const descriptions: Record<string, string[]> = {
      STOLEN: [
        'Vehicle reported stolen 2 days ago',
        'Stolen vehicle alert - police investigation ongoing',
        'Reported stolen from downtown parking lot',
        'Insurance fraud investigation vehicle',
      ],
      WANTED: [
        'Vehicle owner wanted for questioning',
        'Associated with recent criminal activity',
        'Vehicle involved in hit-and-run incident',
        'Owner has outstanding warrants',
      ],
      SUSPICIOUS: [
        'Multiple cameras detected rapid movement',
        'Vehicle circling area for extended period',
        'License plate obscured previously',
        'Unusual vehicle for this time of day',
      ],
      EXPIRED_REGISTRATION: [
        'Registration expired 6 months ago',
        'No valid registration found in database',
        'Registration suspended due to violations',
      ],
      NO_INSURANCE: [
        'No active insurance policy found',
        'Insurance cancelled 30 days ago',
        'Multiple insurance violations',
      ],
    };

    const typeDescriptions = descriptions[alertType] || ['Alert triggered by system'];
    return typeDescriptions[Math.floor(Math.random() * typeDescriptions.length)];
  }

  // Generate multiple alerts at once (for testing the panel)
  generateMultipleAlerts(count: number): HotlistAlert[] {
    return Array.from({ length: count }, (_, i) => {
      const alert = this.generateMockAlert();
      // Space out timestamps
      alert.timestamp = new Date(Date.now() - i * 60000);
      return alert;
    });
  }
}

// Singleton instance
export const mockAlertService = new MockAlertService();