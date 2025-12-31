/** @format */

import { Box, Typography, Card, Grid, Paper, Chip } from "@mui/material";
import img from "../../../assets/Images/frame.jpg";
import img1 from "../../../assets/Images/plate.jpg";
import { LocationOn, DirectionsCar, CalendarToday, AccessTime, } from "@mui/icons-material";

const LiveMonitoringCamera = () => {
    return (
        <Card sx={{ p: 2, borderRadius: 0, height: "100%", display: "flex", flexDirection: "column" }}>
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
                    borderRadius: 1,
                    position: "relative",
                    overflow: "hidden",
                    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                }}
            >
                {/* Camera Image */}
                <Box
                    component="img"
                    src={img}
                    alt="Camera Feed"
                    sx={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "fill",
                        objectPosition: "center"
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

            <Grid container spacing={2} sx={{ marginTop: "1rem" }}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper
                        elevation={1}
                        sx={{
                            p: 2,
                            borderRadius: 1,
                            background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
                            flex: 1,
                        }}
                    >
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
                                    borderRadius: 1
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
                                        UP 80 2730
                                    </Typography>
                                </Box>
                            </Box>

                            {/* Vehicle Type */}
                            <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: 1 }}>
                                <DirectionsCar sx={{ color: "#0077ff", mr: 1.5 }} />
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="body2" color="text.secondary">Vehicle Type</Typography>
                                    <Typography variant="body1" fontWeight={600} fontSize={15}>Sedan • Maruti Suzuki</Typography>
                                </Box>
                                <Chip label="4-Wheeler" size="small" color="primary" variant="outlined" />
                            </Box>

                            {/* Location */}
                            <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: 1 }}>
                                <LocationOn sx={{ color: "#ff4444", mr: 1.5 }} />
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="body2" color="text.secondary">Camera Location</Typography>
                                    <Typography variant="body1" fontWeight={600} fontSize={15}>Main Gate, Sector 14</Typography>
                                    <Typography variant="caption" color="text.secondary">Gurgaon, Haryana</Typography>
                                </Box>
                            </Box>

                            {/* Date & Time */}
                            <Grid container spacing={1}>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ display: "flex", alignItems: "center", p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: 1, height: "100%" }}>
                                        <CalendarToday sx={{ color: "#00c853", mr: 1.5, fontSize: "1rem" }} />
                                        <Box>
                                            <Typography variant="body2" color="text.secondary">Date</Typography>
                                            <Typography variant="body1" fontWeight={600} fontSize={15}>Dec 15, 2024</Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ display: "flex", alignItems: "center", p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: 1, height: "100%" }}>
                                        <AccessTime sx={{ color: "#9c27b0", mr: 1.5, fontSize: "1rem" }} />
                                        <Box>
                                            <Typography variant="body2" color="text.secondary">Time</Typography>
                                            <Typography variant="body1" fontWeight={600} fontSize={15}>14:30:45</Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            </Grid>

                            {/* Site Name */}
                            <Box sx={{ mt: 1, p: 1.5, background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)", borderRadius: 1 }}>
                                <Typography variant="body2" color="white" sx={{ opacity: 0.9 }}>Site Name</Typography>
                                <Typography variant="h6" color="white" fontWeight={600} fontSize={15}>ANPR Command Center</Typography>
                                <Typography variant="caption" color="white" sx={{ opacity: 0.8 }}>Synergy Telematics Pvt Ltd</Typography>
                            </Box>
                        </Box>
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Box
                        sx={{
                            height: {
                                xs: 140,
                                sm: 180,
                                md: 150,
                            },
                            borderRadius: 1,
                            position: "relative",
                            overflow: "hidden",
                            background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                        }}
                    >
                        <Box
                            component="img"
                            src={img1}
                            alt="Camera Feed"
                            sx={{
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "fill",
                                objectPosition: "center"
                            }}
                        />
                    </Box>
                </Grid>
            </Grid>

            {/* Add keyframe animations */}
            <style>{`
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0.6; }
          100% { opacity: 1; }
        }
      `}</style>
        </Card>
    );
};

export default LiveMonitoringCamera;