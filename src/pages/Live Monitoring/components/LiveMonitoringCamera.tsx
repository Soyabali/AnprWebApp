/** @format */

import { Box, Typography, Card, Grid, Paper } from "@mui/material";
import { LocationOn, DirectionsCar, CalendarToday, AccessTime, CameraAlt, LocalShipping, TwoWheeler, } from "@mui/icons-material";
import { LiveMonitoringCameraProps } from "../Types/livemontoringtype";
import { formatDate, formatTime } from "../../../utils/utils";
import ElectricRickshawIcon from '@mui/icons-material/ElectricRickshaw';


const getVehicleIcon = (type: string) => {
    switch (type) {
        case 'four-wheeler': return <DirectionsCar fontSize="small" />;
        case 'heavy_vehicle': return <LocalShipping fontSize="small" />;
        case 'two-wheeler': return <TwoWheeler fontSize="small" />;
        case 'three-wheeler': return <ElectricRickshawIcon fontSize="small" />;
        default: return <DirectionsCar fontSize="small" />;
    }
};


const LiveMonitoringCamera: React.FC<LiveMonitoringCameraProps> = ({
    currentDetection,
    loading,
    hasLoadedOnce
}) => {

    return (
        <Card sx={{
            p: 2,
            borderRadius: '5px',
            height: "100%",
            background: "#ffffff",
            display: "flex",
            flexDirection: "column",
            boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
        }}>
            {!currentDetection && hasLoadedOnce && !loading ? (
                <Box
                    sx={{
                        height: 300,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "",
                    }}
                >
                    <Typography variant="h6" fontWeight={600}>
                        No live detection
                    </Typography>

                </Box>
            ) : currentDetection ? (
                <>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                        <Typography
                            component="h2"
                            sx={{
                                fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                                fontWeight: 600,
                                color: "text.primary",
                                lineHeight: 1.3,
                            }}
                        >
                            Live Monitoring Feed
                        </Typography>
                        {/* <Typography variant="caption" color="text.secondary">
                            Updated 2 min ago
                        </Typography> */}
                    </Box>

                    <Box
                        sx={{
                            height: {
                                xs: 220,
                                sm: 200,
                                md: 250,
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
                            src={`http://192.168.5.101:8001/${currentDetection?.vehicle_image}`}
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
                                top: 12,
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
                            p: 1,
                            mt: 2,
                            borderRadius: 1,
                            bgcolor: "#fff",
                            border: "2px solid rgba(0,0,0,0.08)",
                        }}
                    >
                        <Grid container spacing={1} alignItems="stretch">
                            <Grid size={{ xs: 12, md: 7 }}>
                                <Box sx={{ flex: 1 }}>
                                    <Typography
                                        sx={{
                                            fontSize: 14,
                                            fontWeight: 600,
                                            color: "text.primary",
                                            mb: 1,
                                        }}
                                    >
                                        Detection Details
                                    </Typography>
                                    <Box sx={{ mt: 1 }}>
                                        {/* Registration Number */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                minHeight: 48,
                                                mb: 1,
                                                p: 1,
                                                background: "rgba(0, 119, 255, 0.05)",
                                                borderRadius: '5px',
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontSize: 16,
                                                    mr: 1,
                                                }}
                                            >
                                                🔰
                                            </Typography>

                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" sx={{
                                                    fontSize: 13,
                                                    fontWeight: '700',
                                                    mb: '2px'
                                                }} color="text.secondary"
                                                >
                                                    Registration No.
                                                </Typography>
                                                <Typography variant="body1" fontWeight={700} fontSize={13} sx={{ letterSpacing: 0.3 }}>
                                                    {currentDetection?.registration_number}
                                                </Typography>
                                            </Box>
                                        </Box>
                                        {/* Vehicle Type */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                minHeight: 48,
                                                mb: 1,
                                                p: 1,
                                                background: "rgba(0, 119, 255, 0.05)",
                                                borderRadius: '5px'
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontWeight: 700,
                                                    color: "#0077ff",
                                                    mr: 1,
                                                    fontSize: 16
                                                }}
                                            >
                                                {getVehicleIcon(currentDetection?.vehicle_type)}
                                            </Typography>
                                            <Box
                                                sx={{ flex: 1 }}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontSize: 13,
                                                        fontWeight: '700',
                                                        mb: '2px'
                                                    }} color="text.secondary"
                                                >
                                                    Vehicle Type
                                                </Typography>
                                                {/* <Typography variant="body1" fontWeight={600} fontSize={15}>{currentDetection.vehicle_make} •  {currentDetection.vehicle_model}</Typography> */}
                                                <Typography variant="body1" fontWeight={700} fontSize={13}>
                                                    {currentDetection?.vehicle_type
                                                        ?.replace("-", " ")
                                                        ?.replace(/\b\w/g, char => char.toUpperCase())}
                                                </Typography>
                                            </Box>
                                            {/* <Chip label={currentDetection.vehicle_type} size="small" color="primary" variant="outlined" /> */}
                                        </Box>

                                        {/* Camera Id */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                minHeight: 48,
                                                mb: 1,
                                                p: 1,
                                                background: "rgba(0, 119, 255, 0.05)",
                                                borderRadius: '5px'
                                            }}>
                                            <CameraAlt
                                                sx={{
                                                    color: "#9c27b0",
                                                    mr: 1,
                                                    fontSize: 16
                                                }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontSize: 13,
                                                        fontWeight: '700',
                                                        mb: '2px'
                                                    }} color="text.secondary"
                                                >
                                                    Camera Id
                                                </Typography>
                                                <Typography
                                                    variant="body1"
                                                    fontWeight={700}
                                                    fontSize={13} sx={{ textTransform: "capitalize", }}>
                                                    {currentDetection?.camera.camera_id}
                                                </Typography>
                                            </Box>
                                        </Box>


                                        {/* Date & Time */}
                                        <Grid container spacing={1}>
                                            <Grid size={{ xs: 6 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        minHeight: 48,
                                                        p: 1,
                                                        background: "rgba(0, 119, 255, 0.05)",
                                                        borderRadius: '5px',
                                                        height: "100%"
                                                    }}>
                                                    <CalendarToday sx={{ color: "#00c853", mr: 1, fontSize: 16 }} />
                                                    <Box>
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                fontSize: 13,
                                                                fontWeight: '700',
                                                                mb: '2px'
                                                            }} color="text.secondary">
                                                            Date
                                                        </Typography>
                                                        <Typography variant="body1" fontWeight={700} fontSize={13}> {formatDate(currentDetection?.captured_at)}</Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        minHeight: 48,
                                                        p: 1,
                                                        background: "rgba(0, 119, 255, 0.05)",
                                                        borderRadius: '5px',
                                                        height: "100%"
                                                    }}>
                                                    <AccessTime sx={{ color: "#9c27b0", mr: 1, fontSize: 16 }} />
                                                    <Box>
                                                        <Typography variant="body2" sx={{
                                                            fontSize: 13,
                                                            fontWeight: '700',
                                                            mb: '2px'
                                                        }} color="text.secondary">Time</Typography>
                                                        <Typography variant="body1" fontWeight={700} fontSize={13}> {formatTime(currentDetection?.captured_at)}</Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 12, md: 5 }} sx={{ pt: 4 }}>
                                <Box
                                    sx={{
                                        height: {
                                            xs: 140,
                                            sm: 100,
                                            md: 117,
                                        },
                                        mb: 1,
                                        borderRadius: '5px',
                                        position: "relative",
                                        overflow: "hidden",
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={`http://192.168.5.101:8001/${currentDetection.license_plate_image}`}
                                        alt="Camera Feed"
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "fill",
                                            borderRadius: '5px',
                                        }}
                                    />
                                </Box>
                                {/* Location */}
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        minHeight: 48,
                                        mb: 1,
                                        p: 1,
                                        background: "rgba(0, 119, 255, 0.05)",
                                        borderRadius: '5px'
                                    }}
                                >
                                    <LocationOn
                                        sx={{
                                            color: "#ff4444",
                                            mr: 1,
                                            fontSize: 16
                                        }}
                                    />
                                    <Box sx={{ flex: 1 }}>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                fontSize: 13,
                                                fontWeight: '700',
                                                mb: '2px',
                                            }} color="text.secondary">
                                            Camera Location
                                        </Typography>
                                        <Typography variant="body1" fontWeight={700} fontSize={13} sx={{ textTransform: "capitalize", }}> {currentDetection.camera.location.location_name}</Typography>
                                    </Box>
                                </Box>
                                {/* Site */}
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        minHeight: 48,
                                        mb: 1,
                                        p: 1,
                                        background: "rgba(0, 119, 255, 0.05)",
                                        borderRadius: '5px'
                                    }}>
                                    <LocationOn sx={{ color: "#ff4444", mr: 1, fontSize: 16 }} />
                                    <Box sx={{ flex: 1 }}>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                fontSize: 13,
                                                fontWeight: '700',
                                                mb: '2px',
                                                textTransform: "capitalize",
                                            }} color="text.secondary"
                                        >Camera Site</Typography>
                                        <Typography variant="body1" fontWeight={700} fontSize={13} sx={{ textTransform: "capitalize", }}> {currentDetection.camera.site.site_name}</Typography>
                                    </Box>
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
            ) : (
                // optional: skeleton / blank placeholder
                <Box sx={{ height: 300 }} />
            )}
        </Card>
    );
};

export default LiveMonitoringCamera;