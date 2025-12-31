// components/GeofenceManager.tsx
import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    CardActions,
    IconButton,
    Chip,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    SelectChangeEvent,
    Switch,
    FormControlLabel,
    Divider,
    Alert,
    CircularProgress
} from '@mui/material';
import {
    Add,
    Edit,
    Delete,
    LocationOn,
    Circle,
    Square,
    Polyline,
    Notifications,
    ColorLens
} from '@mui/icons-material';
import { ChromePicker } from 'react-color';
import { Geofence } from '../types/maptypes';

interface GeofenceManagerProps {
    geofences: Geofence[];
    onGeofencesChange: (geofences: Geofence[]) => void;
}

const GeofenceManager: React.FC<GeofenceManagerProps> = ({
    geofences,
    onGeofencesChange
}) => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingGeofence, setEditingGeofence] = useState<Geofence | null>(null);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [newGeofence, setNewGeofence] = useState<Partial<Geofence>>({
        name: '',
        type: 'circle',
        color: '#3f51b5',
        fillOpacity: 0.3,
        metadata: {
            description: '',
            alertType: 'entry',
            notificationEnabled: true
        }
    });

    const handleAddGeofence = () => {
        if (!newGeofence.name) return;
        
        const geofence: Geofence = {
            id: `geofence-${Date.now()}`,
            name: newGeofence.name!,
            type: newGeofence.type || 'circle',
            coordinates: newGeofence.coordinates || [],
            radius: newGeofence.radius || 1000,
            color: newGeofence.color || '#3f51b5',
            fillOpacity: newGeofence.fillOpacity || 0.3,
            metadata: {
                description: newGeofence.metadata?.description || '',
                alertType: newGeofence.metadata?.alertType || 'entry',
                notificationEnabled: newGeofence.metadata?.notificationEnabled !== false
            }
        };
        
        onGeofencesChange([...geofences, geofence]);
        setNewGeofence({
            name: '',
            type: 'circle',
            color: '#3f51b5',
            fillOpacity: 0.3,
            metadata: {
                description: '',
                alertType: 'entry',
                notificationEnabled: true
            }
        });
        setIsDialogOpen(false);
    };

    const handleDeleteGeofence = (id: string) => {
        onGeofencesChange(geofences.filter(g => g.id !== id));
    };

    const getGeofenceIcon = (type: Geofence['type']) => {
        switch (type) {
            case 'circle': return <Circle />;
            case 'polygon': return <Polyline />;
            case 'rectangle': return <Square />;
            default: return <LocationOn />;
        }
    };

    const getGeofenceDescription = (geofence: Geofence) => {
        switch (geofence.type) {
            case 'circle':
                return `Radius: ${geofence.radius}m`;
            case 'polygon':
                return `${geofence.coordinates?.length || 0} points`;
            case 'rectangle':
                return 'Rectangle area';
            default:
                return 'Custom geofence';
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">
                    Geofences ({geofences.length})
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setIsDialogOpen(true)}
                >
                    Add Geofence
                </Button>
            </Box>

            {geofences.length === 0 ? (
                <Alert severity="info" sx={{ mb: 3 }}>
                    No geofences configured. Geofences allow you to define virtual boundaries and trigger alerts when assets enter or exit these areas.
                </Alert>
            ) : null}

            <Grid container spacing={2}>
                {geofences.map((geofence) => (
                    <Grid size={{ xs: 12, md: 6, lg:4 }} key={geofence.id}>
                        <Card>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        {getGeofenceIcon(geofence.type)}
                                        <Typography variant="h6">
                                            {geofence.name}
                                        </Typography>
                                    </Box>
                                    <Chip
                                        label={geofence.type}
                                        size="small"
                                        variant="outlined"
                                    />
                                </Box>
                                
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {geofence.metadata.description || 'No description'}
                                </Typography>
                                
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                    <Box
                                        sx={{
                                            width: 24,
                                            height: 24,
                                            borderRadius: '50%',
                                            backgroundColor: geofence.color,
                                            border: '1px solid #ddd'
                                        }}
                                    />
                                    <Typography variant="body2">
                                        {getGeofenceDescription(geofence)}
                                    </Typography>
                                </Box>
                                
                                <Divider sx={{ my: 1 }} />
                                
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Alert on: {geofence.metadata.alertType}
                                    </Typography>
                                    <Chip
                                        icon={<Notifications />}
                                        label={geofence.metadata.notificationEnabled ? 'Enabled' : 'Disabled'}
                                        size="small"
                                        color={geofence.metadata.notificationEnabled ? 'success' : 'default'}
                                        variant="outlined"
                                    />
                                </Box>
                            </CardContent>
                            <CardActions>
                                <IconButton
                                    size="small"
                                    onClick={() => {
                                        setEditingGeofence(geofence);
                                        setIsDialogOpen(true);
                                    }}
                                >
                                    <Edit />
                                </IconButton>
                                <IconButton
                                    size="small"
                                    onClick={() => handleDeleteGeofence(geofence.id)}
                                    color="error"
                                >
                                    <Delete />
                                </IconButton>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} maxWidth="md" fullWidth>
                <DialogTitle>
                    {editingGeofence ? 'Edit Geofence' : 'Create New Geofence'}
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <Grid container spacing={3}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Geofence Name"
                                    value={editingGeofence?.name || newGeofence.name}
                                    onChange={(e) => editingGeofence
                                        ? setEditingGeofence({ ...editingGeofence, name: e.target.value })
                                        : setNewGeofence({ ...newGeofence, name: e.target.value })
                                    }
                                    required
                                />
                            </Grid>
                            
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormControl fullWidth>
                                    <InputLabel>Geofence Type</InputLabel>
                                    <Select
                                        value={editingGeofence?.type || newGeofence.type}
                                        label="Geofence Type"
                                        onChange={(e: SelectChangeEvent) => editingGeofence
                                            ? setEditingGeofence({ ...editingGeofence, type: e.target.value as Geofence['type'] })
                                            : setNewGeofence({ ...newGeofence, type: e.target.value as Geofence['type'] })
                                        }
                                    >
                                        <MenuItem value="circle">Circle</MenuItem>
                                        <MenuItem value="polygon">Polygon</MenuItem>
                                        <MenuItem value="rectangle">Rectangle</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            
                            {(editingGeofence?.type === 'circle' || newGeofence.type === 'circle') && (
                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        fullWidth
                                        label="Radius (meters)"
                                        type="number"
                                        value={editingGeofence?.radius || newGeofence.radius || 1000}
                                        onChange={(e) => editingGeofence
                                            ? setEditingGeofence({ ...editingGeofence, radius: parseInt(e.target.value) })
                                            : setNewGeofence({ ...newGeofence, radius: parseInt(e.target.value) })
                                        }
                                        InputProps={{ endAdornment: 'm' }}
                                    />
                                </Grid>
                            )}
                            
                            <Grid size={{ xs: 12, }}>
                                <TextField
                                    fullWidth
                                    label="Description"
                                    multiline
                                    rows={2}
                                    value={editingGeofence?.metadata.description || newGeofence.metadata?.description || ''}
                                    onChange={(e) => editingGeofence
                                        ? setEditingGeofence({
                                            ...editingGeofence,
                                            metadata: { ...editingGeofence.metadata, description: e.target.value }
                                        })
                                        : setNewGeofence({
                                            ...newGeofence,
                                            metadata: { ...newGeofence.metadata!, description: e.target.value }
                                        })
                                    }
                                />
                            </Grid>
                            
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Box sx={{ position: 'relative' }}>
                                    <TextField
                                        fullWidth
                                        label="Color"
                                        value={editingGeofence?.color || newGeofence.color}
                                        onClick={() => setShowColorPicker(true)}
                                        InputProps={{
                                            startAdornment: (
                                                <Box
                                                    sx={{
                                                        width: 24,
                                                        height: 24,
                                                        borderRadius: '4px',
                                                        backgroundColor: editingGeofence?.color || newGeofence.color,
                                                        mr: 1,
                                                        border: '1px solid #ddd'
                                                    }}
                                                />
                                            ),
                                            readOnly: true
                                        }}
                                    />
                                    {showColorPicker && (
                                        <Box sx={{ position: 'absolute', zIndex: 1000, mt: 1 }}>
                                            <ChromePicker
                                                color={editingGeofence?.color || newGeofence.color}
                                                onChange={(color) => editingGeofence
                                                    ? setEditingGeofence({ ...editingGeofence, color: color.hex })
                                                    : setNewGeofence({ ...newGeofence, color: color.hex })
                                                }
                                            />
                                            <Button 
                                                size="small" 
                                                onClick={() => setShowColorPicker(false)}
                                                sx={{ mt: 1 }}
                                            >
                                                Close
                                            </Button>
                                        </Box>
                                    )}
                                </Box>
                            </Grid>
                            
                            <Grid size={{ xs: 12 }}>
                                <FormControl fullWidth>
                                    <InputLabel>Alert Type</InputLabel>
                                    <Select
                                        value={editingGeofence?.metadata.alertType || newGeofence.metadata?.alertType}
                                        label="Alert Type"
                                        onChange={(e: SelectChangeEvent) => editingGeofence
                                            ? setEditingGeofence({
                                                ...editingGeofence,
                                                metadata: { ...editingGeofence.metadata, alertType: e.target.value }
                                            })
                                            : setNewGeofence({
                                                ...newGeofence,
                                                metadata: { ...newGeofence.metadata!, alertType: e.target.value }
                                            })
                                        }
                                    >
                                        <MenuItem value="entry">Entry Only</MenuItem>
                                        <MenuItem value="exit">Exit Only</MenuItem>
                                        <MenuItem value="both">Entry & Exit</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            
                            <Grid size={{ xs: 12,}}>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={editingGeofence?.metadata.notificationEnabled ?? newGeofence.metadata?.notificationEnabled}
                                            onChange={(e) => editingGeofence
                                                ? setEditingGeofence({
                                                    ...editingGeofence,
                                                    metadata: { ...editingGeofence.metadata, notificationEnabled: e.target.checked }
                                                })
                                                : setNewGeofence({
                                                    ...newGeofence,
                                                    metadata: { ...newGeofence.metadata!, notificationEnabled: e.target.checked }
                                                })
                                            }
                                        />
                                    }
                                    label="Enable notifications for this geofence"
                                />
                            </Grid>
                        </Grid>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => {
                        setIsDialogOpen(false);
                        setEditingGeofence(null);
                    }}>
                        Cancel
                    </Button>
                    <Button 
                        variant="contained" 
                        onClick={editingGeofence ? () => {
                            // Update existing geofence
                            const updatedGeofences = geofences.map(g => 
                                g.id === editingGeofence.id ? editingGeofence : g
                            );
                            onGeofencesChange(updatedGeofences);
                            setIsDialogOpen(false);
                            setEditingGeofence(null);
                        } : handleAddGeofence}
                    >
                        {editingGeofence ? 'Update' : 'Create'} Geofence
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default GeofenceManager;