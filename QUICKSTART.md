# WebSocket Alert System - Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies (Already Done)
All required dependencies are already in your `package.json`. No additional packages needed.

### 2. Configure Environment Variables

Update `.env` with your backend API URLs:

```env
# Backend API URL
VITE_API_URL=http://localhost:8000

# WebSocket URL (usually same as API_URL)
VITE_WEBSOCKET_URL=ws://localhost:8000

# Keep existing config
VITE_GOOGLE_MAPS_API_KEY=your-key-here
```

### 3. Run Development Server

```bash
npm run dev
```

The application will start and automatically attempt to connect to the WebSocket endpoint.

### 4. Monitor Connection

Open browser DevTools (F12) and watch the Console for connection logs:

```
✓ WebSocket connected
📬 WebSocket message: alert_created
🚨 New alert received: ALT-... PLATE-NUMBER
```

## 📊 Backend Integration

Your backend needs to:

1. **Start WebSocket Server** at `/api/ws-alerts`
2. **Send alerts** when detected:

```json
{
  "event": "alert_created",
  "version": "1.0",
  "source": "alert_service",
  "timestamp": "2026-02-11T15:55:56.673068Z",
  "data": { /* alert object */ }
}
```

3. **Handle acknowledgements** from frontend:

```json
{
  "event": "alert_acknowledged",
  "version": "1.0",
  "source": "frontend",
  "timestamp": "2026-02-11T15:55:57.000000Z",
  "data": {
    "alert_id": "ALT-...",
    "acknowledged_by": "user_id",
    "acknowledged_at": "2026-02-11T15:55:57.000000Z"
  }
}
```

## 📋 Alert Data Structure

```typescript
{
  alert_id: string;                          // Unique ID
  alert_type: 'hotlist' | 'violation' | ...;  // Alert category
  severity: 'critical' | 'error' | 'warning' | 'info';  // Severity level
  status: 'pending' | 'acknowledged' | ...;  // Current status
  title: string;                             // Display title
  description: string;                       // Alert description
  vehicle: {
    plate_number: string;                    // License plate
    confidence: number;                      // 0-1 match confidence
    type: string;                            // Vehicle type
    make: string;                            // Manufacturer
    model: string;                           // Model name
    color: string | null;                    // Color
  };
  camera: {
    camera_id: string;
    location_id: string;
    location_name: string;
    site_id: string;
    site_name: string;
  };
  hotlist: { hotlist_id: string };          // If hotlist match
  media: { image_url: string | null };      // Optional image
  audit: {
    created_at: string;                     // ISO datetime
    updated_at: string;
    acknowledged_by: string | null;
    acknowledged_at: string | null;
  };
}
```

## 🎨 Alert Severity Levels

| Severity | Color | Behavior | Use Case |
|----------|-------|----------|----------|
| **critical** | Red | Modal + Toast + Sound | Stolen vehicles, high-risk |
| **error** | Orange | Toast + Drawer | Violations, security concerns |
| **warning** | Yellow | Toast + Drawer | Medium-priority matches |
| **info** | Blue | Toast + Drawer | Low-priority, informational |

## 🧪 Test Alert Manually

### Using WebSocket CLI
```bash
# Install wscat
npm install -g wscat

# Connect to WebSocket
wscat -c ws://localhost:8000/api/ws-alerts

# Paste this test alert (in browser console, send via backend, etc):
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
    "description": "This is a test",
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

## 📍 Where to See Alerts

1. **Alert Modal**: Shows for critical alerts automatically
2. **Alert Toast**: Bottom-right corner notification for all alerts
3. **Alert Drawer**: Click bell icon in navbar to see all active alerts
4. **Browser Console**: View WebSocket connection logs

## 🔧 Configuration Options

Edit `src/utils/websocketConfig.ts`:

```typescript
export const WebSocketConfig = {
  maxReconnectAttempts: 5,        // Reconnection tries
  reconnectDelay: 3000,            // Initial delay (ms)
  reconnectBackoffMultiplier: 1.5, // Exponential backoff
  messageTimeout: 30000,           // Message timeout (ms)
  maxAlertsToKeep: 100,            // Max alerts in memory
  alertRetentionHours: 24,         // Auto-cleanup time
};
```

## 🆘 Troubleshooting

### WebSocket Won't Connect

**Check 1**: Is backend running?
```bash
# Test if endpoint is accessible
curl -v http://localhost:8000/api/ws-alerts
```

**Check 2**: Are environment variables correct?
```env
VITE_API_URL=http://localhost:8000
VITE_WEBSOCKET_URL=ws://localhost:8000
```

**Check 3**: Look at browser console for errors
- Open DevTools → Console tab
- Check for connection errors

### Alerts Not Appearing

**Check 1**: Is WebSocket connected?
- Look for "✓ WebSocket connected" in console
- Verify "● Connected" shows in alert drawer

**Check 2**: Is backend sending correct format?
- Event must be: `"event": "alert_created"`
- Check alert data matches schema

**Check 3**: Are you on the right page?
- AlertPanel needs to be in Navbar
- AlertManager needs to be in App.tsx or main layout

### Acknowledgements Not Working

**Check 1**: Is WebSocket still connected?
- Check console for connection status

**Check 2**: Is userId available?
- Check if `localStorage.getItem('userId')` returns a value
- Update in AlertContext.tsx if needed

## 📚 Documentation

- **Full Guide**: [WEBSOCKET_ALERT_GUIDE.md](./WEBSOCKET_ALERT_GUIDE.md)
- **Backend Integration**: [BACKEND_INTEGRATION_GUIDE.md](./BACKEND_INTEGRATION_GUIDE.md)
- **Implementation Details**: [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)

## 💡 Tips & Best Practices

1. **Use appropriate severity levels**
   - Don't mark everything as "critical"
   - Reserve critical for life-threatening alerts

2. **Keep descriptions concise**
   - Users scan alerts quickly
   - Provide actionable information

3. **Include accurate timestamps**
   - Always use ISO 8601 format
   - Include "Z" for UTC timezone

4. **Test with real data**
   - Use actual camera IDs and locations
   - Verify confidence scores are accurate

5. **Monitor performance**
   - Check if alert frequency is causing issues
   - Implement throttling if needed

## 🚀 Next Steps

1. ✅ Install and configure frontend (DONE)
2. 🔄 Implement WebSocket backend
3. 🧪 Send test alerts
4. 📊 Monitor and optimize
5. 🎉 Deploy to production

Good luck! 🎯
