// context/AlertContext.tsx
import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { HotlistAlert, AlertState } from './types/alerttypes';
import alertWebSocketService from '../../services/alertWebSocketService';
import alertRestApiService from '../../services/alertRestApiService';

// Disable WebSocket alerts while backend is under development
const WEBSOCKET_ALERTS_ENABLED = true;

interface AlertContextType {
  state: AlertState;
  dispatch: React.Dispatch<AlertAction>;
  addAlert: (alert: HotlistAlert) => void;
  acknowledgeAlert: (alertId: string) => void;
  acknowledgeAll: () => void;
  wsConnected: boolean;
  // REST API methods
  fetchAllAlerts: () => Promise<void>;
  fetchRecentAlerts: (limit?: number) => Promise<void>;
  deleteAlert: (alertId: string) => Promise<void>;
  updateAlertStatus: (alertId: string, status: 'acknowledged' | 'resolved' | 'ignored', notes?: string) => Promise<void>;
  loadingAlerts: boolean;
  error: string | null;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

type AlertAction =
  | { type: 'ADD_ALERT'; payload: HotlistAlert }
  | { type: 'ACKNOWLEDGE_ALERT'; payload: string }
  | { type: 'ACKNOWLEDGE_ALL' }
  | { type: 'REMOVE_ALERT'; payload: string }
  | { type: 'UPDATE_ALERT'; payload: HotlistAlert }
  | { type: 'REMOVE_OLD_ALERTS'; payload: number } // hours
  | { type: 'TOGGLE_SOUND' }
  | { type: 'SET_WS_CONNECTED'; payload: boolean }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'REPLACE_ALERTS'; payload: HotlistAlert[] };

const alertReducer = (state: AlertState, action: AlertAction): AlertState => {
  switch (action.type) {
    case 'ADD_ALERT':
      return {
        ...state,
        activeAlerts: [action.payload, ...state.activeAlerts].slice(0, 100), // Keep last 100
      };
    case 'ACKNOWLEDGE_ALERT':
      return {
        ...state,
        acknowledgedAlerts: new Set([...state.acknowledgedAlerts, action.payload]),
        activeAlerts: state.activeAlerts.filter(alert => alert.alert_id !== action.payload),
      };
    case 'ACKNOWLEDGE_ALL':
      const allIds = state.activeAlerts.map(alert => alert.alert_id);
      return {
        ...state,
        acknowledgedAlerts: new Set([...state.acknowledgedAlerts, ...allIds]),
        activeAlerts: [],
      };
    case 'REMOVE_ALERT':
      return {
        ...state,
        activeAlerts: state.activeAlerts.filter(alert => alert.alert_id !== action.payload),
      };
    case 'UPDATE_ALERT':
      return {
        ...state,
        activeAlerts: state.activeAlerts.map(alert =>
          alert.alert_id === action.payload.alert_id ? action.payload : alert
        ),
      };
    case 'REPLACE_ALERTS':
      return {
        ...state,
        activeAlerts: action.payload.slice(0, 100),
      };
    case 'REMOVE_OLD_ALERTS':
      const cutoffTime = new Date();
      cutoffTime.setHours(cutoffTime.getHours() - action.payload);
      return {
        ...state,
        activeAlerts: state.activeAlerts.filter(
          alert => new Date(alert.audit.created_at) > cutoffTime
        ),
      };
    case 'TOGGLE_SOUND':
      return {
        ...state,
        soundEnabled: !state.soundEnabled,
      };
    case 'SET_WS_CONNECTED':
      return {
        ...state,
        wsConnected: action.payload,
      };
    case 'SET_LOADING':
      return {
        ...state,
        loadingAlerts: action.payload,
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};

export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(alertReducer, {
    activeAlerts: [],
    acknowledgedAlerts: new Set<string>(),
    soundEnabled: true,
    wsConnected: false,
    loadingAlerts: false,
    error: null,
  });

  const addAlert = useCallback((alert: HotlistAlert) => {
    dispatch({ type: 'ADD_ALERT', payload: alert });
  }, []);

  const acknowledgeAlert = useCallback((alertId: string) => {
    // Get current user from auth context or localStorage
    const userId = localStorage.getItem('userId') || 'system';
    
    // Send acknowledgement to backend via WebSocket
    alertWebSocketService.acknowledgeAlert(alertId, userId);
    
    // Update local state
    dispatch({ type: 'ACKNOWLEDGE_ALERT', payload: alertId });
  }, []);

  const acknowledgeAll = useCallback(() => {
    dispatch({ type: 'ACKNOWLEDGE_ALL' });
  }, []);

  // Fetch all alerts from REST API
  const fetchAllAlerts = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      const alerts = await alertRestApiService.getAllAlerts();
      dispatch({ type: 'REPLACE_ALERTS', payload: alerts });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch alerts';
      dispatch({ type: 'SET_ERROR', payload: message });
      console.error('Error fetching alerts:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  // Fetch recent alerts from REST API
  const fetchRecentAlerts = useCallback(async (limit = 20) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      const alerts = await alertRestApiService.getRecentAlerts(limit);
      dispatch({ type: 'REPLACE_ALERTS', payload: alerts });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch recent alerts';
      dispatch({ type: 'SET_ERROR', payload: message });
      console.error('Error fetching recent alerts:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  // Delete an alert via REST API
  const deleteAlert = useCallback(async (alertId: string) => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      await alertRestApiService.deleteAlert(alertId);
      dispatch({ type: 'REMOVE_ALERT', payload: alertId });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete alert';
      dispatch({ type: 'SET_ERROR', payload: message });
      console.error('Error deleting alert:', error);
      throw error;
    }
  }, []);

  // Update alert status via REST API
  const updateAlertStatus = useCallback(
    async (alertId: string, status: 'acknowledged' | 'resolved' | 'ignored', notes?: string) => {
      try {
        dispatch({ type: 'SET_ERROR', payload: null });
        const userId = localStorage.getItem('userId') || 'system';
        
        let updatedAlert: HotlistAlert;
        
        switch (status) {
          case 'acknowledged':
            updatedAlert = await alertRestApiService.acknowledgeAlert(alertId, userId, notes);
            break;
          case 'resolved':
            updatedAlert = await alertRestApiService.resolveAlert(alertId, userId, notes);
            break;
          case 'ignored':
            updatedAlert = await alertRestApiService.ignoreAlert(alertId, userId, notes);
            break;
        }
        
        dispatch({ type: 'UPDATE_ALERT', payload: updatedAlert });
        
        // Remove from active alerts since alert is no longer pending
        dispatch({ type: 'REMOVE_ALERT', payload: alertId });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to update alert';
        dispatch({ type: 'SET_ERROR', payload: message });
        console.error('Error updating alert:', error);
        throw error;
      }
    },
    []
  );

  // Initialize WebSocket connection
  useEffect(() => {
    // Skip WebSocket initialization if disabled
    if (!WEBSOCKET_ALERTS_ENABLED) {
      console.log('WebSocket alerts disabled - backend under development');
      return;
    }

    let unsubscribeAlert: (() => void) | undefined;
    let unsubscribeConnection: (() => void) | undefined;

    const initializeWebSocket = async () => {
      try {
        // Subscribe to connection changes
        unsubscribeConnection = alertWebSocketService.onConnectionChange((connected) => {
          dispatch({ type: 'SET_WS_CONNECTED', payload: connected });
        });

        // Subscribe to alert events
        unsubscribeAlert = alertWebSocketService.onAlert((alert) => {
          addAlert(alert);
          
          // Play sound for HIGH and ERROR severity alerts
          if ((alert.severity === 'critical' || alert.severity === 'error') && state.soundEnabled) {
            playAlertSound();
          }
        });

        // Connect to WebSocket
        await alertWebSocketService.connect();
        
        // Fetch initial alerts from REST API
        await fetchRecentAlerts(20);
      } catch (error) {
        console.error('Failed to initialize WebSocket:', error);
      }
    };

    initializeWebSocket();

    // Auto-remove alerts older than 24 hours
    const interval = setInterval(() => {
      dispatch({ type: 'REMOVE_OLD_ALERTS', payload: 24 });
    }, 60000); // Check every minute

    return () => {
      clearInterval(interval);
      if (unsubscribeAlert) unsubscribeAlert();
      if (unsubscribeConnection) unsubscribeConnection();
      alertWebSocketService.disconnect();
    };
  }, []);

  const contextValue: AlertContextType = {
    state: {
      ...state,
      loadingAlerts: state.loadingAlerts || false,
      error: state.error || null,
    } as any,
    dispatch,
    addAlert,
    acknowledgeAlert,
    acknowledgeAll,
    wsConnected: state.wsConnected,
    fetchAllAlerts,
    fetchRecentAlerts,
    deleteAlert,
    updateAlertStatus,
    loadingAlerts: state.loadingAlerts || false,
    error: state.error || null,
  };

  return (
    <AlertContext.Provider value={contextValue}>
      {children}
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within AlertProvider');
  }
  return context;
};

/**
 * Play alert sound
 */
function playAlertSound(): void {
  try {
    const audio = new Audio('/sounds/alert.mp3');
    
    // Handle audio loading error (file missing or invalid)
    audio.onerror = () => {
      console.warn('Alert sound file not found or failed to load: /sounds/alert.mp3');
    };
    
    audio.play().catch((err) => {
      // Common reasons: user hasn't interacted with page, audio blocked by browser
      if (err.name === 'NotAllowedError') {
        console.log('Audio play blocked by browser - user interaction required');
      } else {
        console.warn('Audio play failed:', err.message);
      }
    });
  } catch (error) {
    console.error('Error initializing alert sound:', error);
  }
}