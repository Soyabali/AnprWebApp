import { Card, Box, CardContent, Skeleton, Grid, Paper, Stack } from "@mui/material";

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

export function StatCardSkeleton() {
    return (
        <Card sx={{
            ...cardBaseSx,
            background: "white",
        }}>
            <CardContent>
                <Stack spacing={1}>
                    <Skeleton variant="text" width="40%" height={20} animation="wave" />
                    <Skeleton variant="text" width="60%" height={28} animation="wave" />
                    <Skeleton variant="rectangular" height={8} animation="wave" />
                </Stack>
            </CardContent>
        </Card>
    );
}


export function CardSkeleton() {
    return (
        <Card sx={{
            p: 2,
            borderRadius: 0,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            border: "1px solid rgba(0, 119, 255, 0.1)",
        }}>
            <CardContent>
                <Stack spacing={1}>
                    <Skeleton variant="text" width="40%" height={20} animation="wave" />
                    <Skeleton
                        variant="rectangular"
                        height={260}
                        sx={{ mt: 2, borderRadius: 2 }}
                        animation="wave"
                    />
                </Stack>
            </CardContent>
        </Card>
    );
}




export default function SettingsCardSkeleton() {
    return (
        <Card
            sx={{
                p: 2.5,
                borderRadius: "5px",
                border: "1px solid rgba(0, 0, 0, 0.08)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 2,
                }}
            >
                {/* Icon skeleton */}
                <Skeleton
                    variant="rectangular"
                    width={56}
                    height={56}
                    sx={{ borderRadius: 2 }}
                />

                {/* Badge skeleton */}
                <Skeleton
                    variant="rectangular"
                    width={80}
                    height={22}
                    sx={{ borderRadius: 10 }}
                />
            </Box>

            {/* Title */}
            <Skeleton variant="text" width="60%" height={24} />

            {/* Description (2 lines) */}
            <Skeleton variant="text" width="90%" height={18} />
            <Skeleton variant="text" width="75%" height={18} sx={{ mb: 2 }} />

            {/* Stats */}
            <Box sx={{ mt: 2, mb: 2 }}>
                <Grid container spacing={1}>
                    {[0, 1].map((i) => (
                        <Grid size={{ xs: 6 }} key={i}>
                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 1,
                                    textAlign: "center",
                                    borderRadius: 1,
                                    background: "rgba(0, 0, 0, 0.02)",
                                }}
                            >
                                <Skeleton variant="text" width="60%" height={14} />
                                <Skeleton variant="text" width="40%" height={18} />
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Arrow indicator */}
            <Skeleton
                variant="circular"
                width={20}
                height={20}
                sx={{
                    position: "absolute",
                    bottom: 8,
                    right: 16,
                }}
            />
        </Card>
    );
}

