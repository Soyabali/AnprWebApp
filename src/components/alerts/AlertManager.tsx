// components/alerts/AlertManager.tsx
import React, { useEffect, useRef, useCallback } from 'react';
import { Box } from '@mui/material';
import { useAlert } from '../context/AlertContext';
import AlertModal from '../Modals/alerts/AlertModal';
import { HotlistAlert } from '../context/types/alerttypes';

const AlertManager: React.FC = () => {
  const { state } = useAlert();
  const [currentAlert, setCurrentAlert] = React.useState<HotlistAlert | null>(null);
  const shownAlertIds = useRef<Set<string>>(new Set());

  // Show modal ONLY for new WebSocket alerts (not REST-loaded ones)
  useEffect(() => {
    if (currentAlert) return; // Don't interrupt current modal

    const newWsAlert = state.activeAlerts.find(
      alert =>
        state.wsAlertIds.has(alert.alert_id) &&
        !shownAlertIds.current.has(alert.alert_id)
    );

    if (newWsAlert) {
      shownAlertIds.current.add(newWsAlert.alert_id);
      setCurrentAlert(newWsAlert);
      playAlertSound();
    }
  }, [state.activeAlerts, state.wsAlertIds, currentAlert]);

  const playAlertSound = useCallback(() => {
    if (!state.soundEnabled) return;
    try {
      const audio = new Audio('/sounds/alert.wav');
      audio.volume = 0.7;
      audio.onerror = () => {
        try {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const oscillator = ctx.createOscillator();
          const gainNode = ctx.createGain();
          oscillator.connect(gainNode);
          gainNode.connect(ctx.destination);
          oscillator.frequency.value = 880;
          oscillator.type = 'sine';
          gainNode.gain.value = 0.3;
          oscillator.start();
          oscillator.stop(ctx.currentTime + 0.5);
        } catch {
          // Audio not available
        }
      };
      audio.play().catch(() => {
        try {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const oscillator = ctx.createOscillator();
          const gainNode = ctx.createGain();
          oscillator.connect(gainNode);
          gainNode.connect(ctx.destination);
          oscillator.frequency.value = 880;
          oscillator.type = 'sine';
          gainNode.gain.value = 0.3;
          oscillator.start();
          oscillator.stop(ctx.currentTime + 0.5);
        } catch {
          // Audio not available
        }
      });
    } catch {
      // Audio not available
    }
  }, [state.soundEnabled]);

  const handleCloseModal = () => {
    setCurrentAlert(null);
  };

  return (
    <Box>
      {currentAlert && (
        <AlertModal
          alert={currentAlert}
          open={!!currentAlert}
          onClose={handleCloseModal}
          autoCloseDelay={15000}
        />
      )}
    </Box>
  );
};

export default AlertManager;