/** @format */

export const CAMERA_STATUS_OPTIONS = [
    { value: "all", label: "All Status" },
    { value: "Online", label: "Online" },
    { value: "Offline", label: "Offline" },
    { value: "Warning", label: "Warning" },
    { value: "Maintenance", label: "Maintenance" }
];

export const RESOLUTION_OPTIONS = [
    { value: "all", label: "All Resolutions" },
    { value: "720p", label: "720p HD" },
    { value: "1080p", label: "1080p Full HD" },
    { value: "2K", label: "2K Quad HD" },
    { value: "4K", label: "4K Ultra HD" }
];

export const PROTOCOL_OPTIONS = [
    { value: "RTSP", label: "RTSP" },
    { value: "HTTP", label: "HTTP" },
    { value: "HTTPS", label: "HTTPS" },
    { value: "RTMP", label: "RTMP" }
];

export const SITE_OPTIONS = [
    { value: "HQ-001", label: "HQ-001 (Main Building)" },
    { value: "BLD-B", label: "BLD-B (Building B)" },
    { value: "DC-001", label: "DC-001 (Data Center)" },
    { value: "WH-001", label: "WH-001 (Warehouse)" }
];

export const STATUS_COLORS = {
    Online: "#2e7d32",
    Offline: "#d32f2f",
    Warning: "#ed6c02",
    Maintenance: "#9c27b0"
};

export const STATS_CARDS = [
    {
        key: "online",
        title: "Online Cameras",
        gradient: "linear-gradient(135deg, #00c85310 0%, #64dd1710 100%)",
        borderColor: "rgba(0, 200, 83, 0.1)",
        color: "#00c853"
    },
    {
        key: "offline",
        title: "Offline Cameras",
        gradient: "linear-gradient(135deg, #ff444410 0%, #ff6b6b10 100%)",
        borderColor: "rgba(255, 68, 68, 0.1)",
        color: "#ff4444"
    },
    {
        key: "warning",
        title: "Warning",
        gradient: "linear-gradient(135deg, #ff980010 0%, #ffb74d10 100%)",
        borderColor: "rgba(255, 152, 0, 0.1)",
        color: "#ff9800"
    },
    {
        key: "maintenance",
        title: "In Maintenance",
        gradient: "linear-gradient(135deg, #9c27b010 0%, #e040fb10 100%)",
        borderColor: "rgba(156, 39, 176, 0.1)",
        color: "#9c27b0"
    }
];