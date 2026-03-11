# WebSocket Alert System Documentation

## Overview

The ANPR Frontend now integrates with a WebSocket-based real-time alert system. Alerts are streamed from the backend in real-time and displayed with enhanced UI/UX.

## Architecture

### Components

1. **alertWebSocketService** (`src/services/alertWebSocketService.ts`)
   - Manages WebSocket connection lifecycle
   - Handles automatic reconnection with exponential backoff
   - Emits alert events to subscribers

2. **AlertContext** (`src/components/context/AlertContext.tsx`)
   - Redux-like state management for alerts
   - Integrates with WebSocket service
   - Provides hooks for consuming alert state

3. **Alert Components**
   - `AlertPanel`: Drawer showing all active alerts with connection status
   - `AlertModal`: Enhanced modal for critical alerts with detailed information
   - `AlertNotification`: Toast notifications for all alerts
   - `AlertManager`: Orchestrates modal display for critical alerts

## Environment Configuration

### Setup Environment Variables

Create or update `.env` file:

```env
VITE_API_URL=http://localhost:8000
VITE_WEBSOCKET_URL=ws://localhost:8000
VITE_GOOGLE_MAPS_API_KEY=your-key-here
```

For production:

```env
VITE_API_URL=https://your-domain.com
VITE_WEBSOCKET_URL=wss://your-domain.com
```

## WebSocket Message Format

### Incoming Alert Message

```json
{
  "event": "alert_created",
  "version": "1.0",
  "source": "alert_service",
  "timestamp": "2026-02-11T15:55:56.673068Z",
  "data": {
    "alert_id": "ALT-20260211-257736",
    "alert_type": "hotlist",
    "severity": "warning",
    "status": "pending",
    "title": "Hotlist Vehicle Detected: DL8CAB1234",
    "description": "VIP Vehicle",
    "vehicle": {
      "plate_number": "DL8CAB1234",
      "confidence": 0.995,
      "type": "Auto",
      "make": "Tata Motors",
      "model": "Hatchback",
      "color": "null"
    },
    "camera": {
      "camera_id": "cam_001",
      "location_id": "695ce499d0f1495be7ff3016",
      "location_name": "Delhi gate",
      "site_id": "695ce8eeed818c99926f233c",
      "site_name": "Main Entrance - Updated"
    },
    "hotlist": {
      "hotlist_id": "HL-001"
    },
    "media": {
      "image_url": null
    },
    "audit": {
      "created_at": "2026-02-11T15:55:56.673068",
      "updated_at": "2026-02-11T15:55:56.673068",
      "acknowledged_by": null,
      "acknowledged_at": null
    }
  }
}
```

### Outgoing Acknowledgement Message

```json
{
  "event": "alert_acknowledged",
  "version": "1.0",
  "source": "frontend",
  "timestamp": "2026-02-11T15:55:57.000000Z",
  "data": {
    "alert_id": "ALT-20260211-257736",
    "acknowledged_by": "user_123",
    "acknowledged_at": "2026-02-11T15:55:57.000000Z"
  }
}
```

## Alert Severity Levels

```typescript
type AlertSeverity = 'info' | 'warning' | 'error' | 'critical';
```

- **critical**: Red with pulse animation - shows modal immediately
- **error**: Orange - shows as toast and in drawer
- **warning**: Yellow - shows as toast and in drawer
- **info**: Blue - shows as toast and in drawer

## Alert Types

```typescript
type AlertType = 'hotlist' | 'violation' | 'system' | 'custom';
```

## Alert Status

```typescript
type AlertStatus = 'pending' | 'acknowledged' | 'resolved' | 'ignored';
```

## Usage in Components

### Using useAlert Hook

```typescript
import { useAlert } from '../context/AlertContext';

function MyComponent() {
  const { state, acknowledgeAlert, acknowledgeAll, wsConnected } = useAlert();

  // Access current alerts
  console.log(state.activeAlerts);

  // Check WebSocket connection status
  console.log(wsConnected);

  // Acknowledge specific alert
  const handleAck = (alertId: string) => {
    acknowledgeAlert(alertId);
  };

  // Acknowledge all alerts
  const handleAckAll = () => {
    acknowledgeAll();
  };

  return (
    // Your component JSX
  );
}
```

## Configuration

Edit `src/utils/websocketConfig.ts` to customize:

```typescript
export const WebSocketConfig = {
  maxReconnectAttempts: 5,        // Number of reconnection attempts
  reconnectDelay: 3000,            // Initial delay in milliseconds
  reconnectBackoffMultiplier: 1.5, // Exponential backoff multiplier
  messageTimeout: 30000,           // Message timeout in milliseconds
  maxAlertsToKeep: 100,            // Maximum alerts in memory
  alertRetentionHours: 24,         // Auto-cleanup for alerts older than this
};
```

## Features

- ✅ **Real-time Alert Streaming**: WebSocket-based real-time alert delivery
- ✅ **Auto-reconnection**: Automatic reconnection with exponential backoff
- ✅ **Connection Status**: Visual indicator of WebSocket connection status
- ✅ **Critical Alert Modal**: Automatic modal display for critical alerts
- ✅ **Toast Notifications**: Non-blocking notifications for all alerts
- ✅ **Alert Drawer**: Centralized alert management panel
- ✅ **Sound Alerts**: Optional sound notifications (configurable)
- ✅ **Alert Acknowledgement**: Send acknowledgements back to backend
- ✅ **Auto-closing**: Modals automatically close after 15 seconds (configurable)
- ✅ **Responsive Design**: Works on desktop and mobile devices

## Debugging

### Enable Detailed Logging

The service logs all major events to the console:

```
✓ WebSocket connected
📬 WebSocket message: alert_created
🚨 New alert received: ALT-20260211-257736 DL8CAB1234
⊘ WebSocket disconnected
⟳ Reconnecting... (1/5) - waiting 1.5s
❌ WebSocket error: Error...
```

### Check WebSocket Connection

```typescript
import alertWebSocketService from '../services/alertWebSocketService';

console.log(alertWebSocketService.isConnected()); // true/false
```

### Manual Subscription

```typescript
import alertWebSocketService from '../services/alertWebSocketService';

// Subscribe to alerts
const unsubscribe = alertWebSocketService.onAlert((alert) => {
  console.log('New alert:', alert);
});

// Unsubscribe when done
unsubscribe();
```

## Migration from Testing Mode

The previous testing mode has been completely removed:

- ❌ `generateTestAlert()` - Removed
- ❌ `generateMultipleTestAlerts()` - Removed
- ❌ `clearAllAlerts()` - Removed
- ❌ `AlertTesterButton` component - Disabled
- ✅ All alerts now come from WebSocket API

To test alerts during development, send alert messages to the WebSocket endpoint from your backend.

## Troubleshooting

### WebSocket Won't Connect

1. Check environment variables in `.env`
2. Verify backend server is running
3. Check browser console for connection errors
4. Ensure WebSocket endpoint is accessible

### Alerts Not Appearing

1. Check WebSocket connection status in AlertPanel
2. Verify backend is sending `alert_created` events
3. Check browser console for parsing errors
4. Ensure alert data matches the expected schema

### Connection Keeps Dropping

1. Check server logs for disconnection reasons
2. Increase `maxReconnectAttempts` if needed
3. Verify network stability
4. Check for firewall/proxy issues blocking WebSocket

## Performance Considerations

- Maximum 100 alerts kept in memory (configurable)
- Alerts older than 24 hours auto-removed (configurable)
- Debounced re-renders using React hooks
- Efficient list rendering with key props
- Lazy modal initialization

## Browser Support

- Chrome 43+
- Firefox 49+
- Safari 10.1+
- Edge 14+
- Internet Explorer 10+ (requires polyfill)

## Future Enhancements

- [ ] Alert filtering by severity/type
- [ ] Advanced search functionality
- [ ] Export alerts to CSV
- [ ] Email notifications integration
- [ ] Mobile push notifications
- [ ] Alert replay functionality
- [ ] Custom alert rules engine
