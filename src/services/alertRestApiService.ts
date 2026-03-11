// services/alertRestApiService.ts
import axios, { AxiosInstance, AxiosError } from 'axios';
import { HotlistAlert, AlertStatus } from '../components/context/types/alerttypes';

interface UpdateAlertPayload {
  status: AlertStatus;
  acknowledged_by: string;
  acknowledged_at: string;
  notes?: string;
}

interface AlertApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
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
      const response = await this.apiClient.get<AlertApiResponse<HotlistAlert[]>>(
        'api/alerts/all_alerts'
      );

      if (response.data.success && response.data.data) {
        console.log(`✓ Fetched ${response.data.data.length} alerts`);
        return response.data.data;
      }
      return [];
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
      const response = await this.apiClient.get<AlertApiResponse<HotlistAlert[]>>(
        `api/alerts/recent?limit=${limit}`
      );

      if (response.data.success && response.data.data) {
        console.log(`✓ Fetched ${response.data.data.length} recent alerts`);
        return response.data.data;
      }
      return [];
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
      const response = await this.apiClient.put<AlertApiResponse<HotlistAlert>>(
        `api/alerts/update_alert/${alertId}`,
        payload
      );

      if (response.data.success && response.data.data) {
        console.log(`✓ Alert updated successfully: ${alertId}`);
        return response.data.data;
      }
      throw new Error(response.data.message || 'Failed to update alert');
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
      const response = await this.apiClient.delete<AlertApiResponse<null>>(
        `api/alerts/delete_alert/${alertId}`
      );

      if (response.data.success) {
        console.log(`✓ Alert deleted successfully: ${alertId}`);
        return true;
      }
      throw new Error(response.data.message || 'Failed to delete alert');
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
