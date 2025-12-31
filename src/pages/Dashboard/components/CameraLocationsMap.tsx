/** @format */

import { Box, Typography, Card, Chip, Stack } from "@mui/material";
import { Videocam, Wifi, WifiOff } from "@mui/icons-material";

// React Leaflet imports
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { useMemo } from "react";


// Import Leaflet images
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default icons in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});





// Custom camera icons
const createCameraIcon = (status: string) => {
    return L.divIcon({
        html: `
      <div style="
        background: ${status === "Online" ? "#2e7d32" : status === "Warning" ? "#ed6c02" : status === "Maintenance" ? '#9c27b0' : "#d32f2f"};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 1px solid white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      ">
        <div style="
          color: white;
          font-size: 12px;
          font-weight: bold;
        ">📷</div>
        <div style="
          position: absolute;
          bottom: -5px;
          right: -5px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: ${status === "Online" ? "#2e7d32" : status === "Warning" ? "#ed6c02" : status === "Maintenance" ? '#9c27b0' : "#d32f2f"};
          border: 2px solid white;
        "></div>
      </div>
    `,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30],
        className: 'camera-marker'
    });
};




interface CameraLocation {
    id: string;
    name: string;
    location: string;
    site: string;
    status: "Online" | "Offline" | "Warning" | "Maintenance";
    position: [number, number]; // [lat, lng]
    lastActive: string;
    resolution: string;
}

const CameraLocationsMap = () => {
    const zoomLevel = 12;

    const defaultCenter: [number, number] = [28.6065, 77.3723];


    const cameraLocations: CameraLocation[] = [
        {
            id: "CAM-008",
            name: "Sector 57 Gate",
            location: "Sector 57",
            site: "NOIDA-57",
            status: "Online",
            position: [28.6166, 77.3668],
            lastActive: "Just Now",
            resolution: "1080p"
        },
        {
            id: "CAM-009",
            name: "Sector 62 Metro",
            location: "Near Metro Station",
            site: "NOIDA-62",
            status: "Warning",
            position: [28.6160, 77.3834],
            lastActive: "8 min",
            resolution: "4K"
        },
        {
            id: "CAM-010",
            name: "Sector 63 Main Road",
            location: "Commercial Area",
            site: "NOIDA-63",
            status: "Online",
            position: [28.6271, 77.3820],
            lastActive: "3 min",
            resolution: "1080p"
        },
        {
            id: "CAM-011",
            name: "Sector 71 Chowk",
            location: "Central Market",
            site: "NOIDA-71",
            status: "Offline",
            position: [28.6038, 77.3732],
            lastActive: "22 min",
            resolution: "720p"
        },
        {
            id: "CAM-012",
            name: "Sector 73 Crossing",
            location: "Sector Link Road",
            site: "NOIDA-73",
            status: "Online",
            position: [28.6030, 77.3910],
            lastActive: "Now",
            resolution: "4K"
        },
        {
            id: "CAM-013",
            name: "Sector 58 Road Crossing",
            location: "Near Police Chowki",
            site: "NOIDA-58",
            status: "Online",
            position: [28.6145, 77.3705],
            lastActive: "4 min",
            resolution: "1080p"
        },
        {
            id: "CAM-014",
            name: "Sector 59 Metro Gate 1",
            location: "Entry Gate",
            site: "NOIDA-59",
            status: "Offline",
            position: [28.6178, 77.3689],
            lastActive: "12 min",
            resolution: "720p"
        },
        {
            id: "CAM-015",
            name: "Tech Park Sector 62",
            location: "Corporate Tower A",
            site: "NOIDA-62",
            status: "Online",
            position: [28.6201, 77.3815],
            lastActive: "1 min",
            resolution: "4K"
        },
        {
            id: "CAM-016",
            name: "Fortis Hospital Crossing",
            location: "Main Gate Junction",
            site: "NOIDA-62",
            status: "Warning",
            position: [28.6225, 77.3755],
            lastActive: "6 min",
            resolution: "1080p"
        },
        {
            id: "CAM-017",
            name: "Sector 63 Police Station",
            location: "PS Sector 63",
            site: "NOIDA-63",
            status: "Online",
            position: [28.6300, 77.3801],
            lastActive: "Now",
            resolution: "4K"
        },
        {
            id: "CAM-018",
            name: "Haldiram Sector 63",
            location: "Parking Zone",
            site: "NOIDA-63",
            status: "Maintenance",
            position: [28.6283, 77.3844],
            lastActive: "54 min",
            resolution: "1080p"
        },
        {
            id: "CAM-019",
            name: "Dave Apartment Sector 71",
            location: "Gate No. 2",
            site: "NOIDA-71",
            status: "Online",
            position: [28.6055, 77.3745],
            lastActive: "2 min",
            resolution: "1080p"
        },
        {
            id: "CAM-020",
            name: "Sector 72 Junction",
            location: "Main Roundabout",
            site: "NOIDA-72",
            status: "Offline",
            position: [28.5998, 77.3860],
            lastActive: "30 min",
            resolution: "720p"
        },
        {
            id: "CAM-021",
            name: "Sector 73 Society Gate",
            location: "Front Road",
            site: "NOIDA-73",
            status: "Online",
            position: [28.6022, 77.3925],
            lastActive: "Now",
            resolution: "1080p"
        },
        {
            id: "CAM-022",
            name: "Sector 71 Market Street",
            location: "Shopping Plaza",
            site: "NOIDA-71",
            status: "Warning",
            position: [28.6070, 77.3778],
            lastActive: "14 min",
            resolution: "4K"
        }

    ];

    const getStatusColor = (status: CameraLocation["status"]) => {
        switch (status) {
            case "Online": return "#2e7d32";
            case "Offline": return "#d32f2f";
            case "Warning": return "#ed6c02";
            case "Maintenance": return "#9c27b0";
            default: return "#666";
        }
    };

    const getStatusIcon = (status: CameraLocation["status"]) => {
        switch (status) {
            case "Online": return <Wifi sx={{ fontSize: 14 }} />;
            case "Offline": return <WifiOff sx={{ fontSize: 14 }} />;
            default: return <Wifi sx={{ fontSize: 14 }} />;
        }
    };

    const useCameraIcons = () => {
        return useMemo(() => ({
            Online: createCameraIcon("Online"),
            Offline: createCameraIcon("Offline"),
            Warning: createCameraIcon("Warning"),
            Maintenance: createCameraIcon("Maintenance"),
        }), []);
    };

    const icons = useCameraIcons();

    const statusCount = useMemo(() => {
        return cameraLocations.reduce(
            (acc, cam) => {
                acc[cam.status]++;
                return acc;
            },
            {
                Online: 0,
                Offline: 0,
                Warning: 0,
                Maintenance: 0,
            }
        );
    }, [cameraLocations]);



    return (
        <Card sx={{ p: 2, borderRadius: 0, height: "100%", display: "flex", flexDirection: "column", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                <Typography variant="h6" fontWeight={600}>
                    {/* <LocationOn sx={{ mr: 1.5, verticalAlign: "middle", color: "#0077ff" }} /> */}
                    Camera Locations
                </Typography>
            </Box>

            {/* Legend */}
            <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#2e7d32', mr: 1 }} />
                    <Typography variant="caption">Online ({statusCount.Online})</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#d32f2f', mr: 1 }} />
                    <Typography variant="caption">Offline ({statusCount.Offline})</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ed6c02', mr: 1 }} />
                    <Typography variant="caption">Warning ({statusCount.Warning})</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#9c27b0', mr: 1 }} />
                    <Typography variant="caption">Maintenance ({statusCount.Maintenance})</Typography>
                </Box>
            </Stack>

            {/* Map Container */}
            <Box sx={{
                height: 400,
                width: "100%",
                borderRadius: 1,
                overflow: "hidden",
                border: "1px solid rgba(0,0,0,0.1)",
                position: "relative"
            }}>
                <MapContainer
                    center={defaultCenter}
                    zoom={zoomLevel}
                    style={{ height: "100%", width: "100%" }}
                    zoomControl={false}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {/* Add camera markers */}
                    {cameraLocations.map((camera) => (
                        <Marker
                            key={camera.id}
                            position={camera.position}
                            icon={icons[camera.status]}
                        >
                            <Popup>
                                <Box sx={{ p: 1, minWidth: 200, }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                                        <Videocam sx={{ mr: 1, color: getStatusColor(camera.status) }} />
                                        <Typography variant="subtitle1" fontWeight={600}>
                                            {camera.name}
                                        </Typography>
                                    </Box>

                                    <Stack spacing={1}>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" sx={{ minWidth: 80, color: '#666' }}>Camera ID:</Typography>
                                            <Typography variant="caption" fontWeight={500}>{camera.id}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" sx={{ minWidth: 80, color: '#666' }}>Site:</Typography>
                                            <Typography variant="caption" fontWeight={500}>{camera.site}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" sx={{ minWidth: 80, color: '#666' }}>Status:</Typography>
                                            <Chip
                                                label={camera.status}
                                                size="small"
                                                icon={getStatusIcon(camera.status)}
                                                sx={{
                                                    height: 20,
                                                    fontSize: '0.7rem',
                                                    bgcolor: getStatusColor(camera.status) + '20',
                                                    color: getStatusColor(camera.status),
                                                    border: `1px solid ${getStatusColor(camera.status)}40`,
                                                }}
                                            />
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" sx={{ minWidth: 80, color: '#666' }}>Last Active:</Typography>
                                            <Typography variant="caption" fontWeight={500}>{camera.lastActive}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" sx={{ minWidth: 80, color: '#666' }}>Resolution:</Typography>
                                            <Typography variant="caption" fontWeight={500}>{camera.resolution}</Typography>
                                        </Box>
                                    </Stack>
                                </Box>
                            </Popup>
                        </Marker>
                    ))}

                    <ZoomControl position="bottomright" />
                </MapContainer>
            </Box>

            {/* Summary Stats */}
            <Box sx={{
                mt: 2,
                pt: 2,
                borderTop: "1px solid rgba(0, 0, 0, 0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: 'wrap',
                gap: 1
            }}>
                <Typography variant="body2" color="text.secondary">
                    Total Cameras: <strong>{cameraLocations.length}</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary" >
                    Online: <strong style={{ color: '#2e7d32' }}>{cameraLocations.filter(c => c.status === "Online").length}</strong>
                </Typography>
                {/* <Typography variant="body2" color="text.secondary">
                    Coverage Area: <strong>2.5 km²</strong>
                </Typography> */}
                <Typography variant="body2" color="text.secondary">
                    Last Updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Typography>
            </Box>
        </Card>
    );
};

export default CameraLocationsMap;