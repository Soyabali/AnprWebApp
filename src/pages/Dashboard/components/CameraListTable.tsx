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
import { Camera } from "../../System Settings/Camera Management/types/camera";


// Define TypeScript interfaces

export interface CameraDetailsModalProps {
  open: boolean;
  onClose: () => void;
  camera: Camera | null;
  handleViewVideo: (camera: Camera) => void;
}

export interface VideoFeedModalProps {
  open: boolean;
  onClose: () => void;
  camera: Camera | null;
}

interface CameraTableRowProps {
  loading: boolean;
  cameraData: Camera[];
  page: number;
  rowsPerPage: number;
  total: number;
  handleChangePage: (
    event: unknown,
    newPage: number
  ) => void;
  handleChangeRowsPerPage: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;

  onViewDetails: (camera: Camera) => void;
  onViewVideo: (camera: Camera) => void;
}





const CameraListTable: React.FC<CameraTableRowProps> = ({
  loading,
  cameraData,
  page,
  rowsPerPage,
  total,
  handleChangePage,
  handleChangeRowsPerPage,
  onViewDetails,
  onViewVideo,
}) => {
  const navigate = useNavigate()


  return (
    <>

      <Card sx={{ p: 2, borderRadius: 0, height: "100%", display: "flex", flexDirection: "column", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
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
              {loading && (
                <TableRow>
                  <TableCell align="center" sx={{ py: 6 }}>
                    <Typography variant="body1">Loading cameras...</Typography>
                  </TableCell>
                </TableRow>
              )}

              {!loading && cameraData?.length > 0 && (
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
                      {camera.site_id}
                    </TableCell>

                    <TableCell sx={{ whiteSpace: "nowrap", p: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff4444' }} />
                        {camera.location}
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
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[8, 15, 20]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        // sx={{ borderTop: '1px solid rgba(0, 0, 0, 0.12)' }}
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