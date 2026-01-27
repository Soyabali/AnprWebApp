/** @format */

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Camera } from "../pages/System Settings/Camera Management/types/camera";

/* ------------------------------------
   Scroll to Top Component
------------------------------------- */

export const ScrollToTop: React.FC = () => {
    const { pathname } = useLocation();

    useEffect((): void => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

/* ------------------------------------
   Date & Time Utilities
------------------------------------- */

export const formatDateTime = (isoString?: string | null): string => {
    if (!isoString) return "";

    const date = new Date(isoString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    const ampm: "AM" | "PM" = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;

    const formattedHours = String(hours).padStart(2, "0");

    return `${day}-${month}-${year} ${formattedHours}:${minutes}:${seconds} ${ampm}`;
};


export const formatDate = (isoString?: string | null): string => {
    if (!isoString) return "";

    const date = new Date(isoString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
};


export const formatTime = (isoString?: string | null): string => {
    if (!isoString) return "";

    const date = new Date(isoString);

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    const ampm: "AM" | "PM" = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;

    const formattedHours = String(hours).padStart(2, "0");

    return `${formattedHours}:${minutes}:${seconds} ${ampm}`;
};


export const formatToIST = (isoDate: string): string => {
    if (!isoDate) return "-";

    // 🔴 Force UTC by appending Z
    const utcDate = new Date(isoDate + "Z");

    return (
        utcDate.toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
        })
    );
};


/* ------------------------------------
   Violation Utilities
------------------------------------- */

export type ViolationType = string | string[] | null | undefined;

export const hasViolationType = (
    violationType: ViolationType,
    typeToCheck: string
): boolean => {
    if (!violationType) return false;

    if (Array.isArray(violationType)) {
        return violationType.includes(typeToCheck);
    }

    if (typeof violationType === "string") {
        return violationType
            .split(",")
            .map((v) => v.trim())
            .includes(typeToCheck);
    }

    return violationType === typeToCheck;
};

export const getViolationArray = (
    violationType: ViolationType
): string[] => {
    if (!violationType) return [];

    if (Array.isArray(violationType)) return violationType;

    if (typeof violationType === "string") {
        return violationType.split(",").map((v) => v.trim());
    }

    return [];
};




// utils/camera.ts
export const getStatusColor = (status: Camera["health_status"]) => {
    switch (status) {
        case "online": return "#2e7d32";
        case "offline": return "#d32f2f";
        case "warning": return "#ed6c02";
        case "maintenance": return "#9c27b0";
        default: return "#666";
    }
};




// ==================== UTILITY FUNCTIONS ====================
export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatUptime = (seconds: number): string => {
  const days = Math.floor(seconds / (24 * 3600));
  const hours = Math.floor((seconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
};

export const getSeverityColor = (percent: number): 'success' | 'warning' | 'error' => {
  if (percent < 70) return 'success';
  if (percent < 90) return 'warning';
  return 'error';
};

export const getStatusColorServer = (
  status: string
): 'success' | 'error' | 'warning' | 'info' => {
  switch (status) {
    case 'ok':
      return 'success';
    case 'error':
      return 'error';
    case 'warning':
      return 'warning';
    default:
      return 'info';
  }
};


// utils/utils.ts additions:

// Parse memory string like "251.4 GB" to bytes
export const parseMemoryString = (memoryStr: string): number => {
  const match = memoryStr.match(/(\d+(?:\.\d+)?)\s*([KMGTP]?B)/i);
  if (!match) return 0;
  
  const value = parseFloat(match[1]);
  const unit = match[2].toUpperCase();
  
  const multipliers: { [key: string]: number } = {
    'B': 1,
    'KB': 1024,
    'MB': 1024 * 1024,
    'GB': 1024 * 1024 * 1024,
    'TB': 1024 * 1024 * 1024 * 1024,
    'PB': 1024 * 1024 * 1024 * 1024 * 1024
  };
  
  return value * (multipliers[unit] || 1);
};

// Parse GPU memory (the API response has weird units - "20475.0 GB" is likely MB)
export const parseGpuMemory = (gpuMemoryStr: string): number => {
  // GPU memory seems to be in MB, not GB in the response
  const match = gpuMemoryStr.match(/(\d+(?:\.\d+)?)/);
  if (!match) return 0;
  
  const value = parseFloat(match[1]);
  // Assuming the value is in MB (given the huge numbers)
  return value * 1024 * 1024; // Convert MB to bytes
};