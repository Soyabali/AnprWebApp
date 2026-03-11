// utils/websocketConfig.ts
/**
 * WebSocket Configuration
 * Provides utilities for WebSocket URL construction and configuration
 */

export const getWebSocketUrl = (): string => {
  // Use environment variable if available
  const envUrl = import.meta.env.VITE_WEBSOCKET_URL;
  if (envUrl) {
    return envUrl + '/api/ws-alerts';
  }

  // Fallback: construct from current location
  const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
  const apiUrl = import.meta.env.VITE_API_URL?.replace(/^https?:\/\//, '') || window.location.host;
  
  return `${protocol}://${apiUrl}/api/ws-alerts`;
};

export const WebSocketConfig = {
  // Reconnection settings
  maxReconnectAttempts: 5,
  reconnectDelay: 3000, // 3 seconds
  reconnectBackoffMultiplier: 1.5,

  // Message handling
  messageTimeout: 30000, // 30 seconds

  // Alert retention
  maxAlertsToKeep: 100,
  alertRetentionHours: 24,
};
