/** @format */

import { Box, Typography, Card, Grid, Paper, Chip } from "@mui/material";
import { LocationOn, DirectionsCar, CalendarToday, AccessTime, CameraAlt, } from "@mui/icons-material";
import { LiveMonitoringCameraProps } from "../Types/livemontoringtype";
import { formatDate, formatTime } from "../../../utils/utils";

const LiveMonitoringCamera: React.FC<LiveMonitoringCameraProps> = ({
    currentDetection,
    // loading
}) => {


    return (
        <Card sx={{ p: 2, borderRadius: 0, height: "100%", display: "flex", flexDirection: "column" }}>
            {/* {loading &&
                <Box
                    sx={{
                        height: 300,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "1rem"
                    }}
                >
                    <CircularProgress />
                    <Typography variant="body1">Loading...</Typography>
                </Box>
            } */}
            {!currentDetection ?
                <Box
                    sx={{
                        height: 300,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "text.secondary",
                    }}
                >
                    No live detection
                </Box>
                :
                <>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                        <Typography variant="h6" fontWeight={600}>
                            Live Monitoring Feed
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Updated 2 min ago
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            height: {
                                xs: 220,
                                sm: 300,
                                md: 350,
                            },
                            borderRadius: '5px',
                            position: "relative",
                            overflow: "hidden",
                            background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                        }}
                    >
                        {/* Camera Image */}
                        <Box
                            component="img"
                            src={`http://192.168.5.101:8001/${currentDetection.vehicle_image}`}
                            alt="Camera Feed"
                            sx={{
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "fill",
                                objectPosition: "center",
                                borderRadius: '5px',
                            }}
                        />

                        {/* Live Badge */}
                        <Box
                            sx={{
                                position: "absolute",
                                top: 15,
                                right: 15,
                                background: "#ff4444",
                                color: "white",
                                px: 1.5,
                                py: 0.5,
                                borderRadius: "20px",
                                fontSize: "0.75rem",
                                fontWeight: "bold",
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                                zIndex: 3,
                                animation: "blink 1s infinite",
                            }}
                        >
                            <Box sx={{ width: 8, height: 8, background: "white", borderRadius: "50%" }} />
                            LIVE
                        </Box>
                    </Box>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2,
                            mt: 2,
                            borderRadius: "8px",
                            backgroundColor: "#ffffff",
                            border: "1px solid rgba(0, 0, 0, 0.06)",
                            boxShadow: `
      0px 1px 2px rgba(0, 0, 0, 0.04),
      0px 4px 12px rgba(0, 0, 0, 0.06)
    `,
                        }}
                    >
                        <Grid container spacing={1} sx={{ marginTop: "1rem" }}>
                            <Grid size={{ xs: 12, md: 7 }}>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="subtitle2" fontWeight={600} color="text.secondary" gutterBottom>
                                        DETECTION DETAILS
                                    </Typography>

                                    <Box sx={{ mt: 1 }}>
                                        {/* Registration Number */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                mb: 1,
                                                p: 1,
                                                background: "rgba(0, 119, 255, 0.05)",
                                                borderRadius: '5px',
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontWeight: 700,
                                                    color: "#0077ff",
                                                    fontSize: "1rem",
                                                    mr: 1.5,
                                                }}
                                            >
                                                🔰
                                            </Typography>

                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Registration No.
                                                </Typography>

                                                <Typography variant="body1" fontWeight={600} fontSize={15}>
                                                    {currentDetection.registration_number}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        {/* Vehicle Type */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px' }}>
                                            <DirectionsCar sx={{ color: "#0077ff", mr: 1.5 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">Vehicle Type</Typography>
                                                {/* <Typography variant="body1" fontWeight={600} fontSize={15}>{currentDetection.vehicle_make} •  {currentDetection.vehicle_model}</Typography> */}
                                                <Typography variant="body1" fontWeight={600} fontSize={15}>Null</Typography>
                                            </Box>
                                            <Chip label={currentDetection.vehicle_type} size="small" color="primary" variant="outlined" />
                                        </Box>

                                        {/* Camera Id */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px' }}>
                                            <CameraAlt sx={{ color: "#9c27b0", mr: 1.5 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">Camera Id</Typography>
                                                <Typography variant="body1" fontWeight={600} fontSize={15}>{currentDetection.camera.camera_id}</Typography>
                                            </Box>
                                        </Box>

                                        {/* Location */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px' }}>
                                            <LocationOn sx={{ color: "#ff4444", mr: 1.5 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">Camera Location</Typography>
                                                <Typography variant="body1" fontWeight={600} fontSize={15}> {currentDetection.camera.location.location_name}</Typography>
                                            </Box>
                                        </Box>
                                        {/* Site */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px' }}>
                                            <LocationOn sx={{ color: "#ff4444", mr: 1.5 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">Camera Site</Typography>
                                                <Typography variant="body1" fontWeight={600} fontSize={15}> {currentDetection.camera.site.site_name}</Typography>
                                            </Box>
                                        </Box>



                                        {/* Date & Time */}
                                        <Grid container spacing={1}>
                                            <Grid size={{ xs: 6 }}>
                                                <Box sx={{ display: "flex", alignItems: "center", p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px', height: "100%" }}>
                                                    <CalendarToday sx={{ color: "#00c853", mr: 1.5, fontSize: "1rem" }} />
                                                    <Box>
                                                        <Typography variant="body2" color="text.secondary">Date</Typography>
                                                        <Typography variant="body1" fontWeight={600} fontSize={15}> {formatDate(currentDetection.captured_at)}</Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Box sx={{ display: "flex", alignItems: "center", p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px', height: "100%" }}>
                                                    <AccessTime sx={{ color: "#9c27b0", mr: 1.5, fontSize: "1rem" }} />
                                                    <Box>
                                                        <Typography variant="body2" color="text.secondary">Time</Typography>
                                                        <Typography variant="body1" fontWeight={600} fontSize={15}> {formatTime(currentDetection.captured_at)}</Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                        </Grid>

                                        {/* <Box sx={{ mt: 1, p: 1.5, background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)", borderRadius: 1 }}>
                                <Typography variant="body2" color="white" sx={{ opacity: 0.9 }}>Site Name</Typography>
                                <Typography variant="h6" color="white" fontWeight={600} fontSize={15}>ANPR Command Center</Typography>
                                <Typography variant="caption" color="white" sx={{ opacity: 0.8 }}>Synergy Telematics Pvt Ltd</Typography>
                            </Box> */}
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 12, md: 5 }} sx={{ pt: 4 }}>
                                <Box
                                    sx={{
                                        height: {
                                            xs: 140,
                                            sm: 180,
                                            md: 125,
                                        },
                                        borderRadius: '5px',
                                        position: "relative",
                                        overflow: "hidden",
                                        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={`http://192.168.5.101:8001/${currentDetection.license_plate_image}`}
                                        alt="Camera Feed"
                                        sx={{
                                            position: "absolute",
                                            inset: 0,
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "fill",
                                            objectPosition: "center",
                                            borderRadius: '5px',
                                        }}
                                    />
                                </Box>
                            </Grid>
                        </Grid>
                    </Paper>

                    <style>{`
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0.6; }
          100% { opacity: 1; }
        }
      `}</style>
                </>
            }
        </Card>
    );
};

export default LiveMonitoringCamera;