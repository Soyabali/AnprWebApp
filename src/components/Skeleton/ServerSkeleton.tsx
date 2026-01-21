import { Box, Card, CardContent, Grid, Skeleton } from "@mui/material";

export const MetricCardSkeleton = () => (
  <Card sx={{ borderRadius: '5px', border: '1px solid #e2e8f0' }}>
    <CardContent sx={{ p: 2.5 }}>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Skeleton variant="text" width={120} height={24} />
        <Skeleton variant="circular" width={32} height={32} />
      </Box>

      <Skeleton variant="text" width="60%" height={40} />
      <Skeleton variant="text" width="80%" height={18} />

      <Box mt={2}>
        <Skeleton variant="text" width={60} height={16} />
        <Skeleton variant="rectangular" height={8} sx={{ borderRadius: 4 }} />
      </Box>
    </CardContent>
  </Card>
);


export const InfoItemSkeleton = () => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      p: 1.5,
      borderRadius: '5px',
      backgroundColor: '#f8fafc',
      border: '1px solid #e2e8f0',
    }}
  >
    <Skeleton variant="circular" width={40} height={40} />
    <Box flex={1}>
      <Skeleton variant="text" width="40%" height={14} />
      <Skeleton variant="text" width="70%" height={20} />
    </Box>
  </Box>
);



export const SectionSkeleton = ({ rows = 6 }: { rows?: number }) => (
  <Card
    sx={{
      borderRadius: '5px',
      border: '1px solid #e2e8f0',
      height: '100%',
    }}
  >
    <CardContent>
      <Box display="flex" alignItems="center" gap={1.5} mb={3}>
        <Skeleton variant="circular" width={24} height={24} />
        <Skeleton variant="text" width={180} height={28} />
      </Box>

      <Grid container spacing={2}>
        {Array.from({ length: rows }).map((_, i) => (
          <Grid size={{ xs: 12, sm: 6 }} key={i}>
            <InfoItemSkeleton />
          </Grid>
        ))}
      </Grid>

      <Box mt={3}>
        <Skeleton variant="text" width={200} height={20} />
        <Skeleton variant="rectangular" height={8} sx={{ borderRadius: 4 }} />
      </Box>
    </CardContent>
  </Card>
);
