import { Box, Card, Grid, Paper, Skeleton } from "@mui/material";




export function LiveMonitoringSkelton() {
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
            {/* Skeleton for Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Skeleton variant="text" width={200} height={30} />
                <Skeleton variant="text" width={100} height={20} />
            </Box>

            {/* Skeleton for Image */}
            <Skeleton
                variant="rectangular"
                height={250}
                sx={{ borderRadius: '5px', mb: 2 }}
            />

            {/* Skeleton for Details */}
            <Paper sx={{ p: 2, borderRadius: 1 }}>
                <Skeleton variant="text" width={150} height={25} sx={{ mb: 2 }} />

                <Grid container spacing={1}>
                    <Grid size={{ xs: 12, md: 7 }}>
                        {[1, 2, 3, 4].map((item) => (
                            <Box key={item} sx={{ mb: 1 }}>
                                <Skeleton variant="rectangular" height={48} sx={{ borderRadius: '5px' }} />
                            </Box>
                        ))}
                    </Grid>
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Skeleton variant="rectangular" height={117} sx={{ borderRadius: '5px', mb: 1 }} />
                        {[1, 2].map((item) => (
                            <Box key={item} sx={{ mb: 1 }}>
                                <Skeleton variant="rectangular" height={48} sx={{ borderRadius: '5px' }} />
                            </Box>
                        ))}
                    </Grid>
                </Grid>
            </Paper>
        </Card>
    );
}
