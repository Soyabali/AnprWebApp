/** @format */

import { Box, Typography, Card, Chip, Stack } from "@mui/material";
import { Videocam, Wifi, WifiOff } from "@mui/icons-material";

// React Leaflet imports
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, Circle, useMap, } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.heat";


import { useEffect, useMemo } from "react";


import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { Camera, CameraMapProps } from "../type/dashboard";

delete (L.Icon.Default.prototype as any)._getIconUrl;


L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});


const cardSx = {
    p: 2,
    borderRadius: '5px',
    height: "100%",
    display: "flex",
    flexDirection: "column",
    background: "#ffffff",
    boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
};



/* ------------------ Leaflet tile styles ------------------ */
const TILE_STYLES = {
    roadmap: {
        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        attribution: "&copy; OpenStreetMap contributors",
    },
    satellite: {
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        attribution: "&copy; Esri",
    },
    terrain: {
        url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
        attribution: "&copy; OpenTopoMap",
    },
    dark: {
        url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        attribution: "&copy; CartoDB",
    },
    hybrid: {
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        attribution: "&copy; Esri",
    },
};

// Custom camera icons
const createCameraIcon = (status: string) => {
    return L.divIcon({
        html: `
      <div style="
        background: ${status === "online" ? "#2e7d32" : status === "warning" ? "#ed6c02" : status === "maintenance" ? '#9c27b0' : "#d32f2f"};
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
          background: ${status === "online" ? "#2e7d32" : status === "warning" ? "#ed6c02" : status === "maintenance" ? '#9c27b0' : "#d32f2f"};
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


/* ------------------ Heatmap Layer ------------------ */
const LeafletHeatmap = ({ points }: { points: [number, number][] }) => {
    const map = useMap();

    useEffect(() => {
        if (!points.length) return;

        const heat = (L as any).heatLayer(points, {
            radius: 25,
            blur: 15,
            maxZoom: 17,
        }).addTo(map);

        return () => {
            map.removeLayer(heat);
        };
    }, [map, points]);

    return null;
};




const CameraLocationsMap: React.FC<CameraMapProps> = ({
    cameraData,
    mapStyle = "roadmap",
    features,
    total
}) => {
    const zoomLevel = 12;
    const defaultCenter: [number, number] = [28.6270, 77.3730];

    const getStatusColor = (status: Camera["health_status"]) => {
        switch (status) {
            case "online": return "#2e7d32";
            case "offline": return "#d32f2f";
            case "warning": return "#ed6c02";
            case "maintenance": return "#9c27b0";
            default: return "#666";
        }
    };

    const getStatusIcon = (status: Camera["health_status"]) => {
        switch (status) {
            case "online": return <Wifi sx={{ fontSize: 15 }} />;
            case "offline": return <WifiOff sx={{ fontSize: 15 }} />;
            default: return <Wifi sx={{ fontSize: 15, }} />;
        }
    };

    const useCameraIcons = () => {
        return useMemo(() => ({
            online: createCameraIcon("online"),
            offline: createCameraIcon("offline"),
            warning: createCameraIcon("warning"),
            maintenance: createCameraIcon("maintenance"),
        }), []);
    };

    const icons = useCameraIcons();

    const statusCount = useMemo(() => {
        return cameraData.reduce(
            (acc, cam) => {
                acc[cam.health_status]++;
                return acc;
            },
            {
                online: 0,
                offline: 0,
                warning: 0,
                maintenance: 0,
            }
        );
    }, [cameraData]);

    const validCameras = useMemo(
        () =>
            cameraData.filter(
                (c) =>
                    typeof c.latitude === "number" &&
                    typeof c.longitude === "number"
            ),
        [cameraData]
    );

    const heatPoints = useMemo(
        () =>
            validCameras.map(
                (c) => [c.latitude!, c.longitude!] as [number, number]
            ),
        [validCameras]
    );

    const tile = TILE_STYLES[mapStyle] ?? TILE_STYLES.roadmap;

    const onlineCount = useMemo(
        () => cameraData.filter(c => c.health_status === "online").length,
        [cameraData]
    );

    const lastUpdated = useMemo(
        () =>
            new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),
        []
    );



    return (
        <Card sx={cardSx}>
            <Typography
                component="h2"
                sx={{
                    fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                    fontWeight: 600,
                    color: "text.primary",
                    lineHeight: 1.3,
                }}
                mb={1}
            >
                Camera Locations
            </Typography>

            {/* Legend */}
            <Stack
                direction="row"
                flexWrap="wrap"
                rowGap={1}
                columnGap={2}
                sx={{ mb: 2 }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        minWidth: "fit-content",
                    }}
                >
                    <Box
                        sx={{
                            width: { xs: 8, sm: 10 },
                            height: { xs: 8, sm: 10 },
                            borderRadius: "50%",
                            bgcolor: "#2e7d32",
                            mr: 0.75,
                            flexShrink: 0,
                        }}
                    />
                    <Typography
                        sx={{
                            fontSize: { xs: 12, sm: 13 },
                            fontWeight: 600,
                            color: "black",
                            whiteSpace: "nowrap",
                        }}
                    >
                        Online ({statusCount.online})
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        minWidth: "fit-content",
                    }}
                >
                    <Box
                        sx={{
                            width: { xs: 8, sm: 10 },
                            height: { xs: 8, sm: 10 },
                            borderRadius: "50%",
                            bgcolor: "#d32f2f",
                            mr: 0.75,
                            flexShrink: 0,
                        }}
                    />
                    <Typography
                        sx={{
                            fontSize: { xs: 12, sm: 13 },
                            fontWeight: 600,
                            color: "black",
                            whiteSpace: "nowrap",
                        }}
                    >
                        Offline ({statusCount.offline})
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        minWidth: "fit-content",
                    }}>
                    <Box
                        sx={{
                            width: { xs: 8, sm: 10 },
                            height: { xs: 8, sm: 10 },
                            borderRadius: "50%",
                            bgcolor: "#ed6c02",
                            mr: 0.75,
                            flexShrink: 0,
                        }}
                    />
                    <Typography
                        sx={{
                            fontSize: { xs: 12, sm: 13 },
                            fontWeight: 600,
                            color: "black",
                            whiteSpace: "nowrap",
                        }}>Warning ({statusCount.warning})</Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        minWidth: "fit-content",
                    }}>
                    <Box
                        sx={{
                            width: { xs: 8, sm: 10 },
                            height: { xs: 8, sm: 10 },
                            borderRadius: "50%",
                            bgcolor: "#9c27b0",
                            mr: 0.75,
                            flexShrink: 0,
                        }}
                    />
                    <Typography
                        sx={{
                            fontSize: { xs: 12, sm: 13 },
                            fontWeight: 600,
                            color: "black",
                            whiteSpace: "nowrap",
                        }}>Maintenance ({statusCount.maintenance})</Typography>
                </Box>
            </Stack>

            {/* Map Container */}
            <Box sx={{
                height: 320,
                width: "100%",
                borderRadius: '5px',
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
                    <TileLayer url={tile.url} attribution={tile.attribution} />
                    {/* Heatmap */}
                    {features?.heatmaps && <LeafletHeatmap points={heatPoints} />}

                    {/* Geofencing */}
                    {features?.geofencing &&
                        validCameras.map((cam) => (
                            <Circle
                                key={`geo-${cam.id}`}
                                center={[cam.latitude!, cam.longitude!]}
                                radius={200}
                                pathOptions={{
                                    color: "#0077ff",
                                    fillColor: "#0077ff",
                                    fillOpacity: 0.2,
                                }}
                            />
                        ))}


                    {/* Add camera markers */}
                    {cameraData.map((camera) => (
                        <Marker
                            key={camera.id}
                            position={[
                                camera.latitude ?? 28.6270,
                                camera.longitude ?? 77.3730,
                            ]}
                            icon={icons[camera.health_status]}
                        >
                            <Popup>
                                <Box sx={{ p: '1px', minWidth: 200, }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                                        <Videocam sx={{ mr: 1, color: getStatusColor(camera.health_status) }} />
                                        <Typography variant="subtitle1" fontSize="1rem" fontWeight={600}>
                                            {camera.camera_id}
                                        </Typography>
                                    </Box>

                                    <Stack spacing={1}>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" fontSize="0.9rem" fontWeight="600" sx={{ minWidth: 80, color: '#000' }}>Camera ID-:</Typography>
                                            <Typography variant="caption" fontWeight={700} fontSize="0.9rem" sx={{ ml: 1, color: "black" }}>{camera.camera_id}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" fontSize="0.9rem" fontWeight="600" sx={{ minWidth: 80, color: '#000' }}>Location-:</Typography>
                                            <Typography variant="caption" fontWeight={700} fontSize="0.9rem" sx={{ ml: 1, color: "black" }}>{camera.location.location_name}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" fontSize="0.9rem" fontWeight="600" sx={{ minWidth: 80, color: '#000' }}>Site-:</Typography>
                                            <Typography variant="caption" fontWeight={700} fontSize="0.9rem" sx={{ ml: 1, color: "black" }}>{camera.site.site_name}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Typography variant="caption" fontSize="0.9rem" fontWeight="600" sx={{ minWidth: 80, color: '#000' }}>Status-:</Typography>
                                            <Chip
                                                label={camera.health_status}
                                                size="small"
                                                icon={getStatusIcon(camera.health_status)}
                                                sx={{
                                                    height: 20,
                                                    fontSize: '0.9rem',
                                                    bgcolor: getStatusColor(camera.health_status) + '20',
                                                    color: getStatusColor(camera.health_status),
                                                    border: `1px solid ${getStatusColor(camera.health_status)}40`,
                                                }}
                                            />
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
            <Box
                sx={{
                    mt: 1.5,
                    pt: 1,
                    borderTop: "1px solid rgba(0,0,0,0.08)",
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    gap: { xs: 0.5, sm: 2 },
                }}
            >
                <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                    Total Cameras:&nbsp;
                    <Box component="span" sx={{ fontWeight: 600, color: "text.primary" }}>
                        {total}
                    </Box>
                </Typography>

                <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                    Online:&nbsp;
                    <Box component="span" sx={{ fontWeight: 600, color: "#2e7d32" }}>
                        {onlineCount}
                    </Box>
                </Typography>

                <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                    Last Updated:&nbsp;
                    <Box component="span" sx={{ fontWeight: 500 }}>
                        {lastUpdated}
                    </Box>
                </Typography>
            </Box>

        </Card>
    );
};

export default CameraLocationsMap;