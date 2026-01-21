/** @format */

import {
    Box, Typography, Card, Grid, Paper, Chip, IconButton
} from "@mui/material";
import {
    LocationOn, DirectionsCar, CalendarToday,
    AccessTime, CameraAlt, Edit,
} from "@mui/icons-material";
import { VehicleDetailsLeftProps } from "../types/vehicleDetailsType";
import { formatDate, formatTime } from "../../../utils/utils";

const VehicleDetailsLeft: React.FC<VehicleDetailsLeftProps> = ({
    currentDetection,
    // loading,
    openModal
}) => {




    return (
        <Card sx={{ p: 2, borderRadius: 0, height: "100%", display: "flex", flexDirection: "column" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                <Typography variant="h6" fontWeight={600}>
                    Vehicle Details
                </Typography>
            </Box>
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
                    <Typography variant="h6" fontWeight={600}>
                        No records found
                    </Typography>

                </Box>
                :
                <>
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
                        <Box
                            component="img"
                            src={`http://192.168.5.101:8001/${currentDetection?.vehicle_image || "--"}`}
                            alt="Camera Feed"
                            sx={{
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "fill",
                                objectPosition: "center",
                                borderRadius: "5px"
                            }}
                        />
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
                                        {/* Registration Number with Edit Button */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                mb: 1,
                                                p: 1,
                                                background: 'rgba(0, 119, 255, 0.05)',
                                                borderRadius: '5px',
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontWeight: 700,
                                                    color: '#0077ff',
                                                    fontSize: "1rem",
                                                    mr: 1.5,
                                                }}
                                            >
                                                🔰
                                            </Typography>

                                            <Box sx={{ flex: 1 }}>
                                                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Registration No.
                                                    </Typography>
                                                    <Box sx={{ display: "flex", gap: 0.5 }}>
                                                        <IconButton
                                                            size="small"
                                                            onClick={openModal}
                                                            sx={{
                                                                color: "#0077ff",
                                                                '&:hover': { backgroundColor: 'rgba(0, 119, 255, 0.1)' }
                                                            }}
                                                        >
                                                            <Edit fontSize="small" />
                                                        </IconButton>
                                                    </Box>
                                                </Box>

                                                <Typography
                                                    variant="body1"
                                                    fontWeight={600}
                                                    fontSize={15}
                                                >
                                                    {currentDetection?.registration_number || "--"}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        {/* Vehicle Type */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px' }}>
                                            <DirectionsCar sx={{ color: "#0077ff", mr: 1.5 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">Vehicle Type</Typography>
                                                {/* <Typography variant="body1" fontWeight={600} fontSize={15}>Sedan • Maruti Suzuki</Typography> */}
                                                <Typography variant="body1" fontWeight={600} fontSize={15}>Null</Typography>
                                            </Box>
                                            <Chip label={currentDetection?.vehicle_type || "--"} size="small" color="primary" variant="outlined" />
                                        </Box>

                                        {/* Camera Id */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px' }}>
                                            <CameraAlt sx={{ color: "#9c27b0", mr: 1.5 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">Camera Id</Typography>
                                                <Typography variant="body1" fontWeight={600} fontSize={15}>{currentDetection?.camera?.camera_id || "--"}</Typography>
                                            </Box>
                                        </Box>

                                        {/* Location */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px' }}>
                                            <LocationOn sx={{ color: "#ff4444", mr: 1.5 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">Camera Location</Typography>
                                                <Typography variant="body1" fontWeight={600} fontSize={15}>{currentDetection?.camera?.location?.location_name}</Typography>
                                            </Box>
                                        </Box>

                                        {/* Site */}
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px' }}>
                                            <LocationOn sx={{ color: "#ff4444", mr: 1.5 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" color="text.secondary">Camera Site</Typography>
                                                <Typography variant="body1" fontWeight={600} fontSize={15}>{currentDetection?.camera?.site?.site_name}</Typography>
                                            </Box>
                                        </Box>

                                        {/* Date & Time */}
                                        <Grid container spacing={1}>
                                            <Grid size={{ xs: 6 }}>
                                                <Box sx={{ display: "flex", alignItems: "center", p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px', height: "100%" }}>
                                                    <CalendarToday sx={{ color: "#00c853", mr: 1.5, fontSize: "1rem" }} />
                                                    <Box>
                                                        <Typography variant="body2" color="text.secondary">Date</Typography>
                                                        <Typography variant="body1" fontWeight={600} fontSize={15}>{formatDate(currentDetection?.captured_at)}</Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                            <Grid size={{ xs: 6 }}>
                                                <Box sx={{ display: "flex", alignItems: "center", p: 1, background: "rgba(0, 119, 255, 0.05)", borderRadius: '5px', height: "100%" }}>
                                                    <AccessTime sx={{ color: "#9c27b0", mr: 1.5, fontSize: "1rem" }} />
                                                    <Box>
                                                        <Typography variant="body2" color="text.secondary">Time</Typography>
                                                        <Typography variant="body1" fontWeight={600} fontSize={15}>{formatTime(currentDetection?.captured_at)}</Typography>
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
                                            sm: 180,
                                            md: 135,
                                        },
                                        borderRadius: '5px',
                                        position: "relative",
                                        overflow: "hidden",
                                        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={`http://192.168.5.101:8001/${currentDetection?.license_plate_image}`}
                                        alt="Number Plate"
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
                </>
            }
        </Card>
    );
};

export default VehicleDetailsLeft;