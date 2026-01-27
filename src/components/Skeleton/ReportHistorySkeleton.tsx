/** @format */
import React from "react";
import {
  TableRow,
  TableCell,
  Box,
  Skeleton,
  Stack,
} from "@mui/material";

const ReportHistorySkeleton = () => {
  return (
    <TableRow>
      {/* File info column */}
      <TableCell>
        <Box>
          {/* File name row */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
            <Skeleton variant="circular" width={18} height={18} />
            <Skeleton variant="text" width="60%" height={18} />
          </Box>

          {/* Chips row */}
          <Stack direction="row" spacing={1} flexWrap="wrap" mb={0.5}>
            <Skeleton variant="rounded" width={60} height={20} />
            <Skeleton variant="rounded" width={80} height={20} />
          </Stack>

          {/* Meta info */}
          <Skeleton variant="text" width="40%" height={14} />
          <Skeleton variant="text" width="30%" height={14} />

          {/* Progress bar placeholder */}
          <Box sx={{ mt: 1 }}>
            <Skeleton variant="rectangular" height={6} width="100%" />
            <Skeleton variant="text" width="25%" height={14} />
          </Box>
        </Box>
      </TableCell>

      {/* Actions column */}
      <TableCell align="right">
        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
          <Skeleton variant="circular" width={28} height={28} />
          <Skeleton variant="circular" width={28} height={28} />
        </Stack>
      </TableCell>
    </TableRow>
  );
};

export default React.memo(ReportHistorySkeleton);
