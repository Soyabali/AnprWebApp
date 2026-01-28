// MapManagement.tsx
import React, { useEffect, useState } from 'react';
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
    Settings,
    Refresh,
    Save,
} from '@mui/icons-material';
import MapProviderConfig from './components/MapProviderConfig';
import MapPreview from './components/MapPreview';
import { MapConfiguration } from './types/maptypes';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { getApi, postApi, putApi } from '../../../Repository/Api';
import endPoints from '../../../Repository/apiConfig';

// MapManagement.tsx (TOP of file, after imports)

const DEFAULT_MAP_CONFIG: MapConfiguration = {
    id: 'default-map',
    map_provider: 'google',
    api_key: '',
    map_style: 'roadmap',
    defaultZoom: 12,
    defaultCenter: { lat: 28.6270, lng: 77.3730 },
    features: {
        geofencing: false,
        heatmaps: false,
        traffic: false,
    },
    createdAt: new Date(),
    updatedAt: new Date(),
};

const MapManagement: React.FC = () => {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState(0);
    const [mapConfig, setMapConfig] = useState<MapConfiguration>(DEFAULT_MAP_CONFIG);
    const [isNewConfig, setIsNewConfig] = useState(false);



    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [loading, setLoading] = useState(false);


    const fetchMapConfig = async () => {
        await getApi<MapConfiguration | null>(
            endPoints.getMapConfig,
            {
                setLoading,
                useAuth: true,
                errorMsg: "Failed to fetch map configuration",
                additionalFunctions: [
                    (res) => {
                        if (!res) {
                            setIsNewConfig(true);
                            setMapConfig(DEFAULT_MAP_CONFIG);
                            return;
                        }
                        setIsNewConfig(false);
                        setMapConfig({
                            ...DEFAULT_MAP_CONFIG,
                            ...res,
                            features: {
                                ...DEFAULT_MAP_CONFIG.features,
                                ...res.features,
                            },
                        });
                    },
                ],
            }
        );
    };

    useEffect(() => {
        fetchMapConfig();
    }, []);




    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const handleMapProviderChange = (provider: 'google' | 'leaflet') => {
        setMapConfig(prev => ({
            ...prev,
            map_provider: provider,
            // api_key: provider === 'google' ? prev.api_key : '',
        }));
    };

    const handleGoogleApiKeySave = (apiKey: string) => {
        setMapConfig(prev => ({
            ...prev,
            api_key: apiKey
        }));
    };


    const saveConfiguration = async () => {
        const payload: Partial<MapConfiguration> = {
            map_provider: mapConfig.map_provider,
            map_style: mapConfig.map_style,
            api_key: mapConfig.api_key,
            features: {
                geofencing: mapConfig.features.geofencing,
                heatmaps: mapConfig.features.heatmaps,
                traffic: mapConfig.features.traffic,
            },
        };
        isNewConfig ?
            await postApi<MapConfiguration>(
                endPoints.createmapconfig,
                payload,
                {
                    setLoading,
                    useAuth: true,
                    successMsg: isNewConfig
                        ? "Map configuration created successfully"
                        : "Map configuration updated successfully",
                    errorMsg: "Failed to update map config",
                }
            )
            :
            await putApi<MapConfiguration>(
                endPoints.updatemapconfig,
                payload,
                {
                    setLoading,
                    useAuth: true,
                    successMsg: isNewConfig
                        ? "Map configuration created successfully"
                        : "Map configuration updated successfully",
                    errorMsg: "Failed to update map config",
                }
            )
        setSaveStatus('success');
        setIsNewConfig(false);
        fetchMapConfig();
    };


    {
        isNewConfig && (
            <Alert severity="info" sx={{ mb: 2 }}>
                No map configuration found. Please configure and save a new map setup.
            </Alert>
        )
    }



    return (
        <DashboardLayout>
            <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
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
                            <ArrowBackIcon sx={{ fontSize: "20px" }} />
                        </IconButton>

                        <Box>
                            <Typography component="h2"
                                sx={{
                                    fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                                    fontWeight: 600,
                                    color: "text.primary",
                                    lineHeight: 1.3,
                                }}>
                                Map Management
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Card
                            sx={{
                                p: 0,
                                borderRadius: '5px',
                                height: "100%",
                                background: "#ffffff",
                                display: "flex",
                                flexDirection: "column",
                                boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
                            }}
                        >
                            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                                <Tabs value={activeTab} onChange={handleTabChange}>
                                    <Tab label="Map Configuration" sx={{ fontSize: "14px", fontWeight: "600" }} />
                                    <Tab
                                        label="Preview"
                                        sx={{ fontSize: "14px", fontWeight: "600" }}
                                        disabled={mapConfig.map_provider === 'google' && !mapConfig.api_key}
                                    />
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
                                {activeTab === 1 && (
                                    <MapPreview
                                        mapConfig={mapConfig}
                                        onMapStyleChange={(style) =>
                                            setMapConfig((prev) => ({
                                                ...prev,
                                                map_style: style,
                                            }))
                                        }
                                    />
                                )}
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card sx={{
                            p: 0,
                            borderRadius: '5px',
                            background: "#ffffff",
                            display: "flex",
                            flexDirection: "column",
                            boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
                            mb: "1rem"
                        }}>
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    gutterBottom
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                                        fontWeight: 600,
                                        color: "text.primary",
                                        lineHeight: 1.3,
                                        mb: "1rem"
                                    }}
                                >
                                    <Settings />
                                    Quick Actions
                                </Typography>

                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Button
                                        variant="contained"
                                        startIcon={<Save />}
                                        onClick={saveConfiguration}
                                        disabled={loading}
                                        fullWidth
                                        sx={{ borderRadius: "5px", fontSize: '13px', boxShadow: "none"  }}
                                    >
                                        {loading ? <CircularProgress size={24} /> : 'Save Configuration'}
                                    </Button>

                                    <Button
                                        variant="outlined"
                                        startIcon={<Refresh />}
                                        onClick={() => window.location.reload()}
                                        fullWidth
                                        sx={{ borderRadius: "5px", fontSize: '13px', boxShadow: "none"  }}
                                    >
                                        Refresh Map
                                    </Button>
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

                        <Card sx={{
                            p: 0,
                            borderRadius: '5px',
                            background: "#ffffff",
                            display: "flex",
                            flexDirection: "column",
                            boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
                        }}>
                            <CardContent>
                                <Typography component="h2"
                                    sx={{
                                        fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                                        fontWeight: 600,
                                        color: "text.primary",
                                        lineHeight: 1.3,
                                        mb: "1rem"
                                    }}>
                                    Current Configuration
                                </Typography>

                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Map Provider:
                                        </Typography>
                                        <Typography variant="body2" fontWeight="medium">
                                            {mapConfig.map_provider === 'google' ? 'Google Maps' : 'Leaflet'}
                                        </Typography>
                                    </Box>
                                    {mapConfig.map_provider === 'google' &&
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Typography variant="body2" color="text.secondary">
                                                API Key Status:
                                            </Typography>
                                            <Chip
                                                label={mapConfig.api_key ? 'Configured' : 'Required'}
                                                color={mapConfig.api_key ? 'success' : 'warning'}
                                                size="small"
                                            />
                                        </Box>
                                    }
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Map Style:
                                        </Typography>
                                        <Typography variant="body2" fontWeight="medium">
                                            {mapConfig.map_style}
                                        </Typography>
                                    </Box>

                                    <Divider sx={{ my: 1 }} />

                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={mapConfig.features.geofencing}
                                                onChange={(e) =>
                                                    setMapConfig(prev => ({
                                                        ...prev,
                                                        features: {
                                                            ...prev.features,
                                                            geofencing: e.target.checked,
                                                        },
                                                    }))
                                                }
                                            />
                                        }
                                        label="Enable Geofencing"
                                    />

                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={mapConfig.features.heatmaps}
                                                onChange={(e) =>
                                                    setMapConfig(prev => ({
                                                        ...prev,
                                                        features: {
                                                            ...prev.features,
                                                            heatmaps: e.target.checked,
                                                        },
                                                    }))
                                                }
                                            />
                                        }
                                        label="Enable Heatmaps"
                                    />

                                    {mapConfig.map_provider === 'google' &&
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={mapConfig.features.traffic}
                                                    onChange={(e) =>
                                                        setMapConfig(prev => ({
                                                            ...prev,
                                                            features: {
                                                                ...prev.features,
                                                                traffic: e.target.checked,
                                                            },
                                                        }))
                                                    }
                                                />
                                            }
                                            label="Show Traffic"
                                        />
                                    }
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