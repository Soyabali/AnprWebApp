// services/mockAlertService.ts
// DEPRECATED: Mock alert service has been replaced with WebSocket-based alert system
// All alerts now come from the backend via WebSocket API
// See WEBSOCKET_ALERT_GUIDE.md for integration details

import { HotlistAlert } from '../components/context/types/alerttypes';

/**
 * @deprecated Use alertWebSocketService instead
 * MockAlertService is no longer used. All alerts are now sourced from WebSocket API.
 */
export class MockAlertService {
  constructor() {
    console.warn('MockAlertService is deprecated. Use alertWebSocketService instead.');
  }

  subscribe(_callback: (alert: HotlistAlert) => void) {
    console.warn('MockAlertService is deprecated. Use alertWebSocketService instead.');
    return () => {};
  }

  startGenerating(_intervalMs?: number) {
    console.warn('MockAlertService is deprecated. Use alertWebSocketService instead.');
  }

  stopGenerating() {
    console.warn('MockAlertService is deprecated. Use alertWebSocketService instead.');
  }

  generateMockAlert(): HotlistAlert {
    throw new Error('MockAlertService is deprecated. Use alertWebSocketService instead.');
  }
}

// Singleton instance
export const mockAlertService = new MockAlertService();
export default MockAlertService;
