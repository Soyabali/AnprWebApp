// components/MapProviderConfig.tsx
import React, { useEffect, useState } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Alert,
    Grid,
    Paper,
    IconButton,
    InputAdornment,
    Divider
} from '@mui/material';
import {
    Visibility,
    VisibilityOff,
    Key,
    Info,
    Google,
    Map as MapIcon,
    Save
} from '@mui/icons-material';
import { MapConfiguration } from '../types/maptypes';

interface MapProviderConfigProps {
    mapConfig: MapConfiguration;
    onProviderChange: (provider: 'google' | 'leaflet') => void;
    onApiKeySave: (apiKey: string) => void;
}

const MapProviderConfig: React.FC<MapProviderConfigProps> = ({
    mapConfig,
    onProviderChange,
    onApiKeySave
}) => {
    const [showApiKey, setShowApiKey] = useState(false);
    const [apiKey, setApiKey] = useState(mapConfig.api_key || '');
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

    // 🔥 IMPORTANT FIX
    useEffect(() => {
        setApiKey(mapConfig.api_key || '');
    }, [mapConfig.api_key]);

    const handleSaveApiKey = async () => {
        if (!apiKey.trim()) {
            setSaveStatus('error');
            return;
        }

        setIsSaving(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            onApiKeySave(apiKey);
            setSaveStatus('success');
            setTimeout(() => setSaveStatus('idle'), 3000);
        } catch (error) {
            setSaveStatus('error');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Box>
            <Typography component="h2"
                sx={{
                    fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1rem" },
                    fontWeight: 600,
                    color: "text.primary",
                    lineHeight: 1.3,
                    mb: "10px"
                }}>
                Select Map Provider
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Card
                        sx={{
                            border: mapConfig.map_provider === 'google' ? '2px solid #4285F4' : '1px solid #e0e0e0',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            '&:hover': {
                                boxShadow: 6,
                                borderColor: '#4285F4'
                            }
                        }}
                        onClick={() => onProviderChange('google')}
                    >
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Google sx={{ fontSize: 30, color: '#4285F4', mr: 2 }} />
                                <Box>
                                    <Typography variant="h6" sx={{ fontSize: "18px" }}>Google Maps</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: "15px" }}>
                                        High-quality satellite & street maps
                                    </Typography>
                                </Box>
                            </Box>

                            <Typography variant="body2" paragraph sx={{ fontSize: "14px" }}>
                                • High-resolution satellite imagery
                                • Street View integration
                                • Real-time traffic data
                                • Advanced geocoding
                                • Requires API key
                            </Typography>

                            {mapConfig.map_provider === 'google' && (
                                <Alert severity="info" sx={{ mt: 2 }}>
                                    Selected as primary map provider
                                </Alert>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Card
                        sx={{
                            border: mapConfig.map_provider === 'leaflet' ? '2px solid #1EB300' : '1px solid #e0e0e0',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            '&:hover': {
                                boxShadow: 6,
                                borderColor: '#1EB300'
                            }
                        }}
                        onClick={() => onProviderChange('leaflet')}
                    >
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <MapIcon sx={{ fontSize: 30, color: '#1EB300', mr: 2 }} />
                                <Box>
                                    <Typography variant="h6" sx={{ fontSize: "18px" }}>Leaflet/OpenStreetMap</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: "15px" }}>
                                        Open-source mapping solution
                                    </Typography>
                                </Box>
                            </Box>

                            <Typography variant="body2" paragraph sx={{ fontSize: "14px" }}>
                                • Completely free & open-source
                                • No API key required
                                • Extensive plugin ecosystem
                                • Custom tile layers
                                • Lightweight
                            </Typography>

                            {mapConfig.map_provider === 'leaflet' && (
                                <Alert severity="info" sx={{ mt: 2 }}>
                                    Selected as primary map provider
                                </Alert>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {mapConfig.map_provider === 'google' && (
                <Box sx={{ mt: 2 }}>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: "18px" }}>
                        <Key />
                        Google Maps API Configuration
                    </Typography>

                    <Alert severity="warning" sx={{ mb: 3 }}>
                        Google Maps requires a valid API key. Make sure you have enabled the Maps JavaScript API in your Google Cloud Console.
                    </Alert>

                    <Paper sx={{ p: 3, bgcolor: 'background.default' }}>
                        <TextField
                            fullWidth
                            label="Google Maps API Key"
                            type={showApiKey ? 'text' : 'password'}
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="Enter your Google Maps API key"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Key />
                                    </InputAdornment>

                                ),
                                sx: {
                                    borderRadius: "5px"
                                },
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowApiKey(!showApiKey)}
                                            edge="end"
                                        >
                                            {showApiKey ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            helperText={
                                <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Info fontSize="small" />
                                    Keep your API key secure. Never expose it in client-side code in production.
                                </Box>
                            }
                            sx={{ mb: 2 }}
                        />

                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Button
                                variant="contained"
                                onClick={handleSaveApiKey}
                                disabled={isSaving || !apiKey.trim()}
                                startIcon={<Save />}
                                sx={{fontSize:"13px"}}
                            >
                                {isSaving ? 'Saving...' : 'Save API Key'}
                            </Button>

                            <Button
                                variant="outlined"
                                href="https://console.cloud.google.com/google/maps-apis"
                                target="_blank"
                                rel="noopener noreferrer"
                                 sx={{fontSize:"13px"}}
                            >
                                Get API Key
                            </Button>

                            <Button
                                variant="outlined"
                                href="https://developers.google.com/maps/documentation/javascript/get-api-key"
                                target="_blank"
                                rel="noopener noreferrer"
                                 sx={{fontSize:"13px"}}
                            >
                                Documentation
                            </Button>
                        </Box>

                        {saveStatus === 'success' && (
                            <Alert severity="success" sx={{ mt: 2 }}>
                                API key saved successfully!
                            </Alert>
                        )}

                        {saveStatus === 'error' && (
                            <Alert severity="error" sx={{ mt: 2 }}>
                                Please enter a valid API key
                            </Alert>
                        )}

                        {mapConfig.api_key && (
                            <Alert severity="info" sx={{ mt: 2 }}>
                                API key is configured and ready to use
                            </Alert>
                        )}
                    </Paper>
                </Box>
            )}

            {mapConfig.map_provider === 'leaflet' && (
                <Box sx={{ mt: 4 }}>
                    <Divider sx={{ mb: 3 }} />

                    <Alert severity="info">
                        Leaflet uses OpenStreetMap data by default. No API key is required, but consider adding a tile layer provider for better performance.
                    </Alert>
                </Box>
            )}
        </Box>
    );
};

export default MapProviderConfig;