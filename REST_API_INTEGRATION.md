# REST API Alert Management Integration

## Overview

The ANPR Frontend now includes REST API integration for alert management alongside WebSocket real-time alerts. This enables fetching, updating, and managing alerts through HTTP endpoints.

## API Endpoints

### 1. Get All Alerts
**Endpoint**: `GET /api/alerts/all_alerts`

**Description**: Fetch all alerts from the system

**Request**:
```http
GET /api/alerts/all_alerts HTTP/1.1
Host: localhost:8000
Content-Type: application/json
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "alert_id": "ALT-20260211-257736",
      "alert_type": "hotlist",
      "severity": "warning",
      "status": "pending",
      "title": "Hotlist Vehicle Detected: DL8CAB1234",
      "description": "VIP Vehicle",
      "vehicle": { /* ... */ },
      "camera": { /* ... */ },
      "hotlist": { /* ... */ },
      "media": { /* ... */ },
      "audit": { /* ... */ }
    }
  ],
  "message": "All alerts retrieved"
}
```

### 2. Get Recent Alerts
**Endpoint**: `GET /api/alerts/recent?limit=20`

**Description**: Fetch recent alerts (with optional limit)

**Query Parameters**:
- `limit` (integer, optional): Number of recent alerts to return (default: 20)

**Request**:
```http
GET /api/alerts/recent?limit=20 HTTP/1.1
Host: localhost:8000
Content-Type: application/json
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "alert_id": "ALT-20260211-257736",
      "alert_type": "hotlist",
      "severity": "warning",
      "status": "pending",
      "title": "Hotlist Vehicle Detected: DL8CAB1234",
      "description": "VIP Vehicle",
      "vehicle": { /* ... */ },
      "camera": { /* ... */ },
      "hotlist": { /* ... */ },
      "media": { /* ... */ },
      "audit": { /* ... */ }
    }
  ],
  "message": "Recent alerts retrieved"
}
```

### 3. Update Alert
**Endpoint**: `PUT /api/alerts/update_alert/{alert_id}`

**Description**: Update alert status and metadata

**Path Parameters**:
- `alert_id` (string): Unique alert identifier

**Request Body**:
```json
{
  "status": "acknowledged",
  "acknowledged_by": "admin@example.com",
  "acknowledged_at": "2026-02-03T10:15:00Z",
  "notes": "Alert reviewed and acknowledged."
}
```

**Status Options**:
- `pending`: Initial state
- `acknowledged`: Alert has been reviewed
- `resolved`: Alert has been resolved
- `ignored`: Alert has been ignored/dismissed

**Request Example**:
```http
PUT /api/alerts/update_alert/ALT-20260211-257736 HTTP/1.1
Host: localhost:8000
Content-Type: application/json

{
  "status": "acknowledged",
  "acknowledged_by": "admin@example.com",
  "acknowledged_at": "2026-02-11T10:15:00Z",
  "notes": "Verified and acknowledged"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "alert_id": "ALT-20260211-257736",
    "alert_type": "hotlist",
    "severity": "warning",
    "status": "acknowledged",
    "title": "Hotlist Vehicle Detected: DL8CAB1234",
    "description": "VIP Vehicle",
    "vehicle": { /* ... */ },
    "camera": { /* ... */ },
    "hotlist": { /* ... */ },
    "media": { /* ... */ },
    "audit": {
      "created_at": "2026-02-11T15:55:56.673068",
      "updated_at": "2026-02-11T10:15:00Z",
      "acknowledged_by": "admin@example.com",
      "acknowledged_at": "2026-02-11T10:15:00Z"
    }
  },
  "message": "Alert updated successfully"
}
```

### 4. Delete Alert
**Endpoint**: `DELETE /api/alerts/delete_alert/{alert_id}`

**Description**: Delete an alert from the system

**Path Parameters**:
- `alert_id` (string): Unique alert identifier

**Request**:
```http
DELETE /api/alerts/delete_alert/ALT-20260211-257736 HTTP/1.1
Host: localhost:8000
Content-Type: application/json
```

**Response**:
```json
{
  "success": true,
  "message": "Alert deleted successfully"
}
```

## Frontend Usage

### Using in Components

#### Fetch All Alerts
```typescript
import { useAlert } from '../context/AlertContext';

function MyComponent() {
  const { fetchAllAlerts, loadingAlerts, error } = useAlert();

  const handleFetchAll = async () => {
    try {
      await fetchAllAlerts();
      console.log('All alerts fetched');
    } catch (error) {
      console.error('Failed to fetch alerts:', error);
    }
  };

  return (
    <button onClick={handleFetchAll} disabled={loadingAlerts}>
      {loadingAlerts ? 'Loading...' : 'Fetch All Alerts'}
    </button>
  );
}
```

#### Fetch Recent Alerts
```typescript
const handleFetchRecent = async () => {
  try {
    await fetchRecentAlerts(20);
    console.log('Recent alerts fetched');
  } catch (error) {
    console.error('Failed to fetch recent alerts:', error);
  }
};
```

#### Update Alert Status
```typescript
const handleAcknowledge = async (alertId: string) => {
  try {
    await updateAlertStatus(alertId, 'acknowledged', 'Alert reviewed');
    console.log('Alert acknowledged');
  } catch (error) {
    console.error('Failed to acknowledge alert:', error);
  }
};

const handleResolve = async (alertId: string) => {
  try {
    await updateAlertStatus(alertId, 'resolved', 'Issue resolved');
    console.log('Alert resolved');
  } catch (error) {
    console.error('Failed to resolve alert:', error);
  }
};

const handleIgnore = async (alertId: string) => {
  try {
    await updateAlertStatus(alertId, 'ignored', 'False positive');
    console.log('Alert ignored');
  } catch (error) {
    console.error('Failed to ignore alert:', error);
  }
};
```

#### Delete Alert
```typescript
const handleDelete = async (alertId: string) => {
  try {
    await deleteAlert(alertId);
    console.log('Alert deleted');
  } catch (error) {
    console.error('Failed to delete alert:', error);
  }
};
```

### useAlert Hook Full API

```typescript
const {
  // State
  state,              // Current alert state
  wsConnected,        // WebSocket connection status
  loadingAlerts,      // Loading indicator for REST API calls
  error,              // Error message from last API call

  // WebSocket methods
  addAlert,           // Add alert to local state
  acknowledgeAlert,   // Acknowledge alert via WebSocket
  acknowledgeAll,     // Acknowledge all alerts

  // REST API methods
  fetchAllAlerts,     // Fetch all alerts from API
  fetchRecentAlerts,  // Fetch recent alerts from API
  deleteAlert,        // Delete alert from API
  updateAlertStatus,  // Update alert status (acknowledged/resolved/ignored)
} = useAlert();
```

## Backend Implementation

### Required Response Format

All endpoints should return this format:

```python
class ApiResponse(BaseModel):
    success: bool
    data: Optional[Union[HotlistAlert, List[HotlistAlert]]] = None
    message: Optional[str] = None
    error: Optional[str] = None
```

### Sample Python Implementation

```python
from fastapi import FastAPI, HTTPException
from typing import List, Optional
from datetime import datetime

app = FastAPI()

@app.get("/api/alerts/all_alerts")
async def get_all_alerts():
    """Get all alerts"""
    try:
        alerts = await your_db.get_all_alerts()
        return {
            "success": True,
            "data": alerts,
            "message": "All alerts retrieved"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/alerts/recent")
async def get_recent_alerts(limit: int = 20):
    """Get recent alerts"""
    try:
        alerts = await your_db.get_recent_alerts(limit)
        return {
            "success": True,
            "data": alerts,
            "message": f"Recent {limit} alerts retrieved"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.put("/api/alerts/update_alert/{alert_id}")
async def update_alert(alert_id: str, update_data: dict):
    """Update alert status"""
    try:
        updated_alert = await your_db.update_alert(
            alert_id,
            status=update_data.get("status"),
            acknowledged_by=update_data.get("acknowledged_by"),
            acknowledged_at=update_data.get("acknowledged_at"),
            notes=update_data.get("notes")
        )
        return {
            "success": True,
            "data": updated_alert,
            "message": "Alert updated successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/api/alerts/delete_alert/{alert_id}")
async def delete_alert(alert_id: str):
    """Delete an alert"""
    try:
        await your_db.delete_alert(alert_id)
        return {
            "success": True,
            "message": "Alert deleted successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
```

### Sample Node.js Implementation

```javascript
const express = require('express');
const router = express.Router();

// Get all alerts
router.get('/alerts/all_alerts', async (req, res) => {
  try {
    const alerts = await database.getAllAlerts();
    res.json({
      success: true,
      data: alerts,
      message: 'All alerts retrieved'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get recent alerts
router.get('/alerts/recent', async (req, res) => {
  try {
    const limit = req.query.limit || 20;
    const alerts = await database.getRecentAlerts(limit);
    res.json({
      success: true,
      data: alerts,
      message: `Recent ${limit} alerts retrieved`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update alert
router.put('/alerts/update_alert/:alertId', async (req, res) => {
  try {
    const { alertId } = req.params;
    const { status, acknowledged_by, acknowledged_at, notes } = req.body;
    
    const updatedAlert = await database.updateAlert(alertId, {
      status,
      acknowledged_by,
      acknowledged_at,
      notes
    });
    
    res.json({
      success: true,
      data: updatedAlert,
      message: 'Alert updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Delete alert
router.delete('/alerts/delete_alert/:alertId', async (req, res) => {
  try {
    const { alertId } = req.params;
    await database.deleteAlert(alertId);
    res.json({
      success: true,
      message: 'Alert deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
```

## Error Handling

All API calls handle errors gracefully:

- **Network errors**: Display "No response from server" message
- **Server errors (4xx/5xx)**: Display error message from response
- **Timeout**: 15-second timeout per request

Error messages are stored in the `error` state and can be displayed to users.

## Best Practices

1. **Always show loading state** during API calls
2. **Handle errors gracefully** and display user-friendly messages
3. **Use recent alerts on page load** for better performance
4. **Batch operations** when updating multiple alerts
5. **Provide confirmation** before deleting alerts
6. **Sync WebSocket and REST** - both should update the UI
7. **Cache alert data locally** to reduce API calls
8. **Implement pagination** for large alert lists

## Frontend Service API

### AlertRestApiService

Located in `src/services/alertRestApiService.ts`

```typescript
// Get all alerts
await alertRestApiService.getAllAlerts(): Promise<HotlistAlert[]>

// Get recent alerts
await alertRestApiService.getRecentAlerts(limit?: number): Promise<HotlistAlert[]>

// Update alert
await alertRestApiService.updateAlert(
  alertId: string,
  payload: UpdateAlertPayload
): Promise<HotlistAlert>

// Delete alert
await alertRestApiService.deleteAlert(alertId: string): Promise<boolean>

// Acknowledge alert
await alertRestApiService.acknowledgeAlert(
  alertId: string,
  acknowledgedBy: string,
  notes?: string
): Promise<HotlistAlert>

// Resolve alert
await alertRestApiService.resolveAlert(
  alertId: string,
  resolvedBy: string,
  notes?: string
): Promise<HotlistAlert>

// Ignore alert
await alertRestApiService.ignoreAlert(
  alertId: string,
  ignoredBy: string,
  notes?: string
): Promise<HotlistAlert>
```

## Debugging

Enable logging to see API calls:

```typescript
// Monitor service
console.log(alertRestApiService.getBaseUrl());

// Check connection
console.log('API URL:', import.meta.env.VITE_API_URL);
```

Check browser console for:
- 📡 Fetching alerts...
- ✓ Fetched X alerts
- 📝 Updating alert...
- 🗑️ Deleting alert...
- ❌ API Error messages

## Troubleshooting

### Alerts not loading
1. Check API endpoint in `.env`
2. Verify backend is running
3. Check CORS settings
4. Review browser console for errors

### Delete not working
1. Verify alert ID is correct
2. Check backend delete implementation
3. Ensure proper error handling

### Update status not persisting
1. Verify update endpoint returns updated alert
2. Check audit fields are proper ISO format
3. Ensure database transaction is successful

## Performance Tips

- Use `fetchRecentAlerts(limit)` instead of `fetchAllAlerts()` for better performance
- Call `fetchAllAlerts()` only when specifically needed
- Implement pagination for large datasets
- Cache alert data to reduce API calls
- Use WebSocket for real-time updates, REST for historical data
