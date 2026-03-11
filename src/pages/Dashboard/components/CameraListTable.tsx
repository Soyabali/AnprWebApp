/** @format */

import {
  Box,
  Typography,
  Card,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Button,
  Paper,
  Chip,
  Stack,
} from "@mui/material";
import {
  LocationOn,
  Wifi,
  WifiOff,
  Visibility,
  PlayArrow,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { getStatusColor } from "../../../utils/utils";
import { CameraTableRowProps } from "../type/dashboard";
import CameraTableSkeleton from "../../../components/Skeleton/CameraTableSkeleton";


const cardSx = {
  p: 2,
  borderRadius: '5px',
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "#ffffff",
  boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
};


const CameraListTable: React.FC<CameraTableRowProps> = ({
  cameraData,
  page,
  rowsPerPage,
  total,
  handleChangePage,
  handleChangeRowsPerPage,
  onViewDetails,
  onViewVideo,
  loading
}) => {
  const navigate = useNavigate()


  return (
    <>
      <Card sx={cardSx}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
              fontWeight: 600,
              color: "text.primary",
              lineHeight: 1.3,
            }}
          >
            Camera List
          </Typography>
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate('/system-settings/camera-management')}
            sx={{ textTransform: 'none', borderRadius: '5px', }}
          >
            View All Cameras
          </Button>
        </Box>
        {loading ?
          <CameraTableSkeleton />
          :
          <TableContainer component={Paper} variant="outlined" sx={{
            '& .MuiTable-root': {
              borderCollapse: 'collapse',
            }
          }}>
            <Table size="small">
              <TableHead sx={{
                background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)",
                borderBottom: "1px solid rgba(0,0,0,0.08)",
                "& .MuiTableCell-root": {
                  fontWeight: 600,
                  fontSize: { xs: 12, sm: 13 },
                  color: "black",
                  px: { xs: 1, sm: 1.2 },
                  py: 1,
                  whiteSpace: { xs: "normal", sm: "nowrap" }
                },
              }}>
                <TableRow>
                  {[
                    "Camera ID",
                    "Site",
                    "Location",
                    "Status",
                    "Actions",
                  ].map((label) => (
                    <TableCell
                      key={label}
                      align={label === "Actions" ? "center" : "left"}
                    >
                      {label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody
                sx={{
                  "& .MuiTableCell-root": {
                    borderBottom: "1px solid rgba(0, 119, 255, 0.15)",
                    px: { xs: 1, sm: 1.5 },
                    py: { xs: 0.75, sm: 1 },
                    fontSize: { xs: 12, sm: 13 },
                  },
                }}
              >
                {cameraData?.length > 0 ? (
                  cameraData.map((camera) => (
                    <TableRow
                      key={camera.camera_id}
                      hover
                      sx={{
                        "&:hover": {
                          backgroundColor: "rgba(25, 118, 210, 0.04)",
                        },
                      }}
                    >
                      {/* Camera ID */}
                      <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                        {camera.camera_id}
                      </TableCell>

                      {/* Site */}
                      <TableCell
                        sx={{
                          whiteSpace: { xs: "normal", md: "nowrap" },
                          maxWidth: 160,
                        }}
                      >
                        {camera.site.site_name}
                      </TableCell>

                      {/* Location (hide on very small screens) */}
                      <TableCell
                        sx={{
                          // display: { xs: "none", sm: "table-cell" },
                          maxWidth: 200,
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                          <LocationOn sx={{ fontSize: 14, color: "#e53935" }} />
                          <Typography
                            variant="body2"
                            sx={{
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {camera.location.location_name}
                          </Typography>
                        </Box>
                      </TableCell>

                      {/* Status */}
                      <TableCell>
                        <Chip
                          label={camera.health_status}
                          size="small"
                          icon={camera.health_status === "online" ? <Wifi /> : <WifiOff />}
                          sx={{
                            height: 22,
                            fontSize: 11,
                            fontWeight: 500,
                            bgcolor: getStatusColor(camera.health_status),
                            color: "#fff",
                            "& .MuiChip-icon": { color: "#fff", fontSize: 14 },
                            textTransform: "capitalize",
                          }}
                        />
                      </TableCell>

                      {/* Actions */}
                      <TableCell align="center">
                        <Stack direction="row" spacing={0.5} justifyContent="center">
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => onViewDetails(camera)}
                            aria-label="View camera details"
                          >
                            <Visibility fontSize="small" />
                          </IconButton>

                          <IconButton
                            size="small"
                            color="success"
                            onClick={() => onViewVideo(camera)}
                            disabled={camera.health_status !== "online"}
                            aria-label="View live feed"
                          >
                            <PlayArrow fontSize="small" />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <Typography
                        sx={{
                          fontSize: 14,
                          fontWeight: 500,
                          color: "text.secondary",
                        }}
                      >
                        No records found
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>

            </Table>
          </TableContainer>
        }

        {total > 6 && (
          <TablePagination
            rowsPerPageOptions={[6]}
            component="div"
            count={total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )}
      </Card>
    </>
  );
};

export default CameraListTable;