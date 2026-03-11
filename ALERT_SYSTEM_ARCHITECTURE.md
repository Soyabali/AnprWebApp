# Alert System Architecture

## Complete System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                        ANPR Frontend UI Layer                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────┐         ┌──────────────────────┐          │
│  │   AlertPanel         │         │   AlertModal         │          │
│  │   (Drawer List)      │         │   (Detail View)      │          │
│  │                      │         │                      │          │
│  │ • View alerts        │         │ • Full details       │          │
│  │ • Delete action      │         │ • Actions buttons    │          │
│  │ • Resolve action     │         │ • Timestamps         │          │
│  │ • Ignore action      │         │ • Confidence scores  │          │
│  │ • Refresh            │         │ • Vehicle info       │          │
│  └──────────────────────┘         └──────────────────────┘          │
│           ▲                                 ▲                        │
│           └─────────────┬────────────────────┘                       │
│                         │                                            │
│                    useAlert()                                        │
│                         │                                            │
│        ┌────────────────┴────────────────┐                          │
│        │                                 │                          │
└────────┼─────────────────────────────────┼──────────────────────────┘
         │                                 │
    ┌────▼──────────────────────────────────▼───┐
    │      AlertContext (State Management)       │
    ├────────────────────────────────────────────┤
    │                                            │
    │  State:                                    │
    │  • activeAlerts: HotlistAlert[]           │
    │  • acknowledgedAlerts: Set<string>        │
    │  • soundEnabled: boolean                  │
    │  • wsConnected: boolean                   │
    │  • loadingAlerts: boolean                 │
    │  • error: string | null                   │
    │                                            │
    │  Methods:                                 │
    │  • addAlert(alert)                        │
    │  • acknowledgeAlert(id)                   │
    │  • fetchAllAlerts()          [REST]       │
    │  • fetchRecentAlerts(limit)  [REST]       │
    │  • deleteAlert(id)           [REST]       │
    │  • updateAlertStatus(...)    [REST]       │
    │                                            │
    └────────┬──────────────────┬───────────────┘
             │                  │
      ┌──────▼──────┐   ┌──────▼──────────────┐
      │  WebSocket  │   │  REST API Service  │
      │  Service    │   │  (alertRestApiService)
      │             │   │                    │
      │ Real-time   │   │ • getAllAlerts()   │
      │ Alerts      │   │ • getRecentAlerts()│
      │            │   │ • updateAlert()    │
      └──────┬──────┘   │ • deleteAlert()    │
             │          │                    │
         ┌───┴──────────┴────────┐          │
         │                       │          │
         │  Error Handling       │          │
         │  Loading State        │          │
         │  Response Parsing     │          │
         │                       │          │
         └───┬──────────────┬────┘          │
             │              │              │
             └──────┬───────┴──────────────┘
                    │
                    │ HTTP/WebSocket
                    │
    ┌───────────────▼──────────────────┐
    │      Backend API Endpoints        │
    ├──────────────────────────────────┤
    │                                  │
    │  WebSocket: /api/ws-alerts       │
    │  ├─ alert_created event          │
    │  ├─ alert_acknowledged event     │
    │  └─ Connection management        │
    │                                  │
    │  REST Endpoints:                 │
    │  ├─ GET /api/alerts/all_alerts   │
    │  ├─ GET /api/alerts/recent       │
    │  ├─ PUT /api/alerts/update_alert │
    │  └─ DELETE /api/alerts/delete    │
    │                                  │
    └──────────────┬────────────────────┘
                   │
    ┌──────────────▼──────────────────┐
    │      Database/Backend Logic      │
    ├──────────────────────────────────┤
    │                                  │
    │  • Alert Detection               │
    │  • Status Management             │
    │  • History Tracking              │
    │  • User Acknowledgement          │
    │  • Audit Logging                 │
    │                                  │
    └──────────────────────────────────┘
```

## Data Flow Diagrams

### Real-Time Alert Flow (WebSocket)
```
Backend ANPR            Backend WebSocket          Frontend Browser
     │                        │                          │
     ├─ Detect Vehicle        │                          │
     │  & Check Hotlist       │                          │
     │                        │                          │
     ├─ Create Alert          │                          │
     │                        ├─ Broadcast              │
     │                        │  alert_created          │
     │                        │  event                  │
     │                        │──────────────────────────►
     │                        │                         │ Receive
     │                        │                         │ WebSocket
     │                        │                         │ Event
     │                        │                         │
     │                        │                         ├─ Parse Message
     │                        │                         ├─ Update State
     │                        │                         ├─ Show Toast
     │                        │                         ├─ Play Sound
     │                        │                         ├─ Show Modal
     │                        │                         │  (if critical)
```

### Fetch Alerts Flow (REST API)
```
Frontend                 HTTP Request         Backend API
   │                           │                    │
   ├─ User clicks Refresh      │                    │
   │                           │                    │
   ├─ Show Loading Bar         │                    │
   │                           │                    │
   ├─ GET /api/alerts/recent   │                    │
   │ limit=20                  ├────────────────────►
   │                           │                 Get alerts
   │                           │                 from DB
   │                           │◄────────────────────┤
   │                           │ JSON Response        │
   │                           │                    │
   ├─ Parse Response           │                    │
   │                           │                    │
   ├─ Update State             │                    │
   │                           │                    │
   ├─ Hide Loading             │                    │
   │                           │                    │
   └─ Render Alerts            │                    │
```

### Update Alert Status Flow (REST API)
```
Frontend          HTTP Request       Backend API       Database
   │                    │                │                │
   ├─ User clicks       │                │                │
   │  "Resolve"         │                │                │
   │                    │                │                │
   ├─ Show Confirm      │                │                │
   │  Dialog            │                │                │
   │                    │                │                │
   ├─ User confirms     │                │                │
   │                    │                │                │
   ├─ Show Loading      │                │                │
   │                    │                │                │
   ├─ PUT /api/alerts/  │                │                │
   │    update_alert    │                │                │
   │    {               ├───────────────►│                │
   │      status:       │           Parse request         │
   │      "resolved",   │                │                │
   │      ...           │                ├───────────────►│
   │    }               │                │ Update alert   │
   │                    │                │ in DB          │
   │                    │                │◄───────────────┤
   │                    │                │ Confirm        │
   │                    │◄───────────────┤                │
   │                    │ Updated alert  │                │
   │                    │ in JSON        │                │
   │                    │                │                │
   ├─ Parse Response    │                │                │
   │                    │                │                │
   ├─ Update Local      │                │                │
   │  State             │                │                │
   │                    │                │                │
   ├─ Hide Loading      │                │                │
   │                    │                │                │
   ├─ Remove from      │                │                │
   │  Active List       │                │                │
   │                    │                │                │
   └─ Show Success      │                │                │
      Message           │                │                │
```

### Delete Alert Flow (REST API)
```
Frontend                 HTTP Request       Backend API
   │                            │                │
   ├─ User clicks Delete        │                │
   │                            │                │
   ├─ Show Confirmation         │                │
   │  Dialog with warnings      │                │
   │                            │                │
   ├─ User confirms             │                │
   │                            │                │
   ├─ Show Loading              │                │
   │                            │                │
   ├─ DELETE /api/alerts/       │                │
   │  delete_alert/{id}         ├───────────────►│
   │                            │ Find alert     │
   │                            │ Delete from DB │
   │                            │◄───────────────┤
   │                            │ Success        │
   │                            │ response       │
   │                            │                │
   ├─ Parse Response            │                │
   │                            │                │
   ├─ Remove from State         │                │
   │                            │                │
   ├─ Hide Loading              │                │
   │                            │                │
   └─ Close Dialog              │                │
      Remove from UI            │                │
```

## Component Interaction Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         App.tsx                              │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              AlertProvider                             │ │
│  │  (Wraps entire app)                                   │ │
│  │                                                        │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │                  Navbar                           │ │ │
│  │  │                                                   │ │ │
│  │  │  ┌───────────┐      ┌──────────┐                │ │ │
│  │  │  │ AlertPanel│────►│AlertModal │                │ │ │
│  │  │  │ (Bell)    │      │(Details) │                │ │ │
│  │  │  └───────────┘      └──────────┘                │ │ │
│  │  │        ▲                   ▲                      │ │ │
│  │  │        │                   │                      │ │ │
│  │  │        └───────useAlert()──┘                      │ │ │
│  │  │                                                   │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                       ▲                                │ │
│  │                       │                                │ │
│  │  ┌────────────────────┴──────────────────────────────┐ │ │
│  │  │            Main Content Area                       │ │ │
│  │  │                                                    │ │ │
│  │  │   Dashboard / Reports / Other Pages               │ │ │
│  │  │   (Can also use useAlert)                         │ │ │
│  │  │                                                    │ │ │
│  │  └────────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  ┌────────────────────────────────────────────────────┐ │ │
│  │  │              AlertManager                          │ │ │
│  │  │   (Shows critical alerts automatically)            │ │ │
│  │  │                                                    │ │ │
│  │  │  ├─ AlertNotification (toast)                     │ │ │
│  │  │  └─ AlertModal (critical modal)                   │ │ │
│  │  │                                                    │ │ │
│  │  └────────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## State Update Flow

```
User Action
    │
    ├─ Click Button in AlertPanel
    │
    ├─ Call useAlert() method
    │  • deleteAlert(id)
    │  • updateAlertStatus(id, status)
    │  • fetchRecentAlerts()
    │
    ├─ AlertContext process
    │  ├─ Set loading: true
    │  ├─ Clear error
    │  ├─ Call alertRestApiService
    │
    ├─ API Service layer
    │  ├─ Make HTTP request
    │  ├─ Handle errors
    │  ├─ Parse response
    │
    ├─ Backend processes
    │  ├─ Validate request
    │  ├─ Update database
    │  ├─ Return response
    │
    ├─ Results come back
    │  ├─ Dispatch reducer action
    │  ├─ Update state
    │  ├─ Set loading: false
    │
    └─ UI re-renders
       ├─ Components receive updated state
       ├─ Remove alert from list
       ├─ Show success message
       └─ Update display
```

## Error Handling Flow

```
API Request
    │
    ├─ Network Error?  ──────────────┐
    │  (No server response)          │
    │                                │
    ├─ Server Error (4xx/5xx)?  ────┤
    │  (Response with error)         │
    │                                │
    ├─ Parse Error?  ────────────────┤
    │  (Invalid JSON)                │
    │                                ▼
    ├─ Timeout? ─────────────────────┤
    │  (>15 seconds)                 │
    │                                │
    └─ Success?  ─────────────────────┤
       Update state                  │
       Show success                  │
                                     ▼
                           ┌─────────────────┐
                           │ Error Handler   │
                           ├─────────────────┤
                           │ • Log error     │
                           │ • Return message│
                           │ • Store in state│
                           │ • Display to UI │
                           └─────────────────┘
                                     │
                                     ▼
                           Display Error Message
                           to End User
```

## Architecture Benefits

✅ **Separation of Concerns**
- UI layer (Components)
- State management (Context)
- API layer (Services)
- Backend (REST/WebSocket)

✅ **Error Resilience**
- Graceful error handling
- User feedback on failures
- Automatic retry for WebSocket
- Timeout protection

✅ **Performance**
- Efficient state updates
- Optimistic UI updates
- Loading indicators
- Caching where applicable

✅ **Scalability**
- Easy to add new endpoints
- Modular service design
- Reusable context hooks
- Clear dependencies

✅ **Real-time & On-demand**
- WebSocket for real-time alerts
- REST for manual operations
- Hybrid approach for reliability

---

This architecture provides a robust, scalable solution for alert management in the ANPR system.
