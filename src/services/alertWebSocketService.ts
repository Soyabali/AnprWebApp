// services/alertWebSocketService.ts
import { HotlistAlert, WebSocketMessage } from '../components/context/types/alerttypes';
import { getWebSocketUrl, WebSocketConfig } from '../utils/websocketConfig';

type AlertCallback = (alert: HotlistAlert) => void;
type ConnectionCallback = (connected: boolean) => void;
type MessageCallback = (message: WebSocketMessage) => void;

class AlertWebSocketService {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = WebSocketConfig.maxReconnectAttempts;
  private reconnectDelay = WebSocketConfig.reconnectDelay;
  private alertCallbacks: Set<AlertCallback> = new Set();
  private connectionCallbacks: Set<ConnectionCallback> = new Set();
  private messageCallbacks: Set<MessageCallback> = new Set();

  constructor() {
    this.url = getWebSocketUrl();
  }

  /**
   * Connect to WebSocket server
   */
  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        console.log(`Connecting to WebSocket: ${this.url}`);
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
          console.log('✓ WebSocket connected');
          this.reconnectAttempts = 0;
          this.notifyConnectionCallbacks(true);
          resolve();
        };

        this.ws.onmessage = (event) => {
          try {
            const message: WebSocketMessage = JSON.parse(event.data);
            console.log('📬 WebSocket message:', message.event);

            // Notify all message callbacks
            this.messageCallbacks.forEach(callback => callback(message));

            // Handle alert_created events
            if (message.event === 'alert_created' && message.data) {
              const alert = message.data as HotlistAlert;
              console.log('🚨 New alert received:', alert.alert_id, alert.vehicle.plate_number);
              this.notifyAlertCallbacks(alert);
            }
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        this.ws.onerror = (error) => {
          console.error('❌ WebSocket error:', error);
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('⊘ WebSocket disconnected');
          this.notifyConnectionCallbacks(false);
          this.attemptReconnect();
        };
      } catch (error) {
        console.error('Failed to create WebSocket:', error);
        reject(error);
      }
    });
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  /**
   * Check if WebSocket is connected
   */
  isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }

  /**
   * Send a message to the WebSocket server
   */
  send(event: string, data: any): void {
    if (!this.isConnected()) {
      console.warn('WebSocket is not connected');
      return;
    }

    try {
      const message: WebSocketMessage = {
        event,
        version: '1.0',
        source: 'frontend',
        timestamp: new Date().toISOString(),
        data,
      };
      this.ws!.send(JSON.stringify(message));
    } catch (error) {
      console.error('Error sending WebSocket message:', error);
    }
  }

  /**
   * Acknowledge an alert
   */
  acknowledgeAlert(alertId: string, userId: string): void {
    this.send('alert_acknowledged', {
      alert_id: alertId,
      acknowledged_by: userId,
      acknowledged_at: new Date().toISOString(),
    });
  }

  /**
   * Subscribe to alert events
   */
  onAlert(callback: AlertCallback): () => void {
    this.alertCallbacks.add(callback);
    return () => this.alertCallbacks.delete(callback);
  }

  /**
   * Subscribe to connection events
   */
  onConnectionChange(callback: ConnectionCallback): () => void {
    this.connectionCallbacks.add(callback);
    return () => this.connectionCallbacks.delete(callback);
  }

  /**
   * Subscribe to raw WebSocket messages
   */
  onMessage(callback: MessageCallback): () => void {
    this.messageCallbacks.add(callback);
    return () => this.messageCallbacks.delete(callback);
  }

  /**
   * Notify all alert callbacks
   */
  private notifyAlertCallbacks(alert: HotlistAlert): void {
    this.alertCallbacks.forEach(callback => {
      try {
        callback(alert);
      } catch (error) {
        console.error('Error in alert callback:', error);
      }
    });
  }

  /**
   * Notify all connection callbacks
   */
  private notifyConnectionCallbacks(connected: boolean): void {
    this.connectionCallbacks.forEach(callback => {
      try {
        callback(connected);
      } catch (error) {
        console.error('Error in connection callback:', error);
      }
    });
  }

  /**
   * Attempt to reconnect to WebSocket
   */
  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * (this.reconnectAttempts * 0.5);
      console.log(`⟳ Reconnecting... (${this.reconnectAttempts}/${this.maxReconnectAttempts}) - waiting ${Math.round(delay / 1000)}s`);
      
      setTimeout(() => {
        this.connect().catch(error => {
          console.error('Reconnect failed:', error);
        });
      }, delay);
    } else {
      console.error('❌ Max reconnect attempts reached');
      this.notifyConnectionCallbacks(false);
    }
  }
}

// Export singleton instance
export const alertWebSocketService = new AlertWebSocketService();
export default alertWebSocketService;
