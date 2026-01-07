/** @format */

// import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from '../../components/layout/DashboardLayout';
import {
    Box,
    Grid,
    Card,
    Typography,
    Button,
    Stack,
    Paper,
    Chip,
} from "@mui/material";
import {
    Videocam,
    Storage,
    Notifications,
    People,
    Refresh,
    ArrowForward,
    MonitorHeart,
    Warning,
    Map,
    Explore
} from "@mui/icons-material";

interface SettingItem {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    path: string;
    color: string;
    gradient: string;
    badge?: string;
    stats?: {
        label: string;
        value: string;
    }[];
}

const SystemSettingsPage = () => {
    const navigate = useNavigate();

    const settingCategories: SettingItem[] = [
        // {
        //     id: "camera-management",
        //     title: "Camera Management",
        //     description: "Add, edit, and configure surveillance cameras",
        //     icon: <Videocam sx={{ fontSize: 28 }} />,
        //     path: "/system-settings/camera-management",
        //     color: "#0077ff",
        //     gradient: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
        //     badge: "12 Cameras",
        //     stats: [
        //         { label: "Online", value: "10" },
        //         { label: "Offline", value: "2" }
        //     ]
        // },
        {
            id: "hotlist-management",
            title: "Hotlist Management",
            description: "Manage hotlist vehicles",
            icon: <Warning sx={{ fontSize: 28 }} />,
            path: "/system-settings/hotlist-management",
            color: "#ff3d00",
            gradient: "linear-gradient(135deg, #ff3d00 0%, #ff6e40 100%)",
            badge: "45 Vehicles",
            stats: [
                { label: "Active", value: "15" },
                { label: "Expired", value: "45" },
            ]
        },
        // {
        //     id: "location-site-management",
        //     title: "Location & Site Management",
        //     description: "Manage camera locations, and sites",
        //     icon: <Map sx={{ fontSize: 28 }} />,
        //     path: "/system-settings/location-management",
        //     color: "#4caf50",
        //     gradient: "linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)",
        //     stats: [
        //         { label: "Locations", value: "7" },
        //         { label: "Sites", value: "24" }
        //     ]
        // },
        // {
        //     id: "map-management",
        //     title: "Map Management",
        //     description: "Configure interactive maps",
        //     icon: <Explore sx={{ fontSize: 28 }} />,
        //     path: "/system-settings/map-management",
        //     color: "#9c27b0",
        //     gradient: "linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)",
        //     badge: "2 Maps",
        //     stats: [
        //         { label: "google", value: "Google Maps" },
        //         { label: "leaflet", value: "Leaflet/OpenStreetMap" }
        //     ]
        // },
        {
            id: "server-status",
            title: "Server Status & Health",
            description: "Monitor server performance and system health",
            icon: <MonitorHeart sx={{ fontSize: 28 }} />,
            path: "/system-settings/server-status",
            color: "#00c853",
            gradient: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
            badge: "98% Uptime",
            stats: [
                { label: "CPU", value: "42%" },
                { label: "Memory", value: "68%" }
            ],
        },
        // {
        //     id: "storage-config",
        //     title: "Storage Configuration",
        //     description: "Configure storage settings and backup policies",
        //     icon: <Storage sx={{ fontSize: 28 }} />,
        //     path: "/settings/storage",
        //     color: "#ff9800",
        //     gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
        //     badge: "4.2 TB",
        //     stats: [
        //         { label: "Used", value: "78%" },
        //         { label: "Free", value: "22%" }
        //     ],
        // },
        // {
        //     id: "notification-settings",
        //     title: "Notification Settings",
        //     description: "Configure alerts and notification channels",
        //     icon: <Notifications sx={{ fontSize: 28 }} />,
        //     path: "/settings/notifications",
        //     color: "#ff4081",
        //     gradient: "linear-gradient(135deg, #ff4081 0%, #ff79b0 100%)",
        //     badge: "5 Active",
        // },
        {
            id: "user-management",
            title: "User Management",
            description: "Manage users, roles, and permissions",
            icon: <People sx={{ fontSize: 28 }} />,
            path: "/system-settings/user-management",
            color: "#3f51b5",
            gradient: "linear-gradient(135deg, #3f51b5 0%, #7986cb 100%)",
            // badge: "8 Users",
            stats: [
                { label: "Users", value: "4" },
                { label: "Roles", value: "6" }
            ],
        },
    ];

    const handleItemClick = (item: SettingItem) => {
        navigate(item.path);
    };


    return (
        <DashboardLayout>
            <Box>
                {/* Page Header */}
                <Box sx={{ mb: 1 }}>
                    <Typography variant="h4" fontWeight={700} gutterBottom>
                        System Settings
                    </Typography>
                </Box>
                <Grid container spacing={2}>
                    {settingCategories.map((item) => (
                        <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                            <Card
                                onClick={() => handleItemClick(item)}
                                sx={{
                                    p: 2.5,
                                    borderRadius: '5px',
                                    cursor: "pointer",
                                    transition: "all 0.3s ease",
                                    border: "1px solid rgba(0, 0, 0, 0.08)",
                                    position: "relative",
                                    overflow: "hidden",
                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        boxShadow: "0 12px 24px rgba(0, 0, 0, 0.1)",
                                        borderColor: item.color,
                                        "& .settings-arrow": {
                                            transform: "translateX(4px)",
                                            opacity: 1
                                        }
                                    }
                                }}
                            >
                                {/* Header with icon and badge */}
                                <Box sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-start",
                                    mb: 2
                                }}>
                                    <Box sx={{
                                        width: 56,
                                        height: 56,
                                        borderRadius: 2,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: item.gradient,
                                        color: "white"
                                    }}>
                                        {item.icon}
                                    </Box>

                                    <Stack direction="column" alignItems="flex-end">
                                        {item.badge && (
                                            <Chip
                                                label={item.badge}
                                                size="small"
                                                sx={{
                                                    background: "rgba(255, 255, 255, 0.9)",
                                                    border: `1px solid ${item.color}30`,
                                                    color: item.color,
                                                    fontWeight: 600,
                                                    fontSize: "0.7rem",
                                                    mb: 0.5
                                                }}
                                            />
                                        )}
                                    </Stack>
                                </Box>

                                {/* Title and Description */}
                                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                                    {item.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                    {item.description}
                                </Typography>

                                {/* Stats if available */}
                                {item.stats && (
                                    <Box sx={{ mt: 2, mb: 2 }}>
                                        <Grid container spacing={1}>
                                            {item.stats.map((stat, index) => (
                                                <Grid size={{ xs: 6 }} key={index}>
                                                    <Paper variant="outlined" sx={{
                                                        p: 1,
                                                        textAlign: "center",
                                                        borderRadius: 1,
                                                        background: "rgba(0, 0, 0, 0.02)"
                                                    }}>
                                                        <Typography variant="caption" color="text.secondary" display="block">
                                                            {stat.label}
                                                        </Typography>
                                                        <Typography variant="body2" fontWeight={600} color={item.color}>
                                                            {stat.value}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>
                                )}

                                {/* Arrow indicator */}
                                <Box
                                    className="settings-arrow"
                                    sx={{
                                        position: "absolute",
                                        bottom: 5,
                                        right: 16,
                                        color: item.color,
                                        opacity: 0.7,
                                        transition: "all 0.3s ease"
                                    }}
                                >
                                    <ArrowForward />
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>


                {/* Quick Actions */}
                <Box sx={{ mt: 2, display: "flex", gap: 2, flexWrap: "wrap" }}>
                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        sx={{
                            background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                            borderRadius: 2
                        }}
                    >
                        Refresh System Status
                    </Button>
                </Box>
            </Box>
        </DashboardLayout>
    );
};

export default SystemSettingsPage;