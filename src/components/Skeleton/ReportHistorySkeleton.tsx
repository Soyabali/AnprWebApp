import { Box, Skeleton, Stack } from "@mui/material";

const ReportHistorySkeleton = () => {
  return (
    <Box
      sx={{
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        p: 2,
        mb: 2,
        backgroundColor: "#fff",
      }}
    >
      {/* Top row: File name + actions */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row" spacing={1} alignItems="center">
          <Skeleton variant="rectangular" width={24} height={24} />
          <Skeleton variant="text" width={260} height={24} />
        </Stack>

        <Stack direction="row" spacing={2}>
          <Skeleton variant="circular" width={24} height={24} />
          <Skeleton variant="circular" width={24} height={24} />
        </Stack>
      </Stack>

      {/* Middle row: chips */}
      <Stack direction="row" spacing={1} mt={1}>
        <Skeleton variant="rounded" width={50} height={22} />
        <Skeleton variant="rounded" width={90} height={22} />
        <Skeleton variant="text" width={60} height={22} />
      </Stack>

      {/* Bottom row: records count */}
      <Skeleton variant="text" width={120} height={18} sx={{ mt: 0.5 }} />
    </Box>
  );
};

export default ReportHistorySkeleton;
