/** @format */

import { Box, Typography, Card, Chip, Stack } from "@mui/material";
import { Videocam, Wifi, WifiOff } from "@mui/icons-material";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  TrafficLayer,
  // HeatmapLayer,
  Circle,
  useLoadScript,
} from "@react-google-maps/api";
import { useMemo, useState } from "react";
import { Camera, CameraMapProps } from "../type/dashboard";



const containerStyle = {
  width: "100%",
  height: "100%",
};

const defaultCenter = {
  lat: 28.6270,
  lng: 77.3730,
};

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
};

const CameraLocationsGoogleMap: React.FC<CameraMapProps> = ({
  cameraData,
  mapStyle = "roadmap",
  features,
  api_key
}) => {
  const zoomLevel = 12;
  const [activeCamera, setActiveCamera] = useState<Camera | null>(null);
  const apiKey = api_key ?? import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: apiKey,
    libraries: ["visualization"], // 🔥 required for HeatmapLayer
  });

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
      case "online": return <Wifi sx={{ fontSize: 14 }} />;
      case "offline": return <WifiOff sx={{ fontSize: 14 }} />;
      default: return <Wifi sx={{ fontSize: 14 }} />;
    }
  };

  // const heatmapData = useMemo(
  //   () =>
  //     cameraData
  //       .filter(
  //         (c) =>
  //           typeof c?.latitude === "number" &&
  //           typeof c?.longitude === "number"
  //       )
  //       .map(
  //         (c) =>
  //           new google.maps.LatLng(
  //             c?.latitude ?? 28.6270,
  //             c?.longitude ?? 77.3730
  //           )
  //       ),
  //   [cameraData]
  // );



  const statusCount = useMemo(() => {
    return cameraData.reduce(
      (acc, cam) => {
        acc[cam.health_status]++;
        return acc;
      },
      { online: 0, offline: 0, warning: 0, maintenance: 0 }
    );
  }, [cameraData]);

  if (!isLoaded) {
    return <Typography>Loading map...</Typography>;
  }

  if (!apiKey) {
    return <Typography color="error">Map API key missing</Typography>;
  }

  return (
    <Card sx={{ p: 2, borderRadius: 0, height: "100%", display: "flex", flexDirection: "column" }}>
      <Typography variant="h6" fontWeight={600} mb={1}>
        Camera Locations
      </Typography>

      {/* Legend */}
      <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: "wrap" }}>
        {Object.entries(statusCount).map(([key, value]) => (
          <Box key={key} sx={{ display: "flex", alignItems: "center" }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                bgcolor: getStatusColor(key as Camera["health_status"]),
                mr: 1,
              }}
            />
            <Typography variant="caption">
              {key.charAt(0).toUpperCase() + key.slice(1)} ({value})
            </Typography>
          </Box>
        ))}
      </Stack>

      {/* Google Map */}
      <Box sx={{ height: 400, width: "100%", border: "1px solid rgba(0,0,0,0.1)" }}>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={defaultCenter}
          zoom={zoomLevel}
          options={{
            ...mapOptions,
            mapTypeId: mapStyle, // ✅ API-driven
          }}
        >
          {/* Traffic */}
          {features?.traffic && <TrafficLayer />}

          {/* Heatmap */}
          {/* {features?.heatmaps && heatmapData.length > 0 && (
            <HeatmapLayer data={heatmapData} />
          )} */}

          {/* Geofencing */}
          {features?.geofencing &&
            cameraData.map(
              (camera) =>
                camera.latitude && (
                  <Circle
                    key={`geo-${camera.id}`}
                    center={{
                      lat: camera.latitude ?? 28.6270,
                      lng: camera.longitude ?? 77.3730,
                    }}
                    radius={200}
                  />
                )
            )}


          {cameraData.map((camera) => (
            <Marker
              key={camera.id}
              position={{
                lat: camera.latitude ?? 28.6270,
                lng: camera.longitude ?? 77.3730,
              }}
              icon={{
                path: google.maps.SymbolPath.CIRCLE,
                scale: 8,
                fillColor: getStatusColor(camera.health_status),
                fillOpacity: 1,
                strokeColor: "#fff",
                strokeWeight: 2,
              }}
              onClick={() => setActiveCamera(camera)}
            />
          ))}

          {activeCamera && (
            <InfoWindow
              position={{
                lat: activeCamera.latitude ?? 28.6270,
                lng: activeCamera.longitude ?? 77.3730,
              }}
              onCloseClick={() => setActiveCamera(null)}

            >
              <Box sx={{ minWidth: 200 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Videocam sx={{ mr: 1, color: getStatusColor(activeCamera.health_status) }} />
                  <Typography fontWeight={600}>
                    {activeCamera.camera_id}
                  </Typography>
                </Box>

                <Stack spacing={0.5}>
                  <Typography variant="caption">
                    <strong>Location:</strong> {activeCamera.location.location_name}
                  </Typography>
                  <Typography variant="caption">
                    <strong>Site:</strong> {activeCamera.site.site_name}
                  </Typography>

                  <Chip
                    label={activeCamera.health_status}
                    size="small"
                    icon={getStatusIcon(activeCamera.health_status)}
                    sx={{
                      mt: 1,
                      bgcolor: getStatusColor(activeCamera.health_status) + "20",
                      color: getStatusColor(activeCamera.health_status),
                      border: `1px solid ${getStatusColor(activeCamera.health_status)}40`,
                    }}
                  />
                </Stack>
              </Box>
            </InfoWindow>
          )}
        </GoogleMap>
      </Box>

      {/* Summary */}
      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
        <Typography variant="body2">
          Total Cameras: <strong>{cameraData.length}</strong>
        </Typography>
        <Typography variant="body2">
          Online:{" "}
          <strong style={{ color: "#2e7d32" }}>
            {statusCount.online}
          </strong>
        </Typography>
        <Typography variant="body2">
          Last Updated:{" "}
          {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </Typography>
      </Box>
    </Card>
  );
};

export default CameraLocationsGoogleMap;
