# Alert System - Troubleshooting & Testing Guide

## Testing Roadmap

### Phase 1: Standalone Component Testing

#### Test AlertPanel Component
```typescript
// src/components/alerts/__tests__/AlertPanel.test.tsx

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AlertPanel from '../AlertPanel';
import { AlertProvider } from '@components/context/AlertContext';

describe('AlertPanel', () => {
  it('should display alert list', () => {
    render(
      <AlertProvider>
        <AlertPanel />
      </AlertProvider>
    );
    expect(screen.getByRole('button', { name: /refresh/i })).toBeInTheDocument();
  });

  it('should show loading indicator when fetching', () => {
    // Test with loadingAlerts = true
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('should display error message on API failure', () => {
    // Test with error = "API Error"
    expect(screen.getByText(/API Error/)).toBeInTheDocument();
  });

  it('should open delete confirmation dialog', async () => {
    const user = userEvent.setup();
    render(
      <AlertProvider>
        <AlertPanel />
      </AlertProvider>
    );
    
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    await user.click(deleteButton);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});
```

#### Test AlertModal Component
```typescript
// src/components/Modals/alerts/__tests__/AlertModal.test.tsx

import { render, screen } from '@testing-library/react';
import AlertModal from '../AlertModal';

const mockAlert = {
  alert_id: 'alert_001',
  alert_type: 'hotlist',
  severity: 'critical',
  status: 'pending',
  message: 'Test alert',
  timestamp: '2024-01-15T10:00:00Z',
  vehicle: {
    plate_number: 'ABC123',
    confidence: 0.95,
    type: 'sedan',
    color: 'black',
    make: 'Toyota',
    model: 'Camry',
    captured_image_url: 'https://example.com/image.jpg'
  },
  camera: {
    camera_id: 'cam_001',
    location_id: 'loc_001',
    location_name: 'Main Gate',
    site_id: 'site_001',
    site_name: 'Head Office'
  },
  hotlist: {
    hotlist_id: 'hl_001',
    match_type: 'wanted_vehicle',
    reason: 'Stolen'
  },
  media: {
    captured_image_url: 'https://example.com/image.jpg'
  },
  audit: {
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  }
};

describe('AlertModal', () => {
  it('should display alert details', () => {
    render(<AlertModal alert={mockAlert} open={true} onClose={() => {}} />);
    expect(screen.getByText('ABC123')).toBeInTheDocument();
    expect(screen.getByText('Main Gate')).toBeInTheDocument();
  });

  it('should display vehicle confidence score', () => {
    render(<AlertModal alert={mockAlert} open={true} onClose={() => {}} />);
    expect(screen.getByText(/95%/)).toBeInTheDocument();
  });

  it('should show action buttons', () => {
    render(<AlertModal alert={mockAlert} open={true} onClose={() => {}} />);
    expect(screen.getByRole('button', { name: /acknowledge/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /resolve/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ignore/i })).toBeInTheDocument();
  });
});
```

### Phase 2: Context API Testing

#### Test AlertContext Provider
```typescript
// src/components/context/__tests__/AlertContext.test.tsx

import { renderHook, act } from '@testing-library/react';
import { useAlert } from '../AlertContext';
import { AlertProvider } from '../AlertContext';

describe('AlertContext', () => {
  it('should provide alert methods', () => {
    const wrapper = ({ children }) => (
      <AlertProvider>{children}</AlertProvider>
    );
    const { result } = renderHook(() => useAlert(), { wrapper });

    expect(result.current.addAlert).toBeDefined();
    expect(result.current.acknowledgeAlert).toBeDefined();
    expect(result.current.fetchAllAlerts).toBeDefined();
    expect(result.current.deleteAlert).toBeDefined();
    expect(result.current.updateAlertStatus).toBeDefined();
  });

  it('should add alert to state', () => {
    const wrapper = ({ children }) => (
      <AlertProvider>{children}</AlertProvider>
    );
    const { result } = renderHook(() => useAlert(), { wrapper });

    act(() => {
      result.current.addAlert({
        alert_id: 'alert_001',
        // ... rest of alert
      });
    });

    expect(result.current.state.activeAlerts).toHaveLength(1);
  });

  it('should handle API errors gracefully', async () => {
    const wrapper = ({ children }) => (
      <AlertProvider>{children}</AlertProvider>
    );
    const { result } = renderHook(() => useAlert(), { wrapper });

    await act(async () => {
      try {
        await result.current.deleteAlert('invalid_id');
      } catch (e) {
        // Error expected
      }
    });

    expect(result.current.error).toBeDefined();
  });
});
```

### Phase 3: WebSocket Integration Testing

#### Test WebSocket Connection
```typescript
// Test in browser console during development

// 1. Check WebSocket connection
console.log('WebSocket connected:', window.__wsConnected);

// 2. Monitor WebSocket messages
window.__alertWebSocketService?.on('alert', (alert) => {
  console.log('📬 New Alert:', alert);
});

// 3. Check reconnection
console.log('Reconnect attempts:', window.__reconnectAttempts);

// 4. Verify alert state
const { state } = window.__useAlert?.();
console.log('Active alerts:', state.activeAlerts);
```

#### Test WebSocket Reconnection
```bash
# Terminal 1: Stop backend / kill WebSocket server
# Terminal 2: In browser console:
console.log('Connection status before:', window.__wsConnected);
# Network will attempt reconnection based on config
# Wait 3-5 seconds
console.log('Connection status after:', window.__wsConnected);
```

### Phase 4: REST API Integration Testing

#### Test with cURL/Postman

**Test Get Recent Alerts**
```bash
curl -X GET "http://localhost:8000/api/alerts/recent?limit=20" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json"
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "alert_id": "alert_12345",
      "alert_type": "hotlist",
      "severity": "critical",
      "status": "pending",
      // ... rest of alert data
    }
  ],
  "total": 1,
  "limit": 20,
  "offset": 0
}
```

**Test Update Alert Status**
```bash
curl -X PUT "http://localhost:8000/api/alerts/update_alert/alert_12345" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "resolved",
    "acknowledged_by": "officer_123",
    "acknowledged_at": "2024-01-15T10:30:00Z",
    "notes": "Investigation completed"
  }'
```

**Test Delete Alert**
```bash
curl -X DELETE "http://localhost:8000/api/alerts/delete_alert/alert_12345" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Test in Frontend

```typescript
// In browser console:

// 1. Test fetch recent alerts
const { fetchRecentAlerts } = window.__useAlert?.();
await fetchRecentAlerts(10);
// Check result in state

// 2. Test delete alert
const { deleteAlert } = window.__useAlert?.();
await deleteAlert('alert_12345');
// Check if removed from UI

// 3. Test update status
const { updateAlertStatus } = window.__useAlert?.();
await updateAlertStatus('alert_12345', 'resolved', 'Manual review');
// Check state update
```

### Phase 5: End-to-End Testing

#### Manual Test Workflow

1. **Setup**
   - Start backend with WebSocket and REST endpoints
   - Open frontend application
   - Open browser DevTools (F12)

2. **Test Real-time Alerts**
   - In terminal: Create alert on backend
   - Verify alert appears in frontend UI immediately
   - Check WebSocket messages in DevTools Network tab

3. **Test Manual Actions**
   - Click "Resolve" button on an alert
   - Verify PUT request in Network tab
   - Check alert disappears from panel
   - Verify success message appears

4. **Test Delete Workflow**
   - Click delete button
   - Confirm in dialog
   - Verify DELETE request sent
   - Verify alert removed from UI

5. **Test Error Handling**
   - Simulate backend error (return 5xx status)
   - Verify error message displays
   - Verify loading indicator stops
   - Verify user can retry

## Troubleshooting Common Issues

### Issue 1: WebSocket Not Connecting

**Symptoms:**
- `wsConnected` is always false
- No alerts appearing in real-time
- Console shows connection error

**Diagnosis:**
```javascript
// In browser console:
console.log('WebSocket URL:', process.env.VITE_WEBSOCKET_URL);
console.log('Connected:', window.__wsConnected);
// Check Network tab for WebSocket connection
```

**Solutions:**
1. Verify `VITE_WEBSOCKET_URL` in .env
2. Ensure backend WebSocket server is running
3. Check CORS headers if frontend/backend on different domains
4. Verify firewall allows WebSocket traffic (usually port 8000 or custom)
5. Check browser console for specific error message

**Backend Check:**
```python
# Python example
# Verify WebSocket endpoint is enabled
print(f"WebSocket server running at: ws://localhost:8000/api/ws-alerts")
```

### Issue 2: REST API Calls Failing

**Symptoms:**
- Delete/Update buttons show error
- `error` state contains error message
- Network request shows 404 or 500

**Diagnosis:**
```javascript
// In browser console:
const { error, loadingAlerts } = window.__useAlert?.();
console.log('Error:', error);
console.log('Loading:', loadingAlerts);
// Check Network tab for request/response details
```

**Solutions:**
1. Verify API URL in .env: `VITE_API_URL`
2. Ensure backend endpoints are implemented:
   - `/api/alerts/all_alerts` (GET)
   - `/api/alerts/recent` (GET)
   - `/api/alerts/update_alert/{id}` (PUT)
   - `/api/alerts/delete_alert/{id}` (DELETE)
3. Check request headers match backend auth requirements
4. Verify request body format matches specs
5. Test endpoint manually with cURL/Postman first

**Request Format Check:**
```javascript
// In alert REST service, add logging:
console.log('📡 Request:', {
  method,
  url,
  headers,
  data
});
```

### Issue 3: Alerts Not Updating After Action

**Symptoms:**
- Delete/Update succeeds but UI doesn't change
- Alert still visible after clicking Resolve
- State doesn't update

**Diagnosis:**
```javascript
// In browser console:
// Before action
console.log('Before:', window.__useAlert?.().state.activeAlerts);
// Click button
// After action
console.log('After:', window.__useAlert?.().state.activeAlerts);
```

**Solutions:**
1. Check reducer is properly dispatching action:
   ```typescript
   dispatch({ type: 'REMOVE_ALERT', payload: alertId });
   // Should trigger state update
   ```
2. Verify alert ID matches exactly
3. Check response from API includes updated alert
4. Ensure AlertPanel is subscribed to context updates
5. Look for JavaScript errors in console

### Issue 4: Performance Issues (Slow UI)

**Symptoms:**
- Alert list sluggish when scrolling
- UI freezes when adding alerts
- Memory usage increases over time

**Solutions:**
1. Limit number of alerts displayed:
   ```typescript
   const recentAlerts = state.activeAlerts.slice(-50);
   ```

2. Memoize components:
   ```typescript
   const AlertItem = React.memo(({ alert }) => {
     return <div>{alert.alert_id}</div>;
   });
   ```

3. Use virtualization for long lists:
   ```typescript
   import { FixedSizeList } from 'react-window';
   ```

4. Check for memory leaks:
   - DevTools > Memory > Headshot
   - Look for increasing heap size
   - Check useEffect cleanup functions

5. Adjust WebSocket config:
   ```typescript
   // In websocketConfig.ts
   maxAlertsToKeep: 50, // Reduce from 100
   alertRetentionHours: 12 // Reduce from 24
   ```

### Issue 5: Audio Notification Not Playing

**Symptoms:**
- Critical alerts don't make sound
- Sound played once but not again
- Browser console shows audio error

**Solutions:**
1. Check user gesture (audio requires user interaction first):
   ```javascript
   // Add click to document first time
   document.addEventListener('click', () => {
     // Audio will now work
   }, { once: true });
   ```

2. Verify audio file exists:
   - Check `public/alert.mp3` (or configured path)
   - Test in `<audio>` tag

3. Check soundEnabled is true:
   ```javascript
   const { state } = window.__useAlert?.();
   console.log('Sound enabled:', state.soundEnabled);
   ```

4. Browser tab might be muted:
   - Check browser tab audio indicator
   - Unmute in browser settings

5. Test audio directly:
   ```javascript
   const audio = new Audio('/alert.mp3');
   audio.play().catch(e => console.error('Play error:', e));
   ```

### Issue 6: Type Errors After Update

**Symptoms:**
- TypeScript compilation errors
- `Cannot read property 'alert_id' of undefined`
- Type mismatch errors

**Solutions:**
1. Regenerate types from backend:
   ```bash
   # If using code generation tools
   npm run generate-types
   ```

2. Verify all fields match new schema:
   ```typescript
   // Old format (wrong)
   alert.id → alert.alert_id ✓

   // Check all usages
   grep -r "alert\.id" src/
   ```

3. Update mock data to match new format:
   ```typescript
   const mockAlert: HotlistAlert = {
     alert_id: '...',
     alert_type: '...',
     // ... all required fields
   };
   ```

4. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run type-check
   ```

## Network Debugging

### Monitor WebSocket Messages

```javascript
// In browser DevTools
// 1. Open DevTools > Network tab
// 2. Filter by WebSocket
// 3. Click on WebSocket connection
// 4. Check Messages tab to see each message

// Or in console:
const ws = new WebSocket('ws://localhost:8000/api/ws-alerts');
ws.onmessage = (event) => {
  console.log('📬 WebSocket:', JSON.parse(event.data));
};
```

### Monitor REST API Calls

```javascript
// In browser DevTools
// 1. Open DevTools > Network tab
// 2. Filter by Fetch/XHR
// 3. Click on API request
// 4. Check:
//    - Request Headers (auth, content-type)
//    - Request Payload (body)
//    - Response (status, body)

// Or in console:
// Use interceptor in alertRestApiService.ts
console.log('📡 Request made:', {
  url,
  method,
  status
});
```

### Test API Timeouts

```bash
# Simulate slow network in DevTools
# Network tab > Throttling > Slow 3G
# Then make API request
# Should show timeout after 15 seconds
```

## Performance Profiling

### Measure Alert Rendering Time

```javascript
console.time('Render alerts');
// Trigger state change
console.timeEnd('Render alerts');
```

### Monitor Memory Usage

```javascript
// In DevTools > Memory tab
// Take heap snapshot before/after
// Look for increasing object counts
performance.measure('alert-lifecycle');
performance.getEntriesByType('measure');
```

## Automated Testing Commands

```bash
# Run unit tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run with coverage
npm test -- --coverage

# Run E2E tests (if configured)
npm run test:e2e

# Type checking
npm run type-check

# Linting
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Checklist for Integration Testing

- [ ] WebSocket connects within 3 seconds
- [ ] Real-time alert appears within 100ms of backend sending
- [ ] Delete button removes alert from list
- [ ] Update status button changes status in backend
- [ ] API errors display user-friendly message
- [ ] Loading indicators show during API calls
- [ ] No memory leaks after 1000 alerts
- [ ] Audio notification plays for critical alerts
- [ ] Re-connection works after network drop
- [ ] TypeScript compilation succeeds
- [ ] No console errors or warnings
- [ ] Mobile responsive design works
- [ ] Accessibility keyboard navigation works
- [ ] Error recovery works (retry after failure)

## Additional Resources

- [ALERT_SYSTEM_ARCHITECTURE.md](ALERT_SYSTEM_ARCHITECTURE.md) - System design
- [REST_API_INTEGRATION.md](REST_API_INTEGRATION.md) - API specifications
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Code examples
- Browser DevTools Network & Console tabs
- Backend application logs

---

**Last Updated:** 2024-01-15
**Maintainer:** Frontend Team
**Status:** In Development
