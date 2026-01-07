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

export const getCurrentDateTime = (): string => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    const localTime = new Date(now.getTime() - offset * 60000);

    // YYYY-MM-DDTHH:mm
    return localTime.toISOString().slice(0, 16);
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

