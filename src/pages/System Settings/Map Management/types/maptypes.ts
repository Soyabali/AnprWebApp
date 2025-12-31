// mapManagement.types.ts
export interface MapConfiguration {
    id: string;
    mapProvider: 'google' | 'leaflet';
    googleApiKey?: string;
    mapStyle: 'roadmap' | 'satellite' | 'hybrid' | 'terrain';
    defaultZoom: number;
    defaultCenter: {
        lat: number;
        lng: number;
    };
    enableGeofencing: boolean;
    enableHeatmaps: boolean;
    enableTraffic: boolean;
    layers: string[];
    createdAt: Date;
    updatedAt: Date;
}

export interface MapLayer {
    id: string;
    name: string;
    type: 'geojson' | 'kml' | 'wms' | 'tile';
    url?: string;
    data?: any;
    visible: boolean;
    opacity: number;
    zIndex: number;
}

export interface Geofence {
    id: string;
    name: string;
    type: 'circle' | 'polygon' | 'rectangle';
    coordinates: any[];
    radius?: number;
    color: string;
    fillOpacity: number;
    metadata: {
        description: string;
        alertType: string;
        notificationEnabled: boolean;
    };
}