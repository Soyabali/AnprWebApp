// components/MapLayersList.tsx
import React, { useState } from 'react';
import {
    Box,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    Switch,
    IconButton,
    TextField,
    Button,
    Slider,
    Chip,
    Paper,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    SelectChangeEvent
} from '@mui/material';
import {
    Add,
    Edit,
    Delete,
    Visibility,
    VisibilityOff,
    Layers,
    DragIndicator
} from '@mui/icons-material';
import { MapLayer } from '../types/maptypes';

interface MapLayersListProps {
    layers: MapLayer[];
    onLayersChange: (layers: MapLayer[]) => void;
    mapProvider: 'google' | 'leaflet';
}

const MapLayersList: React.FC<MapLayersListProps> = ({
    layers,
    onLayersChange,
    mapProvider
}) => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingLayer, setEditingLayer] = useState<MapLayer | null>(null);
    const [newLayer, setNewLayer] = useState<Partial<MapLayer>>({
        name: '',
        type: 'tile',
        url: '',
        visible: true,
        opacity: 1,
        zIndex: 1
    });

    const handleToggleVisibility = (layerId: string) => {
        const updatedLayers = layers.map(layer =>
            layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
        );
        onLayersChange(updatedLayers);
    };

    const handleOpacityChange = (layerId: string, opacity: number) => {
        const updatedLayers = layers.map(layer =>
            layer.id === layerId ? { ...layer, opacity } : layer
        );
        onLayersChange(updatedLayers);
    };

    const handleAddLayer = () => {
        if (!newLayer.name) return;
        
        const layer: MapLayer = {
            id: `layer-${Date.now()}`,
            name: newLayer.name!,
            type: newLayer.type || 'tile',
            url: newLayer.url,
            visible: true,
            opacity: newLayer.opacity || 1,
            zIndex: layers.length + 1
        };
        
        onLayersChange([...layers, layer]);
        setNewLayer({
            name: '',
            type: 'tile',
            url: '',
            visible: true,
            opacity: 1,
            zIndex: 1
        });
        setIsDialogOpen(false);
    };

    const handleDeleteLayer = (layerId: string) => {
        onLayersChange(layers.filter(layer => layer.id !== layerId));
    };

    const getLayerTypeIcon = (type: MapLayer['type']) => {
        switch (type) {
            case 'geojson': return '📊';
            case 'kml': return '🗺️';
            case 'wms': return '🌐';
            case 'tile': return '🧱';
            default: return '📍';
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">
                    Map Layers ({layers.length})
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setIsDialogOpen(true)}
                >
                    Add Layer
                </Button>
            </Box>

            {layers.length === 0 ? (
                <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'background.default' }}>
                    <Layers sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                        No layers configured
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                        Add layers to display additional data on your map
                    </Typography>
                    <Button
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={() => setIsDialogOpen(true)}
                    >
                        Add First Layer
                    </Button>
                </Paper>
            ) : (
                <List>
                    {layers.map((layer) => (
                        <Paper key={layer.id} sx={{ mb: 2, p: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <DragIndicator sx={{ color: 'action.active', cursor: 'grab' }} />
                                
                                <Box sx={{ flex: 1 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                        <Typography variant="subtitle1" fontWeight="medium">
                                            {layer.name}
                                        </Typography>
                                        <Chip
                                            label={layer.type.toUpperCase()}
                                            size="small"
                                            variant="outlined"
                                        />
                                        <Chip
                                            icon={layer.visible ? <Visibility /> : <VisibilityOff />}
                                            label={layer.visible ? 'Visible' : 'Hidden'}
                                            size="small"
                                            color={layer.visible ? 'success' : 'default'}
                                            variant="outlined"
                                        />
                                    </Box>
                                    
                                    {layer.url && (
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                            URL: {layer.url}
                                        </Typography>
                                    )}
                                    
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                        <Box sx={{ width: 200 }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Opacity: {Math.round(layer.opacity * 100)}%
                                            </Typography>
                                            <Slider
                                                size="small"
                                                value={layer.opacity}
                                                onChange={(_, value) => handleOpacityChange(layer.id, value as number)}
                                                min={0}
                                                max={1}
                                                step={0.1}
                                                aria-label="Layer opacity"
                                            />
                                        </Box>
                                        
                                        <Typography variant="caption" color="text.secondary">
                                            Z-Index: {layer.zIndex}
                                        </Typography>
                                    </Box>
                                </Box>
                                
                                <ListItemSecondaryAction>
                                    <IconButton
                                        edge="end"
                                        onClick={() => handleToggleVisibility(layer.id)}
                                        color={layer.visible ? 'success' : 'default'}
                                    >
                                        {layer.visible ? <Visibility /> : <VisibilityOff />}
                                    </IconButton>
                                    <IconButton
                                        edge="end"
                                        onClick={() => {
                                            setEditingLayer(layer);
                                            setIsDialogOpen(true);
                                        }}
                                    >
                                        <Edit />
                                    </IconButton>
                                    <IconButton
                                        edge="end"
                                        onClick={() => handleDeleteLayer(layer.id)}
                                        color="error"
                                    >
                                        <Delete />
                                    </IconButton>
                                </ListItemSecondaryAction>
                            </Box>
                        </Paper>
                    ))}
                </List>
            )}

            <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {editingLayer ? 'Edit Layer' : 'Add New Layer'}
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <TextField
                            fullWidth
                            label="Layer Name"
                            value={editingLayer?.name || newLayer.name}
                            onChange={(e) => editingLayer 
                                ? setEditingLayer({ ...editingLayer, name: e.target.value })
                                : setNewLayer({ ...newLayer, name: e.target.value })
                            }
                            required
                        />
                        
                        <FormControl fullWidth>
                            <InputLabel>Layer Type</InputLabel>
                            <Select
                                value={editingLayer?.type || newLayer.type}
                                label="Layer Type"
                                onChange={(e: SelectChangeEvent) => editingLayer
                                    ? setEditingLayer({ ...editingLayer, type: e.target.value as MapLayer['type'] })
                                    : setNewLayer({ ...newLayer, type: e.target.value as MapLayer['type'] })
                                }
                            >
                                <MenuItem value="tile">Tile Layer</MenuItem>
                                <MenuItem value="geojson">GeoJSON</MenuItem>
                                <MenuItem value="kml">KML</MenuItem>
                                <MenuItem value="wms">WMS Service</MenuItem>
                            </Select>
                        </FormControl>
                        
                        <TextField
                            fullWidth
                            label="Data URL"
                            value={editingLayer?.url || newLayer.url || ''}
                            onChange={(e) => editingLayer
                                ? setEditingLayer({ ...editingLayer, url: e.target.value })
                                : setNewLayer({ ...newLayer, url: e.target.value })
                            }
                            placeholder="https://example.com/tiles/{z}/{x}/{y}.png"
                            helperText={
                                (editingLayer?.type || newLayer.type) === 'tile' 
                                    ? 'Use {z}, {x}, {y} for tile coordinates' 
                                    : 'URL to GeoJSON, KML, or WMS service'
                            }
                        />
                        
                        <Box>
                            <Typography gutterBottom>Opacity</Typography>
                            <Slider
                                value={editingLayer?.opacity || newLayer.opacity || 1}
                                onChange={(_, value) => editingLayer
                                    ? setEditingLayer({ ...editingLayer, opacity: value as number })
                                    : setNewLayer({ ...newLayer, opacity: value as number })
                                }
                                min={0}
                                max={1}
                                step={0.1}
                                marks
                                valueLabelDisplay="auto"
                                valueLabelFormat={(value) => `${Math.round(value * 100)}%`}
                            />
                        </Box>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => {
                        setIsDialogOpen(false);
                        setEditingLayer(null);
                    }}>
                        Cancel
                    </Button>
                    <Button 
                        variant="contained" 
                        onClick={editingLayer ? () => {
                            // Update existing layer
                            const updatedLayers = layers.map(l => 
                                l.id === editingLayer.id ? editingLayer : l
                            );
                            onLayersChange(updatedLayers);
                            setIsDialogOpen(false);
                            setEditingLayer(null);
                        } : handleAddLayer}
                    >
                        {editingLayer ? 'Update' : 'Add'} Layer
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default MapLayersList;