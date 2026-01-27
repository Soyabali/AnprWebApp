/** @format */
import { memo } from "react";
import { Box, Card, Grid, Typography } from "@mui/material";
import { DashboardStatsProps } from "../type/dashboard";


const cardBaseSx = {
    // p: 2,
    borderRadius: '5px',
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

const DashboardStats = ({ data }: DashboardStatsProps) => {
    return (
        <Grid container spacing={1}
        >
            {data.map((item) => (
                <Grid
                    size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}
                    key={item.label}
                >
                    <Card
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
                                        fontSize: {
                                            xs: "0.75rem",
                                            sm: "0.875rem",
                                            md: "1rem",
                                            lg: "0.8rem"
                                        },
                                    }}
                                >
                                    {item.label}
                                </Typography>

                                <Typography
                                    variant="h5"
                                    fontWeight={800}
                                    sx={{
                                        background: "white",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        mb: 0.5,
                                        fontSize: { xs: "1rem", sm: "1.3rem" },
                                    }}
                                >
                                    {typeof item.value === "number" ? item.value.toLocaleString() : item.value}
                                </Typography>
                                {item.description && (
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            color: "white",
                                            display: "block",
                                            fontSize: {
                                                xs: "0.75rem",
                                                sm: "0.85rem",
                                                md: "0.5rem",
                                                lg: "0.7rem",
                                            },
                                        }}
                                    >
                                        {item.description}
                                    </Typography>
                                )}
                            </Box>

                            {/* Icon */}
                            <Box
                                sx={{
                                    width: 35,
                                    height: 35,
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
                                    sx={{ width: 35, height: 35 }}
                                />
                            </Box>
                        </Box>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
};

export default memo(DashboardStats);
