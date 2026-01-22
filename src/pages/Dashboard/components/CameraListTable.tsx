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
          <Typography variant="h6" fontWeight={600}>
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
        {loading ? <CameraTableSkeleton /> :
          <TableContainer component={Paper} variant="outlined" sx={{
            '& .MuiTable-root': {
              borderCollapse: 'collapse',
            }
          }}>
            <Table sx={{ minWidth: 650 }} size="small">
              <TableHead sx={{
                background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)",
                '& .MuiTableCell-root': {
                  borderRight: '1px solid rgba(0, 119, 255, 0.15)',
                  '&:last-child': {
                    borderRight: 'none',
                  }
                }
              }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1 }}>Camera ID</TableCell>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1 }}>Site</TableCell>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1 }}>Location</TableCell>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1 }} align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody sx={{
                '& .MuiTableCell-root': {
                  borderRight: '1px solid rgba(0, 119, 255, 0.15)',
                  '&:last-child': {
                    borderRight: 'none',
                  }
                }
              }}
              >
                {cameraData?.length > 0 ? (
                  cameraData?.map((camera) => (
                    <TableRow
                      key={camera.camera_id}
                      hover
                      sx={{
                        '&:hover': {
                          backgroundColor: 'rgba(0, 119, 255, 0.02)',
                        },
                      }}
                    >
                      <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1 }}>
                        {camera.camera_id}
                      </TableCell>

                      <TableCell sx={{ whiteSpace: "nowrap", p: 1 }}>
                        {camera.site.site_name}
                      </TableCell>

                      <TableCell sx={{ whiteSpace: "nowrap", p: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff4444' }} />
                          {camera.location.location_name}
                        </Box>
                      </TableCell>

                      <TableCell sx={{ whiteSpace: "nowrap", p: 1 }}>
                        <Chip
                          label={camera.health_status}
                          size="small"
                          icon={camera.health_status === "online" ? <Wifi /> : <WifiOff />}
                          sx={{
                            bgcolor: getStatusColor(camera.health_status),
                            color: "#fff",
                            fontWeight: 500,
                            "& .MuiChip-icon": { color: "#fff" },
                            textTransform: "capitalize",
                          }}
                        />
                      </TableCell>

                      <TableCell align="center" sx={{ whiteSpace: "nowrap", p: 1 }}>
                        <Stack direction="row" spacing={0.5} justifyContent="center">
                          <IconButton
                            size="small"
                            color="primary"
                            title="View Details"
                            onClick={() => onViewDetails(camera)}
                            aria-label="View camera details"
                          >
                            <Visibility fontSize="small" />
                          </IconButton>

                          <IconButton
                            size="small"
                            color="success"
                            title="Live Feed"
                            onClick={() => onViewVideo(camera)}
                            disabled={camera.health_status !== "online"}
                          >
                            <PlayArrow fontSize="small" />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={9}
                      align="center"
                      sx={{
                        py: 6,
                        borderRight: "none",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 1,
                          color: "text.secondary",
                        }}
                      >
                        <Typography variant="h6" fontWeight={600}>
                          No records found
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        }

        <TablePagination
          rowsPerPageOptions={[8, 15, 20]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />

        {/* Summary */}
        <Box sx={{
          mt: 5,
          pt: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <Typography variant="caption" color="text.secondary">
            Showing {Math.min(rowsPerPage, cameraData?.length - page * rowsPerPage)} of {cameraData?.length} cameras
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {cameraData?.filter(cam => cam.health_status === "online").length} online
          </Typography>
        </Box>
      </Card>
    </>
  );
};

export default CameraListTable;