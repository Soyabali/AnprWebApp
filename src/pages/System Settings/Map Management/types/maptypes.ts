// mapManagement.types.ts
export interface MapConfiguration {
    id: string;
    map_provider: 'google' | 'leaflet';
    api_key?: string;
    map_style: 'roadmap' | 'satellite' | 'hybrid' | 'terrain' | 'dark';
    defaultZoom: number;
    defaultCenter: {
        lat: number;
        lng: number;
    };
    features: Features;
    createdAt: Date;
    updatedAt: Date;
}

export interface Features {
    geofencing: boolean,
    heatmaps: boolean,
    traffic: boolean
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