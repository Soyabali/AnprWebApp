// MapManagement.tsx
import React, { useState, useEffect } from 'react';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Tabs,
    Tab,
    Button,
    Divider,
    Switch,
    FormControlLabel,
    Alert,
    Chip,
    CircularProgress,
    IconButton
} from '@mui/material';
import {
    Explore,
    Layers,
    Settings,
    Add,
    Refresh,
    Save,
    Map as MapIcon
} from '@mui/icons-material';
import MapProviderConfig from './components/MapProviderConfig';
import MapLayersList from './components/MapLayersList';
import GeofenceManager from './components/GeofenceManager';
import MapPreview from './components/MapPreview';
import { MapConfiguration, MapLayer, Geofence } from './types/maptypes';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const MapManagement: React.FC = () => {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState(0);
    const [mapConfig, setMapConfig] = useState<MapConfiguration>({
        id: 'default-map',
        mapProvider: 'google',
        googleApiKey: '',
        mapStyle: 'roadmap',
        defaultZoom: 12,
        defaultCenter: { lat: 40.7128, lng: -74.0060 },
        enableGeofencing: true,
        enableHeatmaps: false,
        enableTraffic: false,
        layers: ['base', 'labels'],
        createdAt: new Date(),
        updatedAt: new Date()
    });

    const [layers, setLayers] = useState<MapLayer[]>([
        {
            id: 'base-layer',
            name: 'Base Map',
            type: 'tile',
            visible: true,
            opacity: 1,
            zIndex: 0
        }
    ]);

    const [geofences, setGeofences] = useState<Geofence[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const handleMapProviderChange = (provider: 'google' | 'leaflet') => {
        setMapConfig(prev => ({
            ...prev,
            mapProvider: provider,
            googleApiKey: provider === 'google' ? prev.googleApiKey : undefined
        }));
    };

    const handleGoogleApiKeySave = (apiKey: string) => {
        setMapConfig(prev => ({
            ...prev,
            googleApiKey: apiKey
        }));
    };

    const saveConfiguration = async () => {
        setIsLoading(true);
        setSaveStatus('saving');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Save to localStorage or API
            localStorage.setItem('mapConfig', JSON.stringify(mapConfig));
            localStorage.setItem('mapLayers', JSON.stringify(layers));
            localStorage.setItem('geofences', JSON.stringify(geofences));

            setSaveStatus('success');
            setTimeout(() => setSaveStatus('idle'), 3000);
        } catch (error) {
            setSaveStatus('error');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // Load saved configuration
        const savedConfig = localStorage.getItem('mapConfig');
        const savedLayers = localStorage.getItem('mapLayers');
        const savedGeofences = localStorage.getItem('geofences');

        if (savedConfig) setMapConfig(JSON.parse(savedConfig));
        if (savedLayers) setLayers(JSON.parse(savedLayers));
        if (savedGeofences) setGeofences(JSON.parse(savedGeofences));
    }, []);

    return (
        <DashboardLayout>
            <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                            onClick={() => navigate(-1)}
                            sx={{
                                background: "rgba(0, 119, 255, 0.1)",
                                "&:hover": {
                                    background: "rgba(0, 119, 255, 0.2)",
                                },
                            }}
                        >
                            <ArrowBackIcon />
                        </IconButton>

                        <Box>
                            <Typography variant="h5" fontWeight={700}>
                                Map Management
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Card sx={{ mb: 3 }}>
                            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                                <Tabs value={activeTab} onChange={handleTabChange}>
                                    <Tab label="Map Configuration" />
                                    {/* <Tab label="Layers" /> */}
                                    {/* <Tab label="Geofences" /> */}
                                    <Tab label="Preview" />
                                </Tabs>
                            </Box>

                            <CardContent>
                                {activeTab === 0 && (
                                    <MapProviderConfig
                                        mapConfig={mapConfig}
                                        onProviderChange={handleMapProviderChange}
                                        onApiKeySave={handleGoogleApiKeySave}
                                    />
                                )}

                                {/* {activeTab === 1 && (
                                    <MapLayersList
                                        layers={layers}
                                        onLayersChange={setLayers}
                                        mapProvider={mapConfig.mapProvider}
                                    />
                                )}

                                {activeTab === 2 && (
                                    <GeofenceManager
                                        geofences={geofences}
                                        onGeofencesChange={setGeofences}
                                    />
                                )} */}

                                {activeTab === 1&& (
                                    <MapPreview
                                        mapConfig={mapConfig}
                                        layers={layers}
                                        geofences={geofences}
                                    />
                                )}
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card sx={{ mb: 3 }}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Settings />
                                    Quick Actions
                                </Typography>

                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Button
                                        variant="contained"
                                        startIcon={<Save />}
                                        onClick={saveConfiguration}
                                        disabled={isLoading}
                                        fullWidth
                                    >
                                        {isLoading ? <CircularProgress size={24} /> : 'Save Configuration'}
                                    </Button>

                                    <Button
                                        variant="outlined"
                                        startIcon={<Refresh />}
                                        onClick={() => window.location.reload()}
                                        fullWidth
                                    >
                                        Refresh Map
                                    </Button>

                                    {/* <Button
                                        variant="outlined"
                                        startIcon={<Add />}
                                        fullWidth
                                    >
                                        Add New Map
                                    </Button> */}
                                </Box>

                                {saveStatus === 'success' && (
                                    <Alert severity="success" sx={{ mt: 2 }}>
                                        Configuration saved successfully!
                                    </Alert>
                                )}

                                {saveStatus === 'error' && (
                                    <Alert severity="error" sx={{ mt: 2 }}>
                                        Failed to save configuration
                                    </Alert>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Current Configuration
                                </Typography>

                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Map Provider:
                                        </Typography>
                                        <Typography variant="body2" fontWeight="medium">
                                            {mapConfig.mapProvider === 'google' ? 'Google Maps' : 'Leaflet'}
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="body2" color="text.secondary">
                                            API Key Status:
                                        </Typography>
                                        <Chip
                                            label={mapConfig.googleApiKey ? 'Configured' : 'Required'}
                                            color={mapConfig.googleApiKey ? 'success' : 'warning'}
                                            size="small"
                                        />
                                    </Box>

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Map Style:
                                        </Typography>
                                        <Typography variant="body2" fontWeight="medium">
                                            {mapConfig.mapStyle}
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Active Layers:
                                        </Typography>
                                        <Typography variant="body2" fontWeight="medium">
                                            {layers.filter(l => l.visible).length}
                                        </Typography>
                                    </Box>

                                    <Divider sx={{ my: 1 }} />

                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={mapConfig.enableGeofencing}
                                                onChange={(e) => setMapConfig(prev => ({
                                                    ...prev,
                                                    enableGeofencing: e.target.checked
                                                }))}
                                            />
                                        }
                                        label="Enable Geofencing"
                                    />

                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={mapConfig.enableHeatmaps}
                                                onChange={(e) => setMapConfig(prev => ({
                                                    ...prev,
                                                    enableHeatmaps: e.target.checked
                                                }))}
                                            />
                                        }
                                        label="Enable Heatmaps"
                                    />

                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={mapConfig.enableTraffic}
                                                onChange={(e) => setMapConfig(prev => ({
                                                    ...prev,
                                                    enableTraffic: e.target.checked
                                                }))}
                                            />
                                        }
                                        label="Show Traffic"
                                    />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
        </DashboardLayout>
    );
};

export default MapManagement;