// context/AlertContext.tsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { HotlistAlert, AlertState } from './types/alerttypes';

// interface AlertContextType {
//   state: AlertState;
//   dispatch: React.Dispatch<AlertAction>;
//   addAlert: (alert: HotlistAlert) => void;
//   acknowledgeAlert: (alertId: string) => void;
//   acknowledgeAll: () => void;
// }

interface AlertContextType {
  state: AlertState;
  dispatch: React.Dispatch<AlertAction>;
  addAlert: (alert: HotlistAlert) => void;
  acknowledgeAlert: (alertId: string) => void;
  acknowledgeAll: () => void;
  // Test methods
  generateTestAlert: (severity?: 'HIGH' | 'MEDIUM' | 'LOW') => void;
  generateMultipleTestAlerts: (count: number) => void;
  clearAllAlerts: () => void;
}



const AlertContext = createContext<AlertContextType | undefined>(undefined);

type AlertAction =
  | { type: 'ADD_ALERT'; payload: HotlistAlert }
  | { type: 'ACKNOWLEDGE_ALERT'; payload: string }
  | { type: 'ACKNOWLEDGE_ALL' }
  | { type: 'REMOVE_OLD_ALERTS'; payload: number } // hours
  | { type: 'TOGGLE_SOUND' }
  | { type: 'SET_AUTO_ACKNOWLEDGE'; payload: boolean };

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
        activeAlerts: state.activeAlerts.filter(alert => alert.id !== action.payload),
      };
    case 'ACKNOWLEDGE_ALL':
      const allIds = state.activeAlerts.map(alert => alert.id);
      return {
        ...state,
        acknowledgedAlerts: new Set([...state.acknowledgedAlerts, ...allIds]),
        activeAlerts: [],
      };
    case 'REMOVE_OLD_ALERTS':
      const cutoffTime = new Date();
      cutoffTime.setHours(cutoffTime.getHours() - action.payload);
      return {
        ...state,
        activeAlerts: state.activeAlerts.filter(
          alert => new Date(alert.timestamp) > cutoffTime
        ),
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
    autoAcknowledge: false,
  });

  // In your AlertProvider component:
  const generateTestAlert = (severity: 'HIGH' | 'MEDIUM' | 'LOW' = 'HIGH') => {
    const testAlert: HotlistAlert = {
      id: `test-${Date.now()}`,
      licensePlate: `TEST-${Math.floor(Math.random() * 1000)}`,
      vehicleMake: ['Toyota', 'Honda', 'Ford'][Math.floor(Math.random() * 3)],
      vehicleModel: ['Camry', 'Civic', 'F-150'][Math.floor(Math.random() * 3)],
      vehicleColor: ['Red', 'Blue', 'Black'][Math.floor(Math.random() * 3)],
      alertType: ['STOLEN', 'WANTED', 'SUSPICIOUS'][Math.floor(Math.random() * 3)] as any,
      confidence: severity === 'HIGH' ? 90 : severity === 'MEDIUM' ? 75 : 60,
      location: 'Test Location',
      cameraId: 'CAM-TEST',
      timestamp: new Date(),
      severity,
      description: `Test ${severity.toLowerCase()} severity alert`,
    };

    dispatch({ type: 'ADD_ALERT', payload: testAlert });
  };

  const generateMultipleTestAlerts = (count: number) => {
    for (let i = 0; i < count; i++) {
      const severities: ('HIGH' | 'MEDIUM' | 'LOW')[] = ['HIGH', 'MEDIUM', 'LOW'];
      const severity = severities[i % 3];

      setTimeout(() => {
        generateTestAlert(severity);
      }, i * 300); // Stagger the alerts
    }
  };

  const clearAllAlerts = () => {
    dispatch({ type: 'ACKNOWLEDGE_ALL' });
  };

  const addAlert = (alert: HotlistAlert) => {
    dispatch({ type: 'ADD_ALERT', payload: alert });
  };

  const acknowledgeAlert = (alertId: string) => {
    dispatch({ type: 'ACKNOWLEDGE_ALERT', payload: alertId });
  };

  const acknowledgeAll = () => {
    dispatch({ type: 'ACKNOWLEDGE_ALL' });
  };

  // Auto-remove alerts older than 24 hours
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'REMOVE_OLD_ALERTS', payload: 24 });
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <AlertContext.Provider value={{ state, dispatch, addAlert, acknowledgeAlert, acknowledgeAll, generateTestAlert, generateMultipleTestAlerts, clearAllAlerts }}>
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