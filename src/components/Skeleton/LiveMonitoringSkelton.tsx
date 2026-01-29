/** @format */

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Skeleton,
  Card,
  Box,
  Grid,
} from "@mui/material";

interface LiveMonitoringTableSkeletonProps {
  rows?: number;
  header?: number;
}

export function LiveMonitoringTableSkeleton({ rows = 10, header = 5, }: LiveMonitoringTableSkeletonProps) {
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
      {/* Header */}
      <Box sx={{ mb: 1 }}>
        <Skeleton variant="text" width={200} height={30} />
        <Skeleton variant="text" width={300} height={18} />
      </Box>

      {/* Table */}
      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{
          border: '1px solid rgba(0, 119, 255, 0.2)',
          borderRadius: 1,
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow sx={{ background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)" }}>
              {Array.from({ length: header }).map((_, i) => (
                <TableCell key={i}>
                  <Skeleton variant="text" width="80%" animation="wave" />
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {Array.from({ length: rows }).map((_, row) => (
              <TableRow key={row}>
                {Array.from({ length: header}).map((_, cell) => (
                  <TableCell key={cell}>
                    <Skeleton variant="text" animation="wave" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination Skeleton */}
      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Skeleton variant="text" width={250} />
        <Skeleton variant="text" width={300} />
      </Box>
    </Card>
  );
}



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
      {/* Header */}
      <Box sx={{ mb: 1 }}>
        <Skeleton variant="text" width={200} height={30} />
      </Box>

      {/* Skeleton for Image */}
      <Skeleton
        variant="rectangular"
        height={250}
        sx={{ borderRadius: '5px', mb: 2, animation: "wave" }}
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




export function VehicleClassificationSkelton() {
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
      {/* Header */}
      <Box sx={{ mb: 1 }}>
        <Skeleton variant="text" width={200} height={30} />
        <Skeleton variant="text" width={300} height={16} />
      </Box>

      {/* Skeleton for Image */}
      <Skeleton
        variant="rectangular"
        height={250}
        sx={{ borderRadius: '5px', mb: 2, animation: "wave" }}
      />

      {/* Skeleton for Details */}
      <Paper sx={{ p: 2, borderRadius: 1 }}>
        <Skeleton variant="text" width={150} height={25} sx={{ mb: 2 }} />

        <Grid container spacing={1}>
          <Grid size={{ xs: 12, md: 12 }}>
            {[1, 2, 3, 4, 5].map((item) => (
              <Box key={item} sx={{ mb: 1 }}>
                <Skeleton variant="rectangular" height={48} sx={{ borderRadius: '5px' }} />
              </Box>
            ))}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            {[1,].map((item) => (
              <Box key={item} sx={{ mb: 1 }}>
                <Skeleton variant="rectangular" height={48} sx={{ borderRadius: '5px' }} />
              </Box>
            ))}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            {[1,].map((item) => (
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