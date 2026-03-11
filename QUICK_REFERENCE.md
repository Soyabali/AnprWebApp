# Alert System - Quick Reference Guide

## For Frontend Developers

### Using Alerts in Components

```typescript
import { useAlert } from '@components/context/AlertContext';

function MyComponent() {
  const {
    state,
    addAlert,
    acknowledgeAlert,
    fetchAllAlerts,
    deleteAlert,
    updateAlertStatus,
    wsConnected,
    loadingAlerts,
    error
  } = useAlert();

  // Real-time alerts from WebSocket
  useEffect(() => {
    state.activeAlerts.forEach(alert => {
      console.log(`Alert: ${alert.alert_id} - ${alert.severity}`);
    });
  }, [state.activeAlerts]);

  // Fetch all alerts
  const handleFetchAll = async () => {
    try {
      await fetchAllAlerts();
    } catch (err) {
      console.error('Failed to fetch alerts:', err);
    }
  };

  // Delete an alert
  const handleDelete = async (alertId: string) => {
    try {
      await deleteAlert(alertId);
    } catch (err) {
      console.error('Failed to delete:', err);
    }
  };

  // Update alert status
  const handleResolve = async (alertId: string) => {
    try {
      await updateAlertStatus(alertId, 'resolved', 'Manual review completed');
    } catch (err) {
      console.error('Failed to resolve:', err);
    }
  };

  return (
    <div>
      {error && <Alert severity="error">{error}</Alert>}
      {loadingAlerts && <LinearProgress />}
      {state.activeAlerts.map(alert => (
        <div key={alert.alert_id}>
          <h3>{alert.alert_type}</h3>
          <p>Vehicle: {alert.vehicle.plate_number}</p>
          <p>Severity: {alert.severity}</p>
          <p>Status: {alert.status}</p>
        </div>
      ))}
    </div>
  );
}
```

### Types Reference

```typescript
// From alerttypes.ts

type AlertType = 'hotlist' | 'violation' | 'system' | 'custom';
type AlertSeverity = 'info' | 'warning' | 'error' | 'critical';
type AlertStatus = 'pending' | 'acknowledged' | 'resolved' | 'ignored';

interface HotlistAlert {
  alert_id: string;
  alert_type: AlertType;
  severity: AlertSeverity;
  status: AlertStatus;
  message: string;
  timestamp: string;
  vehicle: {
    plate_number: string;
    confidence: number; // 0-1
    type: string;
    color: string;
    make: string;
    model: string;
    captured_image_url: string;
  };
  camera: {
    camera_id: string;
    location_id: string;
    location_name: string;
    site_id: string;
    site_name: string;
  };
  hotlist: {
    hotlist_id: string;
    match_type: string;
    reason: string;
  };
  media: {
    captured_image_url: string;
    video_url?: string;
  };
  audit: {
    created_at: string;
    updated_at: string;
    acknowledged_by?: string;
    acknowledged_at?: string;
    notes?: string;
  };
}

interface AlertState {
  activeAlerts: HotlistAlert[];
  acknowledgedAlerts: Set<string>;
  soundEnabled: boolean;
  wsConnected: boolean;
  loadingAlerts?: boolean;
  error?: string | null;
}
```

## For Backend Developers

### REST API Endpoints Summary

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| GET | `/api/alerts/all_alerts` | Fetch all alerts with filtering | Required |
| GET | `/api/alerts/recent?limit=20` | Fetch recent alerts | Required |
| PUT | `/api/alerts/update_alert/{id}` | Update alert status | Required |
| DELETE | `/api/alerts/delete_alert/{id}` | Delete an alert | Required |

### Update Alert Request Format

```json
{
  "status": "resolved",
  "acknowledged_by": "user_id_or_username",
  "acknowledged_at": "2024-01-15T10:30:00Z",
  "notes": "Manual investigation completed"
}
```

Status values: `"pending"`, `"acknowledged"`, `"resolved"`, `"ignored"`

### Update Alert Response Format

```json
{
  "alert_id": "alert_12345",
  "alert_type": "hotlist",
  "severity": "critical",
  "status": "resolved",
  "message": "Hotlist match detected",
  "timestamp": "2024-01-15T10:25:00Z",
  "vehicle": {
    "plate_number": "ABC123",
    "confidence": 0.95,
    "type": "sedan",
    "color": "black",
    "make": "Toyota",
    "model": "Camry",
    "captured_image_url": "https://..."
  },
  "camera": {
    "camera_id": "cam_001",
    "location_id": "loc_001",
    "location_name": "Main Gate",
    "site_id": "site_001",
    "site_name": "Head Office"
  },
  "hotlist": {
    "hotlist_id": "hl_001",
    "match_type": "wanted_vehicle",
    "reason": "Stolen vehicle"
  },
  "media": {
    "captured_image_url": "https://...",
    "video_url": "https://..."
  },
  "audit": {
    "created_at": "2024-01-15T10:25:00Z",
    "updated_at": "2024-01-15T10:30:00Z",
    "acknowledged_by": "officer_123",
    "acknowledged_at": "2024-01-15T10:30:00Z",
    "notes": "Manual investigation completed"
  }
}
```

### Delete Response Format

```json
{
  "success": true,
  "message": "Alert deleted successfully",
  "deleted_alert_id": "alert_12345"
}
```

### Error Response Format

```json
{
  "success": false,
  "error": "Alert not found",
  "error_code": "ALERT_NOT_FOUND",
  "status_code": 404
}
```

### WebSocket Message Format

```json
{
  "event": "alert_created",
  "data": {
    "alert_id": "alert_12345",
    "alert_type": "hotlist",
    "severity": "critical",
    "status": "pending",
    "message": "Hotlist match detected",
    "timestamp": "2024-01-15T10:25:00Z",
    "vehicle": { ... },
    "camera": { ... },
    "hotlist": { ... },
    "media": { ... },
    "audit": { ... }
  }
}
```

## Configuration

### Environment Variables (.env)

```env
# API Base URL
VITE_API_URL=http://localhost:8000

# WebSocket URL
VITE_WEBSOCKET_URL=ws://localhost:8000
```

### WebSocket Configuration (src/utils/websocketConfig.ts)

```typescript
export const WebSocketConfig = {
  reconnectAttempts: 5,
  reconnectDelay: 3000,
  maxAlertsToKeep: 100,
  alertRetentionHours: 24
};
```

### Adjust timeouts in alertRestApiService.ts

```typescript
const API_TIMEOUT = 15000; // 15 seconds
```

## Common Tasks

### Task: Acknowledge an Alert

```typescript
const { updateAlertStatus } = useAlert();

await updateAlertStatus(
  'alert_12345',
  'acknowledged',
  'Assigned to patrol unit'
);
```

### Task: Resolve an Alert with Notes

```typescript
const { updateAlertStatus } = useAlert();

await updateAlertStatus(
  'alert_12345',
  'resolved',
  'False positive - known frequent plate'
);
```

### Task: Fetch and Display Recent Alerts

```typescript
const { fetchRecentAlerts, state, loadingAlerts } = useAlert();

useEffect(() => {
  fetchRecentAlerts(20);
}, []);

return (
  <>
    {loadingAlerts && <Skeleton />}
    {state.activeAlerts.map(alert => (
      <AlertCard key={alert.alert_id} alert={alert} />
    ))}
  </>
);
```

### Task: Delete an Alert

```typescript
const { deleteAlert } = useAlert();

const handleDelete = async (alertId: string) => {
  if (window.confirm('Are you sure? This cannot be undone.')) {
    await deleteAlert(alertId);
  }
};
```

### Task: Listen for Critical Alerts Only

```typescript
const { state } = useAlert();

const criticalAlerts = state.activeAlerts.filter(
  alert => alert.severity === 'critical'
);
```

### Task: Handle WebSocket Connection Status

```typescript
const { wsConnected, state } = useAlert();

return (
  <div>
    <Chip
      label={wsConnected ? 'Connected' : 'Disconnected'}
      color={wsConnected ? 'success' : 'error'}
    />
  </div>
);
```

## Debugging Tips

### Enable Detailed Logging

Add to browser console:

```javascript
// Monitor all alert state changes
const alertService = window.__alertWebSocketService;
alertService.setDebugMode(true);

// Check active alerts
window.__alertState?.activeAlerts;

// Check WebSocket connection
window.__wsConnected;
```

### Common Issues

**Issue**: Alerts not appearing
- Check WebSocket connection: `wsConnected` should be true
- Check browser console for connection errors
- Verify VITE_WEBSOCKET_URL is correct
- Check CORS settings on backend

**Issue**: Delete/Update fails silently
- Check network tab in DevTools
- Verify backend REST endpoints are implemented
- Check error state: `error` in useAlert()
- Verify request format matches specification

**Issue**: Memory leak (too many alerts)
- Automatic cleanup occurs every 24 hours
- Adjust `maxAlertsToKeep` in websocketConfig.ts
- Adjust `alertRetentionHours` for more aggressive cleanup

**Issue**: Audio notification not playing
- Check browser audio permissions
- Verify soundEnabled is true in state
- Check that audio file exists in public folder

## Performance Optimization

### Memoize Alert Components

```typescript
const AlertCard = React.memo(({ alert }) => {
  return <div>{alert.alert_id}</div>;
});
```

### Use Pagination

```typescript
// Show only recent alerts instead of all
const { fetchRecentAlerts } = useAlert();
await fetchRecentAlerts(20); // Paginate: 20 per page
```

### Debounce Search

```typescript
import { useDeferredValue } from 'react';

const [searchTerm, setSearchTerm] = useState('');
const deferredSearch = useDeferredValue(searchTerm);

const filtered = state.activeAlerts.filter(alert =>
  alert.vehicle.plate_number.includes(deferredSearch)
);
```

## Testing Checklist

- [ ] WebSocket connects on app load
- [ ] Real-time alerts appear when WebSocket receives them
- [ ] Delete button removes alert from UI
- [ ] Resolve button updates status and removes from UI
- [ ] Ignore button updates status and removes from UI
- [ ] Refresh button fetches recent alerts
- [ ] Error messages display on API failures
- [ ] Loading indicators show during API calls
- [ ] Connection status shows in UI
- [ ] Critical alerts trigger notification
- [ ] Audio notification plays for critical severity

## Code Review Checklist

- [ ] All API calls use try-catch blocks
- [ ] Error states are properly displayed
- [ ] Loading states prevent duplicate requests
- [ ] No hardcoded IPs/URLs (use environment variables)
- [ ] All actions have confirmation dialogs where needed
- [ ] Types are imported and used correctly
- [ ] Component re-renders are optimized
- [ ] Memory leaks are prevented (cleanup in useEffect)
- [ ] Accessibility standards are met
- [ ] Documentation is kept up to date

---

For more detailed information, see:
- [REST_API_INTEGRATION.md](REST_API_INTEGRATION.md) - Complete API documentation
- [ALERT_SYSTEM_ARCHITECTURE.md](ALERT_SYSTEM_ARCHITECTURE.md) - System architecture diagrams
- [WEBSOCKET_ALERT_GUIDE.md](WEBSOCKET_ALERT_GUIDE.md) - WebSocket implementation details
- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - Implementation checklist
