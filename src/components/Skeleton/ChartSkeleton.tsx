import { Box, Skeleton } from "@mui/material";

export function ChartSkeleton() {
  return (
    <Box sx={{ height: 320, p: 2 }}>
      {/* <Skeleton variant="text" width="30%" height={24} /> */}
      <Skeleton
        variant="rectangular"
        height={260}
        sx={{ mt: 2, borderRadius: 2 }}
        animation="wave" 
      />
    </Box>
  );
}



export function PieChartSkeleton() {
  return (
    <Box sx={{ height: 300, p: 2 }}>
      <Skeleton variant="circular" width={160} height={160} sx={{ mx: "auto" }} animation="wave" />
      <Skeleton variant="text" width="60%" sx={{ mx: "auto", mt: 2 }} animation="wave" />
      {/* <Skeleton variant="text" width="40%" sx={{ mx: "auto" }} /> */}
    </Box>
  );
}
