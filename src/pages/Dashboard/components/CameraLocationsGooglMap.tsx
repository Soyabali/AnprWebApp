/** @format */

import { Box, Typography, Card, Chip, Stack, IconButton } from "@mui/material";
import { Close, Videocam, Wifi, WifiOff } from "@mui/icons-material";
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

const cardSx = {
  p: 2,
  borderRadius: '5px',
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "#ffffff",
  boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
};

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

// const getCameraSymbol = (color: string): google.maps.Symbol => ({
//   path: "M3 7h12l6 4v2l-6-2H3z M7 15a2 2 0 1 0 0.001 0z",
//   fillColor: color,
//   fillOpacity: 1,
//   strokeColor: "#ffffff",
//   strokeWeight: 1.5,
//   scale: 1.2,
//   anchor: new google.maps.Point(12, 16),
// });


const CameraLocationsGoogleMap: React.FC<CameraMapProps> = ({
  cameraData,
  mapStyle = "roadmap",
  features,
  api_key,
  total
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
    <Card sx={cardSx}>
      <Typography
        component="h2"
        sx={{
          fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
          fontWeight: 600,
          color: "text.primary",
          lineHeight: 1.3,
        }}
        mb={1}
      >
        Camera Locations
      </Typography>

      {/* Legend */}
      <Stack direction="row"
        flexWrap="wrap"
        rowGap={1}
        columnGap={2}
        sx={{ mb: 2 }}
      >
        {Object.entries(statusCount).map(([key, value]) => (
          <Box key={key} sx={{
            display: "flex",
            alignItems: "center",
            minWidth: "fit-content",
          }}>
            <Box
              sx={{
                width: { xs: 8, sm: 10 },
                height: { xs: 8, sm: 10 },
                borderRadius: "50%",
                bgcolor: getStatusColor(key as Camera["health_status"]),
                mr: 0.75,
                flexShrink: 0,
              }}
            />
            <Typography sx={{
              fontSize: { xs: 12, sm: 13 },
              fontWeight: 600,
              color: "black",
              whiteSpace: "nowrap",
            }}>
              {key.charAt(0).toUpperCase() + key.slice(1)} ({value})
            </Typography>
          </Box>
        ))}
      </Stack>

      {/* Google Map */}
      <Box
        sx={{
          height: 320,
          width: "100%",
          borderRadius: '5px',
          overflow: "hidden",
          border: "1px solid rgba(0,0,0,0.1)"
        }}
      >
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={defaultCenter}
          zoom={zoomLevel}
          options={{
            ...mapOptions,
            mapTypeId: mapStyle,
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
              // icon={getCameraSymbol(getStatusColor(camera.health_status))} 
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
              <Box sx={{ minWidth: 180 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 0.75,
                    gap: 1,
                    p: "5px"
                  }}
                >
                  {/* Left: Icon + Camera ID */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <Videocam
                      sx={{
                        fontSize: 18,
                        color: getStatusColor(activeCamera.health_status),
                      }}
                    />
                    <Typography fontSize="0.9rem" fontWeight="600" sx={{ minWidth: 80, color: '#000' }}>
                      {activeCamera.camera_id}
                    </Typography>
                  </Box>

                  {/* Right: Close button */}
                  <IconButton
                    size="small"
                    onClick={() => setActiveCamera(null)}
                    sx={{
                      p: 0.25,
                      color: "text.secondary",
                      "&:hover": {
                        backgroundColor: "rgba(0,0,0,0.06)",
                      },
                    }}
                    aria-label="Close"
                  >
                    <Close fontSize="small" />
                  </IconButton>
                </Box>


                <Stack spacing={0.40} sx={{ p: "5px" }}>
                  <Typography variant="caption" fontSize="0.8rem" fontWeight="600" sx={{ minWidth: 80, color: '#000' }}>
                    Location:{" "}
                    <Typography variant="caption" fontWeight={700} fontSize="0.8rem" sx={{ ml: 1, color: "black" }}>
                      {activeCamera.location.location_name}
                    </Typography>
                  </Typography>
                  <Typography variant="caption" fontSize="0.8rem" fontWeight="600" sx={{ minWidth: 80, color: '#000' }}>
                    Site:{" "}
                    <Typography variant="caption" fontWeight={700} fontSize="0.8rem" sx={{ ml: 1, color: "black" }}>
                      {activeCamera.site.site_name}
                    </Typography>
                  </Typography>

                  <Chip
                    label={activeCamera.health_status}
                    size="small"
                    icon={getStatusIcon(activeCamera.health_status)}
                    sx={{
                      mt: 0.5,
                      height: 30,
                      fontSize: '0.9rem',
                      fontWeight:"800",
                      textTransform: "capitalize",
                      borderRadius: "5px",
                      marginBottom: 1,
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

      <Box
        sx={{
          mt: 1.5,
          pt: 1,
          borderTop: "1px solid rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 0.5, sm: 2 },
        }}
      >
        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
          Total Cameras:&nbsp;
          <Box component="span" sx={{ fontWeight: 600, color: "text.primary" }}>
            {total}
          </Box>
        </Typography>

        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
          Online:&nbsp;
          <Box component="span" sx={{ fontWeight: 600, color: "#2e7d32" }}>
            {statusCount.online}
          </Box>
        </Typography>

        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
          Last Updated:&nbsp;
          <Box component="span" sx={{ fontWeight: 500 }}>
            {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </Box>
        </Typography>
      </Box>
    </Card>
  );
};

export default CameraLocationsGoogleMap;
