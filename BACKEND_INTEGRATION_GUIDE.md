# WebSocket Alert API Integration Guide

## For Backend Developers

This guide explains how to integrate the ANPR frontend alert system with your backend.

## WebSocket Endpoint

```
ws://your-domain:port/api/ws-alerts
wss://your-domain:port/api/ws-alerts  (for HTTPS)
```

## Event Types

### 1. Alert Created Event

**Trigger**: When a new alert is detected (hotlist match, violation, etc.)

**Format**:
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
      "color": "Black"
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
      "image_url": "https://example.com/image.jpg"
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

### 2. Alert Acknowledged Event

**Trigger**: When the frontend user acknowledges an alert

**Format**:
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

**Backend Action**: Update alert status to "acknowledged" and record who acknowledged it and when

## Enums Reference

```python
class AlertType(str, Enum):
    HOTLIST = "hotlist"
    VIOLATION = "violation"
    SYSTEM = "system"
    CUSTOM = "custom"

class AlertSeverity(str, Enum):
    INFO = "info"
    WARNING = "warning"
    ERROR = "error"
    CRITICAL = "critical"

class AlertStatus(str, Enum):
    PENDING = "pending"
    ACKNOWLEDGED = "acknowledged"
    RESOLVED = "resolved"
    IGNORED = "ignored"
```

## Severity Mapping Guidelines

- **critical**: Life-threatening situations, stolen vehicles, high-priority hotlist matches
- **error**: Violations detected, security concerns
- **warning**: Medium priority hotlist matches, unusual activities
- **info**: System messages, low-priority matches, informational alerts

## Data Field Requirements

### Vehicle Object
- `plate_number` (string, required): License plate number
- `confidence` (float, required): Match confidence (0.0 - 1.0)
- `type` (string, required): Vehicle type (Auto, Bus, Truck, etc.)
- `make` (string, required): Vehicle manufacturer
- `model` (string, required): Vehicle model
- `color` (string | null): Vehicle color

### Camera Object
- `camera_id` (string, required): Unique camera identifier
- `location_id` (string, required): Location/zone ID
- `location_name` (string, required): Human-readable location name
- `site_id` (string, required): Site/property ID
- `site_name` (string, required): Human-readable site name

### Hotlist Object (for hotlist alerts)
- `hotlist_id` (string, required): Reference hotlist ID

### Media Object
- `image_url` (string | null): URL to captured image (optional)

### Audit Object
- `created_at` (ISO datetime, required): Alert creation time
- `updated_at` (ISO datetime, required): Last update time
- `acknowledged_by` (string | null): User ID who acknowledged (null if pending)
- `acknowledged_at` (ISO datetime | null): Acknowledgement timestamp

## Implementation Example (Python with FastAPI)

```python
from fastapi import FastAPI, WebSocket
from typing import Dict, Set
from datetime import datetime
from enum import Enum
import json

class AlertType(str, Enum):
    HOTLIST = "hotlist"
    VIOLATION = "violation"
    SYSTEM = "system"
    CUSTOM = "custom"

class AlertSeverity(str, Enum):
    INFO = "info"
    WARNING = "warning"
    ERROR = "error"
    CRITICAL = "critical"

class AlertStatus(str, Enum):
    PENDING = "pending"
    ACKNOWLEDGED = "acknowledged"
    RESOLVED = "resolved"
    IGNORED = "ignored"

app = FastAPI()

# Store connected clients
connected_clients: Set[WebSocket] = set()

@app.websocket("/api/ws-alerts")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    connected_clients.add(websocket)
    
    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)
            
            # Handle incoming events from frontend
            if message.get("event") == "alert_acknowledged":
                alert_data = message.get("data", {})
                # Update your database
                await update_alert_status(
                    alert_data["alert_id"],
                    AlertStatus.ACKNOWLEDGED,
                    alert_data["acknowledged_by"],
                    alert_data["acknowledged_at"]
                )
    except Exception as e:
        print(f"WebSocket error: {e}")
    finally:
        connected_clients.discard(websocket)

async def broadcast_alert(alert_data: dict):
    """Send alert to all connected clients"""
    message = {
        "event": "alert_created",
        "version": "1.0",
        "source": "alert_service",
        "timestamp": datetime.utcnow().isoformat() + "Z",
        "data": alert_data
    }
    
    # Send to all connected clients
    for client in connected_clients:
        try:
            await client.send_text(json.dumps(message))
        except Exception as e:
            print(f"Failed to send alert: {e}")
```

## Implementation Example (Node.js with Express.js)

```javascript
const express = require('express');
const WebSocket = require('ws');
const http = require('http');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const connectedClients = new Set();

wss.on('connection', (ws) => {
  connectedClients.add(ws);

  ws.on('message', (data) => {
    const message = JSON.parse(data);
    
    // Handle alert acknowledgement
    if (message.event === 'alert_acknowledged') {
      const alertData = message.data;
      // Update your database
      updateAlertStatus(
        alertData.alert_id,
        'acknowledged',
        alertData.acknowledged_by,
        alertData.acknowledged_at
      );
    }
  });

  ws.on('close', () => {
    connectedClients.delete(ws);
  });
});

function broadcastAlert(alertData) {
  const message = {
    event: 'alert_created',
    version: '1.0',
    source: 'alert_service',
    timestamp: new Date().toISOString(),
    data: alertData
  };

  connectedClients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

server.listen(8000, () => {
  console.log('WebSocket server running on port 8000');
});
```

## Alert Creation Flow

1. **Detection**: ANPR system detects a vehicle
2. **Matching**: Check against hotlist/violation database
3. **Alert Generation**: If match found:
   - Create alert record with status = "pending"
   - Broadcast alert via WebSocket to all connected clients
4. **Frontend Display**: 
   - Receive alert via WebSocket
   - Update UI immediately
   - Show toast notification
   - Show modal if critical
5. **Acknowledgement**:
   - User clicks "Acknowledge"
   - Frontend sends acknowledgement message
   - Backend updates alert status to "acknowledged"
   - Alert removed from active list

## Best Practices

1. **Always include complete data**: Don't omit optional fields; send null instead
2. **Use ISO 8601 timestamps**: Always use UTC and include "Z" suffix
3. **Unique alert IDs**: Ensure each alert has a unique ID for tracking
4. **Broadcast regularly**: Send alerts immediately when detected
5. **Handle disconnections**: Implement reconnection logic on frontend (already done)
6. **Log all events**: Track alert creation and acknowledgement for audit trail
7. **Validate data**: Check data types and required fields before sending
8. **Monitor WebSocket health**: Periodically verify connection is active

## Testing

### Test WebSocket Connection

```bash
# Using websocat
websocat ws://localhost:8000/api/ws-alerts

# Using wscat
npm install -g wscat
wscat -c ws://localhost:8000/api/ws-alerts
```

### Send Test Alert

```json
{
  "event": "alert_created",
  "version": "1.0",
  "source": "alert_service",
  "timestamp": "2026-02-11T15:55:56.673068Z",
  "data": {
    "alert_id": "ALT-TEST-001",
    "alert_type": "hotlist",
    "severity": "critical",
    "status": "pending",
    "title": "Test Alert",
    "description": "This is a test alert",
    "vehicle": {
      "plate_number": "TEST-001",
      "confidence": 0.95,
      "type": "Auto",
      "make": "Toyota",
      "model": "Camry",
      "color": "Black"
    },
    "camera": {
      "camera_id": "cam_001",
      "location_id": "loc_001",
      "location_name": "Test Location",
      "site_id": "site_001",
      "site_name": "Test Site"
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

## Troubleshooting

### Alerts Not Reaching Frontend

1. Check WebSocket connection is established
2. Verify alert JSON structure matches schema
3. Check browser console for parsing errors
4. Verify `event: "alert_created"` in message

### Frontend Not Sending Acknowledgements

1. Check WebSocket connection status
2. Verify acknowledgement message reaches backend
3. Check backend WebSocket handler

### Performance Issues

1. Reduce alert frequency if needed
2. Implement alert throttling/batching
3. Monitor WebSocket message queue size
4. Consider pagination for alert history

## Support

For issues or questions about the WebSocket alert system, please refer to:
- Frontend docs: `WEBSOCKET_ALERT_GUIDE.md`
- Type definitions: `src/components/context/types/alerttypes.ts`
- Service code: `src/services/alertWebSocketService.ts`
