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
    // Storage,
    People,
    Refresh,
    ArrowForward,
    MonitorHeart,
    Warning,
    Map,
    Explore,
    AssignmentTurnedIn,
    SmartToy,
} from "@mui/icons-material";
import { getApi } from "../../Repository/Api";
import endPoints from "../../Repository/apiConfig";
import { useEffect, useState } from "react";
import { SettingItem, SystemStatsResponse } from "./systemType";
import SettingsCardSkeleton from "../../components/Skeleton/StatCardSkeleton";


const mapCountSummaryToStats = (
    summary: SystemStatsResponse
): SettingItem[] => {
    return [
        {
            id: "project-management",
            title: "Project Management",
            description: "Add, edit, and manage project",
            icon: <AssignmentTurnedIn sx={{ fontSize: 28 }} />,
            path: "/system-settings/project-management",
            color: "#ff9800",
            gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
            badge: `1 Projects`,
            stats: [
                { label: "Active", value: `1` },
                { label: "Completed", value: `0` }
            ],
        },
        {
            id: "location-site-management",
            title: "Location & Site Management",
            description: "Manage camera locations, and sites",
            icon: <Map sx={{ fontSize: 28 }} />,
            path: "/system-settings/location-management",
            color: "#4caf50",
            gradient: "linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)",
            stats: [
                { label: "Locations", value: `${summary.data.location_site_management.locations}` },
                { label: "Sites", value: `${summary.data.location_site_management.sites}` }
            ]
        },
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
                { label: "Users", value: `${summary.data.user_management.total_users}` },
                { label: "Roles", value: `${summary.data.user_management.total_users}` }
            ],

        },
        {
            id: "camera-management",
            title: "Camera Management",
            description: "Add, edit, and configure surveillance cameras",
            icon: <Videocam sx={{ fontSize: 28 }} />,
            path: "/system-settings/camera-management",
            color: "#0077ff",
            gradient: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
            badge: `${summary.data.camera_management.total} Cameras`,
            stats: [
                { label: "Online", value: `${summary.data.camera_management.online}` },
                { label: "Offline", value: `${summary.data.camera_management.offline}` }
            ]
        },
        {
            id: "ai-algorithm-management",
            title: "AI Algorithm Management",
            description: "Manage AI models for ANPR, violations & classification",
            icon: <SmartToy sx={{ fontSize: 28 }} />,
            path: "/system-settings/ai-algorithm-management",
            color: "#9c27b0",
            gradient: "linear-gradient(135deg, #9c27b0 0%, #ce93d8 100%)",
            badge: "7 Models",
            stats: [
                { label: "Active", value: "5" },
                { label: "Inactive", value: "2" }
            ]
        },
        {
            id: "hotlist-management",
            title: "Hotlist Management",
            description: "Manage hotlist vehicles",
            icon: <Warning sx={{ fontSize: 28 }} />,
            path: "/system-settings/hotlist-management",
            color: "#ff3d00",
            gradient: "linear-gradient(135deg, #ff3d00 0%, #ff6e40 100%)",
            badge: `${summary.data.hotlist_management.total} Vehicles`,
            stats: [
                { label: "Active", value: `${summary.data.hotlist_management.active}` },
                { label: "Expired", value: `${summary.data.hotlist_management.expired}` },
            ]
        },
        {
            id: "map-management",
            title: "Map Management",
            description: "Configure interactive maps",
            icon: <Explore sx={{ fontSize: 28 }} />,
            path: "/system-settings/map-management",
            color: "#9c27b0",
            gradient: "linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)",
            badge: `Active Map: ${summary.data.map_management.active_provider}`,
            stats: [
                { label: "google", value: `${summary.data.map_management.providers[0]}` },
                { label: "leaflet", value: `${summary.data.map_management.providers[1]}` }
            ]
        },
        {
            id: "server-status",
            title: "Server Status & Health",
            description: "Monitor server performance and system health",
            icon: <MonitorHeart sx={{ fontSize: 28 }} />,
            path: "/system-settings/server-status",
            color: "#00c853",
            gradient: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
            badge: `${summary.data.server_status.uptime_percent} Uptime`,
            stats: [
                { label: "CPU", value: `${summary.data.server_status.cpu_usage_percent}` },
                { label: "Memory", value: `${summary.data.server_status.memory_usage_percent}` }
            ],
        },
        // {
        //     id: "storage-config",
        //     title: "Storage Configuration",
        //     description: "Configure storage settings and backup policies",
        //     icon: <Storage sx={{ fontSize: 28 }} />,
        //     path: "",
        //     color: "#ff9800",
        //     gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
        //     badge: `${summary.data.storage_configuration.total_storage_tb} TB`,
        //     stats: [
        //         { label: "Used", value: `${summary.data.storage_configuration.used_percent}` },
        //         { label: "Free", value: `${summary.data.storage_configuration.free_percent}` }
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
        //     badge: `${summary.data.notification_settings.active_rules} Active`,
        // },

    ];
};

const SystemSettingsPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [stats, setStats] = useState<SettingItem[]>([]);

    const handleItemClick = (item: SettingItem) => {
        navigate(item.path);
    };

    const fetchSystemSummary = async () => {
        await getApi<SystemStatsResponse>(
            endPoints.systemummary, {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to fetch system data!",
            additionalFunctions: [
                (res) => {
                    setStats(mapCountSummaryToStats(res));
                },
            ],
        }
        );
    };

    useEffect(() => {
        fetchSystemSummary();
    }, []);



    return (
        <DashboardLayout>
            <Box>
                <Box sx={{ mb: 1 }}>
                    <Typography component="h2"
                        sx={{
                            fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                            fontWeight: 600,
                            color: "text.primary",
                            lineHeight: 1.3,
                        }}>
                        System Settings
                    </Typography>
                </Box>
                <Grid container spacing={2}>
                    {loading
                        ? Array.from({ length: 8 }).map((_, i) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                                <SettingsCardSkeleton />
                            </Grid>
                        )) :
                        stats.length > 0 ?
                            stats.map((item) => (
                                <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                                    <Card
                                        onClick={() => handleItemClick(item)}
                                        sx={{
                                            p: 1.5,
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
                                            mb: 1
                                        }}>
                                            <Box sx={{
                                                width: 50,
                                                height: 50,
                                                borderRadius: '5px',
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
                                        <Typography variant="subtitle1" fontSize='15px' fontWeight={600} gutterBottom>
                                            {item.title}
                                        </Typography>
                                        <Typography variant="body2" fontSize='14px' color="text.secondary">
                                            {item.description}
                                        </Typography>

                                        {/* Stats if available */}
                                        {item.stats && (
                                            <Box sx={{ mt: 2, mb: 3 }}>
                                                <Grid container spacing={1}>
                                                    {item.stats.map((stat, index) => (
                                                        <Grid size={{ xs: 6 }} key={index}>
                                                            <Paper variant="outlined" sx={{
                                                                p: 1,
                                                                textAlign: "center",
                                                                borderRadius: 1,
                                                                background: "rgba(0, 0, 0, 0.02)"
                                                            }}>
                                                                <Typography variant="caption" fontWeight={600} color="text.secondary" display="block">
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
                                                bottom: 0,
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
                            )) :
                            <Grid size={{ sm: 12 }}>
                                <Box sx={{ display: "flex", alignItems: "center", justifyContent: 'center' }}>
                                    <Typography variant="h6" fontWeight={600}>
                                        No records found
                                    </Typography>
                                </Box>
                            </Grid>
                    }
                </Grid>


                {/* Quick Actions */}
                <Box sx={{ mt: 2, display: "flex", gap: 2, flexWrap: "wrap" }}>
                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        sx={{
                            background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                            borderRadius: '5px'
                        }}
                        onClick={() => fetchSystemSummary()}
                    >
                        Refresh System Status
                    </Button>
                </Box>
            </Box>
        </DashboardLayout>
    );
};

export default SystemSettingsPage;