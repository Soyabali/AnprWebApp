// components/MapPreview.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
    Box,
    Typography,
    Paper,
    Button,
    Alert,
    CircularProgress,
    Grid,
    Chip,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Slider,
} from "@mui/material";
import {
    Refresh,
    ZoomIn,
    ZoomOut,
    MyLocation,
    Layers,
} from "@mui/icons-material";

import {
    GoogleMap,
    LoadScript,
    TrafficLayer,
} from "@react-google-maps/api";

import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { MapConfiguration } from "../types/maptypes";

interface MapPreviewProps {
    mapConfig: MapConfiguration;
    onMapStyleChange: (style: MapConfiguration["map_style"]) => void;
}

const MapPreview: React.FC<MapPreviewProps> = ({
    mapConfig,
    onMapStyleChange,
}) => {
    const [zoom, setZoom] = useState(mapConfig.defaultZoom);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setZoom(mapConfig.defaultZoom);
    }, [mapConfig.defaultZoom]);

    useEffect(() => {
        const t = setTimeout(() => setIsLoading(false), 600);
        return () => clearTimeout(t);
    }, [mapConfig]);

    const center = useMemo(
        () => ({
            lat: mapConfig.defaultCenter.lat,
            lng: mapConfig.defaultCenter.lng,
        }),
        [mapConfig.defaultCenter]
    );

    const leafletTileUrl = useMemo(() => {
        switch (mapConfig.map_style) {
            case "satellite":
                return "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
            case "terrain":
                return "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png";
            case "dark":
                return "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
            case "hybrid":
                return "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
            default:
                return "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
        }
    }, [mapConfig.map_style]);

    const handleReset = () => {
        setZoom(mapConfig.defaultZoom);
        onMapStyleChange(mapConfig.map_style);
    };

    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 2,
                }}
            >
                <Typography component="h2"
                    sx={{
                        fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                        fontWeight: 600,
                        color: "text.primary",
                        lineHeight: 1.3,
                    }}>Map Preview</Typography>

                <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={handleReset}
                    sx={{ borderRadius: '5px', fontSize: '13px' }}
                >
                    Reset
                </Button>
            </Box>

            <Grid container spacing={3}>
                {/* MAP */}
                <Grid size={{ xs: 12, md: 9 }}>
                    <Paper sx={{ height: 500, position: "relative" }}>
                        {isLoading ? (
                            <Box
                                sx={{
                                    height: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexDirection: "column",
                                }}
                            >
                                <CircularProgress />
                                <Typography sx={{ mt: 2 }}>
                                    Loading map preview…
                                </Typography>
                            </Box>
                        ) : mapConfig.map_provider === "google" &&
                            !mapConfig.api_key ? (
                            <Alert severity="error" sx={{ m: 2 }}>
                                Google Maps API key is required.
                            </Alert>
                        ) : (
                            <>
                                {/* GOOGLE MAP */}
                                {mapConfig.map_provider === "google" && (
                                    <LoadScript googleMapsApiKey={mapConfig.api_key || ""}>
                                        <GoogleMap
                                            mapContainerStyle={{
                                                width: "100%",
                                                height: "100%",
                                            }}
                                            center={center}
                                            zoom={zoom}
                                            mapTypeId={mapConfig.map_style}
                                            options={{
                                                fullscreenControl: false,
                                                mapTypeControl: false,
                                                streetViewControl: false,
                                            }}
                                        >
                                            {mapConfig.features.traffic && <TrafficLayer />}
                                        </GoogleMap>
                                    </LoadScript>
                                )}

                                {/* LEAFLET MAP */}
                                {mapConfig.map_provider === "leaflet" && (
                                    <MapContainer
                                        center={[center.lat, center.lng]}
                                        zoom={zoom}
                                        style={{ height: "100%", width: "100%" }}
                                    >
                                        <TileLayer url={leafletTileUrl} />
                                    </MapContainer>
                                )}

                                {/* MAP CONTROLS */}
                                <Box
                                    sx={{
                                        position: "absolute",
                                        top: 16,
                                        right: 16,
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 1,
                                    }}
                                >
                                    <Paper sx={{ p: 1 }}>
                                        <Button
                                            size="small"
                                            onClick={() => setZoom((z) => Math.min(z + 1, 20))}
                                            startIcon={<ZoomIn />}
                                        >
                                            Zoom In
                                        </Button>
                                        <Button
                                            size="small"
                                            onClick={() => setZoom((z) => Math.max(z - 1, 1))}
                                            startIcon={<ZoomOut />}
                                        >
                                            Zoom Out
                                        </Button>
                                        <Button size="small" startIcon={<MyLocation />}>
                                            Center
                                        </Button>
                                    </Paper>
                                </Box>
                            </>
                        )}
                    </Paper>
                </Grid>

                {/* SETTINGS */}
                <Grid size={{ xs: 12, md: 3 }}>
                    <Paper sx={{ p: 1, height: 500, borderRadius: '5px', border: "1px solid #3BC1A8" }}>
                        <Typography component="h2"
                            sx={{
                                fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1rem" },
                                fontWeight: 600,
                                color: "text.primary",
                                lineHeight: 1.3,
                            }}>Preview Settings</Typography>

                        <Box sx={{ mt: 2 }}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Map Style</InputLabel>
                                <Select
                                    value={mapConfig.map_style}
                                    label="Map Style"
                                    onChange={(e) =>
                                        onMapStyleChange(
                                            e.target.value as MapConfiguration["map_style"]
                                        )
                                    }
                                    sx={{ borderRadius: '5px', fontSize:'13px' }}
                                >
                                    <MenuItem value="roadmap">Roadmap</MenuItem>
                                    <MenuItem value="satellite">Satellite</MenuItem>
                                    <MenuItem value="hybrid">Hybrid</MenuItem>
                                    <MenuItem value="terrain">Terrain</MenuItem>
                                    {mapConfig.map_provider === 'leaflet' &&
                                        <MenuItem value="dark">Dark</MenuItem>}
                                </Select>
                            </FormControl>
                        </Box>

                        <Box sx={{ mt: 2 }}>
                            <Typography gutterBottom sx={{fontSize:'15px'}}>Zoom: {zoom}</Typography>
                            <Slider
                                min={1}
                                max={20}
                                value={zoom}
                                onChange={(_, v) => setZoom(v as number)}
                                valueLabelDisplay="auto"
                            />
                        </Box>

                        <Box sx={{ mt: 3 }}>
                            <Typography gutterBottom sx={{fontSize:'15px'}}>Features</Typography>
                            {["traffic", "heatmaps", "geofencing"].map((f) => (
                                <Chip
                                    key={f}
                                    icon={<Layers />}
                                    label={`${f}: ${mapConfig.features[f as keyof typeof mapConfig.features]
                                        ? "On"
                                        : "Off"
                                        }`}
                                    color={
                                        mapConfig.features[f as keyof typeof mapConfig.features]
                                            ? "primary"
                                            : "default"
                                    }
                                    size="small"
                                    sx={{ mb: 1, ml: 1 }}
                                />
                            ))}
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            <Alert severity="info" sx={{ mt: 2 }}>
                This preview reflects the selected provider, style, zoom, and enabled
                features.
            </Alert>
        </Box>
    );
};

export default MapPreview;
