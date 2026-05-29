// services/alertRestApiService.ts
import axios, { AxiosInstance, AxiosError } from 'axios';
import { HotlistAlert, AlertStatus } from '../components/context/types/alerttypes';

/**
 * Transform flat REST API alert response to nested HotlistAlert format
 */
function transformApiAlert(raw: any): HotlistAlert {
  // If already in nested format (from WebSocket or already transformed), return as-is
  if (raw.vehicle && raw.camera && raw.audit) {
    return raw as HotlistAlert;
  }

  return {
    alert_id: raw.alert_id || raw.id,
    alert_type: raw.type || raw.alert_type || 'hotlist',
    severity: raw.severity || 'warning',
    status: raw.status || 'pending',
    title: raw.title || '',
    description: raw.description || '',
    vehicle: {
      plate_number: raw.plate_number || '',
      confidence: raw.confidence || 0,
      type: raw.metadata?.vehicle_type || '',
      make: raw.metadata?.vehicle_make || '',
      model: raw.metadata?.vehicle_model || '',
      color: raw.metadata?.vehicle_color || null,
    },
    camera: {
      camera_id: raw.metadata?.camera_id || '',
      location_id: raw.location_id || '',
      location_name: raw.metadata?.location_name || '',
      site_id: raw.site_id || '',
      site_name: raw.metadata?.site_name || '',
    },
    hotlist: {
      hotlist_id: raw.hotlist_id || '',
    },
    media: {
      image_url: raw.image_url || raw.metadata?.image_url || null,
    },
    audit: {
      created_at: raw.created_at || raw.metadata?.event_timestamp || '',
      updated_at: raw.updated_at || '',
      acknowledged_by: raw.acknowledged_by || null,
      acknowledged_at: raw.acknowledged_at || null,
    },
  };
}

interface UpdateAlertPayload {
  status: AlertStatus;
  acknowledged_by: string;
  acknowledged_at: string;
  notes?: string;
}

class AlertRestApiService {
  private apiClient: AxiosInstance;
  private baseUrl: string;

  constructor() {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://192.168.5.101:8000';
    this.baseUrl = apiUrl.endsWith('/') ? apiUrl : `${apiUrl}/`;
    const token = localStorage.getItem("access_token");

    this.apiClient = axios.create({
      baseURL: this.baseUrl,
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        "Content-Type": "application/json",
      },

      timeout: 15000,
    });

    // Add response interceptor for error handling
    this.apiClient.interceptors.response.use(
      response => response,
      error => this.handleError(error)
    );
  }

  /**
   * Fetch all alerts
   */
  async getAllAlerts(): Promise<HotlistAlert[]> {
    try {
      console.log('📡 Fetching all alerts...');
      const response = await this.apiClient.get('api/alerts/all_alerts');
      const data = response.data;

      // Handle both formats: plain array or {success, data} wrapper
      const alerts: any[] = Array.isArray(data) ? data : (data?.data || []);
      console.log(`✓ Fetched ${alerts.length} alerts`);
      return alerts.map(transformApiAlert);
    } catch (error) {
      console.error('Error fetching all alerts:', error);
      throw error;
    }
  }

  /**
   * Fetch recent alerts
   */
  async getRecentAlerts(limit: number = 20): Promise<HotlistAlert[]> {
    try {
      const response = await this.apiClient.get(
        `api/alerts/recent?limit=${limit}`
      );
      const data = response.data;

      // Handle both formats: plain array or {success, data} wrapper
      const alerts: any[] = Array.isArray(data) ? data : (data?.data || []);
      console.log(`✓ Fetched ${alerts.length} recent alerts`);
      return alerts.map(transformApiAlert);
    } catch (error) {
      console.error('Error fetching recent alerts:', error);
      throw error;
    }
  }

  /**
   * Update an alert
   */
  async updateAlert(alertId: string, payload: UpdateAlertPayload): Promise<HotlistAlert> {
    try {
      console.log(`📝 Updating alert: ${alertId}`);
      const response = await this.apiClient.patch(
        `api/alerts/update_alert/${alertId}`,
        payload
      );
      const data = response.data;
      const alert = data?.data || data;
      console.log(`✓ Alert updated successfully: ${alertId}`);
      return transformApiAlert(alert);
    } catch (error) {
      console.error(`Error updating alert ${alertId}:`, error);
      throw error;
    }
  }

  /**
   * Delete an alert
   */
  async deleteAlert(alertId: string): Promise<boolean> {
    try {
      console.log(`🗑️  Deleting alert: ${alertId}`);
      await this.apiClient.delete(
        `api/alerts/delete_alert/${alertId}`
      );
      console.log(`✓ Alert deleted successfully: ${alertId}`);
      return true;
    } catch (error) {
      console.error(`Error deleting alert ${alertId}:`, error);
      throw error;
    }
  }

  /**
   * Acknowledge an alert via REST API
   */
  async acknowledgeAlert(
    alertId: string,
    acknowledgedBy: string,
    notes?: string
  ): Promise<HotlistAlert> {
    return this.updateAlert(alertId, {
      status: 'acknowledged',
      acknowledged_by: acknowledgedBy,
      acknowledged_at: new Date().toISOString(),
      notes,
    });
  }

  /**
   * Set alert status to resolved
   */
  async resolveAlert(alertId: string, resolvedBy: string, notes?: string): Promise<HotlistAlert> {
    return this.updateAlert(alertId, {
      status: 'resolved',
      acknowledged_by: resolvedBy,
      acknowledged_at: new Date().toISOString(),
      notes,
    });
  }

  /**
   * Ignore an alert
   */
  async ignoreAlert(alertId: string, ignoredBy: string, notes?: string): Promise<HotlistAlert> {
    return this.updateAlert(alertId, {
      status: 'ignored',
      acknowledged_by: ignoredBy,
      acknowledged_at: new Date().toISOString(),
      notes,
    });
  }

  /**
   * Handle axios errors
   */
  private handleError(error: AxiosError): never {
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const data = error.response.data as any;
      const message = data?.message || data?.error || 'API request failed';

      console.error(`API Error (${status}): ${message}`);
      throw new Error(`${message} (${status})`);
    } else if (error.request) {
      // Request made but no response
      console.error('No response from server:', error.request);
      throw new Error('No response from server. Check your connection.');
    } else {
      // Error in request setup
      console.error('Request error:', error.message);
      throw error;
    }
  }

  /**
   * Get API base URL
   */
  getBaseUrl(): string {
    return this.baseUrl;
  }
}

// Export singleton instance
export const alertRestApiService = new AlertRestApiService();
export default alertRestApiService;
