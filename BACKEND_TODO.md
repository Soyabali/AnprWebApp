# Backend Implementation Checklist - WebSocket Alert System

## Overview

This checklist guides backend developers through implementing the WebSocket alert system to work with the ANPR Frontend.

---

## 📋 Checklist

### Phase 1: Setup WebSocket Server ⏳

- [ ] Create WebSocket endpoint at `/api/ws-alerts`
- [ ] Support both `ws://` and `wss://` protocols
- [ ] Implement connection accept/reject logic
- [ ] Add authentication/authorization at connection
- [ ] Set up connection lifecycle management
- [ ] Implement message routing system

### Phase 2: Implement Alert Message Sending ⏳

- [ ] Create alert data model matching schema
- [ ] Implement alert creation logic
- [ ] Add event broadcasting to all connected clients
- [ ] Format alerts as JSON WebSocket messages
- [ ] Include all required fields
- [ ] Use correct severity levels: `critical`, `error`, `warning`, `info`
- [ ] Use correct alert types: `hotlist`, `violation`, `system`, `custom`
- [ ] Use correct statuses: `pending`, `acknowledged`, `resolved`, `ignored`
- [ ] Include timestamps in ISO 8601 format with "Z" suffix
- [ ] Add confidence scores as 0-1 decimal values

### Phase 3: Handle Acknowledgements ⏳

- [ ] Listen for `alert_acknowledged` events
- [ ] Parse incoming acknowledgement messages
- [ ] Validate alert_id exists
- [ ] Update alert status to `acknowledged` in database
- [ ] Record `acknowledged_by` user ID
- [ ] Record `acknowledged_at` timestamp
- [ ] Send confirmation back to frontend (optional)
- [ ] Handle acknowledgement errors gracefully

### Phase 4: Error Handling & Recovery ⏳

- [ ] Handle disconnections gracefully
- [ ] Implement message validation
- [ ] Add logging for all events
- [ ] Handle malformed messages
- [ ] Implement rate limiting (optional)
- [ ] Handle database errors
- [ ] Retry logic for failed broadcasts

### Phase 5: Testing ⏳

- [ ] Test WebSocket connection
- [ ] Send test alert messages
- [ ] Verify frontend receives alerts
- [ ] Test acknowledgement flow
- [ ] Test disconnection/reconnection
- [ ] Test with multiple concurrent connections
- [ ] Load testing with high alert frequency

### Phase 6: Monitoring & Logging ⏳

- [ ] Log all WebSocket connections
- [ ] Log all alert broadcasts
- [ ] Log all acknowledgements
- [ ] Monitor connection count
- [ ] Track message latency
- [ ] Set up alerts for connection errors
- [ ] Create dashboard for monitoring

### Phase 7: Documentation ⏳

- [ ] Document API endpoint
- [ ] Document message format
- [ ] Document error codes
- [ ] Create deployment guide
- [ ] Document configuration options
- [ ] Create troubleshooting guide
- [ ] Add code examples

---

## 📝 Implementation Details

### Alert Message Format (Backend → Frontend)

**Endpoint**: `/api/ws-alerts`  
**Protocol**: WebSocket (ws:// or wss://)  
**Event Type**: `alert_created`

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

### Acknowledgement Message Format (Frontend → Backend)

**Event Type**: `alert_acknowledged`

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

---

## 🔧 Configuration Requirements

### Environment Variables (Backend)
```
WEBSOCKET_HOST=0.0.0.0
WEBSOCKET_PORT=8000
WEBSOCKET_PATH=/api/ws-alerts
DEBUG=true  # Enable detailed logging
MAX_CONNECTIONS=1000
MESSAGE_TIMEOUT=30000
```

### Connection Settings
- **Keep-alive**: 30 seconds (recommended)
- **Timeout**: 60 seconds
- **Max message size**: 1 MB
- **Backpressure handling**: Implement queue

---

## 🧪 Quick Testing Guide

### Test 1: Connection Test
```bash
# Using wscat
npm install -g wscat
wscat -c ws://localhost:8000/api/ws-alerts

# Should connect successfully
# (if no auth error, connection works)
```

### Test 2: Send Test Alert
```bash
# Paste this in your backend or test script
{
  "event": "alert_created",
  "version": "1.0",
  "source": "alert_service",
  "timestamp": "2026-02-11T15:55:56.673068Z",
  "data": {
    "alert_id": "TEST-001",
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
      "hotlist_id": "HL-TEST"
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

### Test 3: Frontend Verification
1. Start frontend: `npm run dev`
2. Open browser DevTools Console
3. Look for: `✓ WebSocket connected`
4. Check for: `📬 WebSocket message: alert_created`
5. Verify: Modal/Toast appears when alert sent

---

## 📊 Enums Reference

### Alert Type (alert_type)
```python
'hotlist'    # Vehicle matched against hotlist
'violation'  # Traffic/parking violation detected
'system'     # System alert (server down, etc)
'custom'     # Custom alert type
```

### Alert Severity (severity)
```python
'critical'   # Life-threatening, immediate action needed
'error'      # Error state, action needed
'warning'    # Warning, monitor situation
'info'       # Informational only
```

### Alert Status (status)
```python
'pending'       # Alert created, not yet acknowledged
'acknowledged'  # User has acknowledged the alert
'resolved'      # Alert has been resolved
'ignored'       # Alert was ignored by user
```

---

## 🔐 Security Checklist

- [ ] Implement authentication at WebSocket connection
- [ ] Validate all incoming messages
- [ ] Implement rate limiting
- [ ] Use HTTPS/WSS in production
- [ ] Validate user permissions for acknowledgement
- [ ] Log all alert operations
- [ ] Implement message signing (optional)
- [ ] Handle security vulnerabilities promptly

---

## 🚀 Code Examples

### Python (FastAPI)
See: `BACKEND_INTEGRATION_GUIDE.md` - Python implementation example

### Node.js (Express.js)
See: `BACKEND_INTEGRATION_GUIDE.md` - Node.js implementation example

### Other Frameworks
Generic WebSocket pattern is framework-agnostic:
1. Accept WebSocket connection
2. Listen for messages
3. Parse JSON
4. Route to handlers
5. Broadcast results
6. Handle disconnections

---

## 📈 Performance Guidelines

### Alert Frequency
- **Low**: < 10 alerts/minute → No optimization needed
- **Medium**: 10-100 alerts/minute → Implement batching
- **High**: 100-1000 alerts/minute → Use message queuing
- **Very High**: > 1000 alerts/minute → Consider pub/sub

### Connection Management
- Keep connection count < 1000 per server
- Implement load balancing for > 1000 connections
- Monitor memory usage per connection
- Implement graceful shutdown

### Message Handling
- Process messages synchronously where possible
- Use async queues for heavy operations
- Implement message batching for broadcasts
- Monitor message processing latency

---

## 🔍 Debugging Tips

### WebSocket Connection Issues
```bash
# Enable debug logging
DEBUG=* node your-server.js

# Monitor WebSocket connections
netstat -an | grep 8000

# Test with curl (if websocket support available)
curl -i -N -H "Connection: Upgrade" -H "Upgrade: websocket" \
  http://localhost:8000/api/ws-alerts
```

### Message Format Issues
1. Verify JSON is valid
2. Check all required fields are present
3. Verify data types (confidence: 0-1, not 0-100)
4. Check timestamp format (ISO 8601 with Z)
5. Validate enum values

### Frontend Not Receiving Messages
1. Check WebSocket connection status
2. Verify message is being sent to correct URL
3. Check browser console for errors
4. Verify message format
5. Check for firewall/proxy issues

---

## 📚 Reference Documents

For frontend developers:
- `QUICKSTART.md` - Quick setup
- `WEBSOCKET_ALERT_GUIDE.md` - Feature documentation
- `README_WEBSOCKET.md` - Complete reference

For backend developers:
- `BACKEND_INTEGRATION_GUIDE.md` - Backend setup guide
- `README_WEBSOCKET.md` - API reference
- This file - Implementation checklist

---

## 🎯 Success Criteria

### Must Have ✅
- [x] WebSocket server running
- [x] Can receive alert_created messages
- [x] Can send alerts to all clients
- [x] Can handle acknowledgements
- [x] Logs all operations

### Should Have
- [ ] Message validation
- [ ] Error handling
- [ ] Rate limiting
- [ ] Monitoring dashboards
- [ ] Documentation

### Nice to Have
- [ ] Message signing
- [ ] Custom alert types
- [ ] Alert filtering
- [ ] Persistent message queue
- [ ] High-availability setup

---

## 📞 Getting Help

### Common Issues

**Q: WebSocket won't start**
A: Check port 8000 is available, verify firewall settings

**Q: Front-end won't connect**
A: Check environment variables, verify backend URL is correct

**Q: Alerts not showing**
A: Verify message format matches schema exactly

**Q: Acknowledgements not reaching backend**
A: Check WebSocket connection is still active

---

## ✅ Final Checklist Before Production

- [ ] All checklist items completed
- [ ] Code reviewed and tested
- [ ] Documentation reviewed
- [ ] Security checklist passed
- [ ] Load testing completed
- [ ] Monitoring configured
- [ ] Error handling implemented
- [ ] Rollback plan ready
- [ ] Frontend integration tested
- [ ] Team trained on system

---

**Status**: Ready for implementation  
**Estimated Effort**: 3-5 days (depending on tech stack)  
**Priority**: High (blocks real-time alerts)  

Start with Phase 1 and work through systematically.

Good luck! 🚀
