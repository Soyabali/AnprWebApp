/** @format */
import { memo } from "react";
import { Box, Grid, Typography } from "@mui/material";

export interface DashboardStat {
    label: string;
    value: number | string;
    icon: string;
    gradient: string;
}

interface DashboardStatsProps {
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
};

const DashboardStats = ({ data }: DashboardStatsProps) => {
    return (
        <Grid container spacing={1}
        >
            {data.map((item) => (
                <Grid
                    size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}
                    key={item.label}
                    sx={{
                        ...cardBaseSx,
                        background: item.gradient,
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start"
                        }}
                    >
                        <Box sx={{ flex: 1 }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: "white",
                                    fontWeight: 500,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                    mb: 0.5,
                                }}
                            >
                                {item.label}
                            </Typography>

                            <Typography
                                variant="h5"
                                fontWeight={700}
                                sx={{
                                    background: 'white',
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    mb: 0,
                                }}
                            >
                                {typeof item.value === "number" ? item.value.toLocaleString() : item.value}
                            </Typography>
                        </Box>

                        {/* Icon */}
                        <Box
                            sx={{
                                width: 50,
                                height: 50,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                 flexShrink: 0,
                            }}
                        >
                            <Box
                                component="img"
                                src={item.icon}
                                alt={item.label}
                                sx={{ width: 40, height: 40 }}
                            />
                        </Box>
                    </Box>
                </Grid>
            ))}
        </Grid>
    );
};

export default memo(DashboardStats);
