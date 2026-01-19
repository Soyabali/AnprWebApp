/** @format */

import { Box, Grid, Typography } from "@mui/material";
import { memo } from "react";
import { useNavigate } from "react-router-dom";
import {StatCardSkeleton} from "../../../components/Skeleton/StatCardSkeleton";

export interface DashboardStat {
    label: string;
    value: number | string;
    gradient: string;
    description?: string;
    icon?: string;
    path?: string;
}

interface DashboardStatsProps {
    loading?: boolean;
    data: DashboardStat[];
}

/* 🔹 Base styles extracted (not recreated per render) */
const cardBaseSx = {
    p: 2,
    borderRadius: 0,
    boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)",
    transition: "all 0.3s ease",
    position: "relative",
    overflow: "hidden",
    color: "white",
    "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: "0 8px 24px rgba(0, 119, 255, 0.15)",
    },
    minHeight: "100px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "10px"
};

const LiveMonitoringCount = ({ data, loading }: DashboardStatsProps) => {
    const navigate = useNavigate()
    return (
        <Grid container spacing={1}>
            {loading ?
                Array.from({ length: 5 }).map((_, i) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }} key={i}>
                        <StatCardSkeleton />
                    </Grid>
                ))
                :
                data.map((item, index) => (
                    <Grid
                        key={index}
                        size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}
                        onClick={() => item.path && navigate(item.path)}
                        sx={{
                            ...cardBaseSx,
                            background: item.gradient,
                            cursor: item.path ? "pointer" : "default",
                        }}
                    >
                        {/* Decorative circles in background */}
                        <Box
                            sx={{
                                position: "absolute",
                                top: -20,
                                right: -20,
                                width: 80,
                                height: 80,
                                borderRadius: "50%",
                                background: "rgba(255, 255, 255, 0.1)",
                                zIndex: 0,
                            }}
                        />
                        <Box
                            sx={{
                                position: "absolute",
                                bottom: -30,
                                left: -30,
                                width: 100,
                                height: 100,
                                borderRadius: "50%",
                                background: "rgba(255, 255, 255, 0.05)",
                                zIndex: 0,
                            }}
                        />

                        <Box sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            position: "relative",
                            zIndex: 1,
                        }}>
                            <Box sx={{ flex: 1 }}>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: "rgba(255, 255, 255, 0.9)",
                                        fontWeight: 500,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.5,
                                        mb: 0.5,
                                        fontSize: "0.8rem",
                                    }}
                                >
                                    {item.label}
                                </Typography>

                                <Typography
                                    variant="h5"
                                    fontWeight={700}
                                    sx={{
                                        background: "white",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        mb: 0.5,
                                        fontSize: { xs: "1.5rem", sm: "1.75rem" },
                                    }}
                                >
                                    {typeof item.value === "number" ? item.value.toLocaleString() : item.value}
                                </Typography>

                                {/* Description */}
                                {item.description && (
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            color: "rgba(255, 255, 255, 0.8)",
                                            fontSize: "0.7rem",
                                            display: "block",
                                        }}
                                    >
                                        {item.description}
                                    </Typography>
                                )}
                            </Box>

                            {/* Optional Icon - if not provided, show decorative element */}
                            {item.icon ? (
                                <Box
                                    sx={{
                                        width: 50,
                                        height: 50,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={item.icon}
                                        alt={item.label}
                                        sx={{ width: 40, height: 40, filter: "brightness(0) invert(1)" }}
                                    />
                                </Box>
                            ) : (
                                <Box
                                    sx={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: "50%",
                                        background: "rgba(255, 255, 255, 0.2)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        border: "2px solid rgba(255, 255, 255, 0.3)",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 20,
                                            height: 20,
                                            borderRadius: "50%",
                                            background: "white",
                                            opacity: 0.8,
                                        }}
                                    />
                                </Box>
                            )}
                        </Box>
                    </Grid>
                ))}
        </Grid>
    );
};

export default memo(LiveMonitoringCount);