// components/MapPreview.tsx
import React, { useState, useEffect } from 'react';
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
    SelectChangeEvent
} from '@mui/material';
import {
    Refresh,
    ZoomIn,
    ZoomOut,
    MyLocation,
    Layers,
    Satellite,
    Terrain,
    Map as MapIcon
} from '@mui/icons-material';
import { MapConfiguration, MapLayer, Geofence } from '../types/maptypes';

interface MapPreviewProps {
    mapConfig: MapConfiguration;
    layers: MapLayer[];
    geofences: Geofence[];
}

const MapPreview: React.FC<MapPreviewProps> = ({
    mapConfig,
    layers,
    geofences
}) => {
    const [zoom, setZoom] = useState(mapConfig.defaultZoom);
    const [mapStyle, setMapStyle] = useState(mapConfig.mapStyle);
    const [isLoading, setIsLoading] = useState(true);
    const [previewError, setPreviewError] = useState<string | null>(null);

    useEffect(() => {
        // Simulate map loading
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
            if (mapConfig.mapProvider === 'google' && !mapConfig.googleApiKey) {
                setPreviewError('Google Maps API key is required. Please configure it in the Map Configuration tab.');
            } else {
                setPreviewError(null);
            }
        }, 1000);
        
        return () => clearTimeout(timer);
    }, [mapConfig]);

    const handleZoomIn = () => setZoom(prev => Math.min(prev + 1, 20));
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 1, 1));
    const handleReset = () => {
        setZoom(mapConfig.defaultZoom);
        setMapStyle(mapConfig.mapStyle);
    };

    const getMapStyleName = (style: string) => {
        switch (style) {
            case 'roadmap': return 'Road Map';
            case 'satellite': return 'Satellite';
            case 'hybrid': return 'Hybrid';
            case 'terrain': return 'Terrain';
            default: return style;
        }
    };

    const getMapStyleIcon = (style: string) => {
        switch (style) {
            case 'roadmap': return <MapIcon />;
            case 'satellite': return <Satellite />;
            case 'terrain': return <Terrain />;
            default: return <Layers />;
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">
                    Map Preview
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={handleReset}
                    >
                        Reset View
                    </Button>
                </Box>
            </Box>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 9 }}>
                    <Paper 
                        sx={{ 
                            height: '500px', 
                            position: 'relative',
                            overflow: 'hidden',
                            bgcolor: '#e0e0e0'
                        }}
                    >
                        {isLoading ? (
                            <Box sx={{ 
                                display: 'flex', 
                                flexDirection: 'column',
                                alignItems: 'center', 
                                justifyContent: 'center',
                                height: '100%'
                            }}>
                                <CircularProgress size={60} />
                                <Typography variant="body2" sx={{ mt: 2 }}>
                                    Loading map preview...
                                </Typography>
                            </Box>
                        ) : previewError ? (
                            <Box sx={{ 
                                display: 'flex', 
                                flexDirection: 'column',
                                alignItems: 'center', 
                                justifyContent: 'center',
                                height: '100%',
                                p: 3
                            }}>
                                <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
                                    {previewError}
                                </Alert>
                                <Button
                                    variant="contained"
                                    href="#map-configuration"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        // document.querySelector('[role="tab"][data-index="0"]')?.click();
                                    }}
                                >
                                    Configure API Key
                                </Button>
                            </Box>
                        ) : (
                            <>
                                {/* Map Preview Content */}
                                <Box sx={{ 
                                    position: 'absolute', 
                                    top: 0, 
                                    left: 0, 
                                    right: 0, 
                                    bottom: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Box sx={{ 
                                        bgcolor: 'white',
                                        borderRadius: 2,
                                        p: 4,
                                        boxShadow: 3,
                                        textAlign: 'center'
                                    }}>
                                        <MapIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
                                        <Typography variant="h5" gutterBottom>
                                            {mapConfig.mapProvider === 'google' ? 'Google Maps' : 'Leaflet Map'}
                                        </Typography>
                                        <Typography variant="body1" color="text.secondary" paragraph>
                                            Interactive Map Preview
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Zoom: {zoom} | Style: {getMapStyleName(mapStyle)}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Center: {mapConfig.defaultCenter.lat.toFixed(4)}, {mapConfig.defaultCenter.lng.toFixed(4)}
                                        </Typography>
                                    </Box>
                                </Box>
                                
                                {/* Map Controls */}
                                <Box sx={{ 
                                    position: 'absolute', 
                                    top: 16, 
                                    right: 16,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 1
                                }}>
                                    <Paper sx={{ p: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            onClick={handleZoomIn}
                                            startIcon={<ZoomIn />}
                                        >
                                            Zoom In
                                        </Button>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            onClick={handleZoomOut}
                                            startIcon={<ZoomOut />}
                                        >
                                            Zoom Out
                                        </Button>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            startIcon={<MyLocation />}
                                        >
                                            My Location
                                        </Button>
                                    </Paper>
                                </Box>
                                
                                {/* Layer Indicators */}
                                {/* <Box sx={{ position: 'absolute', bottom: 16, left: 16 }}>
                                    <Paper sx={{ p: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Active Layers:
                                        </Typography>
                                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                            {layers
                                                .filter(layer => layer.visible)
                                                .map(layer => (
                                                    <Chip
                                                        key={layer.id}
                                                        label={layer.name}
                                                        size="small"
                                                        variant="outlined"
                                                    />
                                                ))}
                                        </Box>
                                    </Paper>
                                </Box> */}
                                
                                {/* Geofence Indicators */}
                                {/* {geofences.length > 0 && (
                                    <Box sx={{ position: 'absolute', bottom: 16, right: 16 }}>
                                        <Paper sx={{ p: 2 }}>
                                            <Typography variant="subtitle2" gutterBottom>
                                                Geofences: {geofences.length}
                                            </Typography>
                                            <Box sx={{ display: 'flex', gap: 1 }}>
                                                {geofences.slice(0, 3).map(g => (
                                                    <Box
                                                        key={g.id}
                                                        sx={{
                                                            width: 20,
                                                            height: 20,
                                                            borderRadius: '50%',
                                                            backgroundColor: g.color,
                                                            border: '2px solid white',
                                                            boxShadow: 1
                                                        }}
                                                        title={g.name}
                                                    />
                                                ))}
                                                {geofences.length > 3 && (
                                                    <Chip
                                                        label={`+${geofences.length - 3}`}
                                                        size="small"
                                                    />
                                                )}
                                            </Box>
                                        </Paper>
                                    </Box>
                                )} */}
                            </>
                        )}
                    </Paper>
                </Grid>
                
                <Grid size={{ xs: 12, md: 3 }}>
                    <Paper sx={{ p: 3, height: '500px', overflow: 'auto' }}>
                        <Typography variant="h6" gutterBottom>
                            Preview Settings
                        </Typography>
                        
                        <Box sx={{ mb: 3 }}>
                            <Typography gutterBottom>
                                Map Style
                            </Typography>
                            <FormControl fullWidth size="small">
                                <InputLabel>Style</InputLabel>
                                <Select
                                    value={mapStyle}
                                    label="Style"
                                    onChange={(e: SelectChangeEvent) => setMapStyle(e.target.value as any)}
                                >
                                    <MenuItem value="roadmap">Road Map</MenuItem>
                                    <MenuItem value="satellite">Satellite</MenuItem>
                                    <MenuItem value="hybrid">Hybrid</MenuItem>
                                    <MenuItem value="terrain">Terrain</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                        
                        <Box sx={{ mb: 3 }}>
                            <Typography gutterBottom>
                                Zoom Level: {zoom}
                            </Typography>
                            <Slider
                                value={zoom}
                                onChange={(_, value) => setZoom(value as number)}
                                min={1}
                                max={20}
                                marks
                                valueLabelDisplay="auto"
                            />
                        </Box>
                        
                        <Box sx={{ mb: 3 }}>
                            <Typography gutterBottom>
                                Map Features
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Chip
                                    icon={mapConfig.enableTraffic ? <Layers /> : undefined}
                                    label={`Traffic: ${mapConfig.enableTraffic ? 'On' : 'Off'}`}
                                    color={mapConfig.enableTraffic ? 'primary' : 'default'}
                                    variant="outlined"
                                    size="small"
                                />
                                <Chip
                                    icon={mapConfig.enableHeatmaps ? <Layers /> : undefined}
                                    label={`Heatmaps: ${mapConfig.enableHeatmaps ? 'On' : 'Off'}`}
                                    color={mapConfig.enableHeatmaps ? 'primary' : 'default'}
                                    variant="outlined"
                                    size="small"
                                />
                                <Chip
                                    icon={mapConfig.enableGeofencing ? <Layers /> : undefined}
                                    label={`Geofencing: ${mapConfig.enableGeofencing ? 'On' : 'Off'}`}
                                    color={mapConfig.enableGeofencing ? 'primary' : 'default'}
                                    variant="outlined"
                                    size="small"
                                />
                            </Box>
                        </Box>
                        
                        {/* <Box>
                            <Typography gutterBottom>
                                Active Layers ({layers.filter(l => l.visible).length})
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, maxHeight: '200px', overflow: 'auto' }}>
                                {layers
                                    .filter(layer => layer.visible)
                                    .map(layer => (
                                        <Box
                                            key={layer.id}
                                            sx={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                p: 1,
                                                bgcolor: 'action.hover',
                                                borderRadius: 1
                                            }}
                                        >
                                            <Typography variant="body2">
                                                {layer.name}
                                            </Typography>
                                            <Chip
                                                label={`${Math.round(layer.opacity * 100)}%`}
                                                size="small"
                                            />
                                        </Box>
                                    ))}
                            </Box>
                        </Box> */}
                    </Paper>
                </Grid>
            </Grid>
            
            <Alert severity="info" sx={{ mt: 3 }}>
                This is a static preview. In production, this would show an actual interactive map using {mapConfig.mapProvider === 'google' ? 'Google Maps JavaScript API' : 'Leaflet.js'}.
            </Alert>
        </Box>
    );
};

export default MapPreview;