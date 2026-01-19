/** @format */

import { useCallback, useState } from "react";
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Avatar,
  Stack,
  Tooltip,
  Button,
  Chip
} from "@mui/material";
import { CalendarToday, AccessTime, LocationOn, FilterList } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import {
  DirectionsCar, LocalShipping,
  TwoWheeler,
} from "@mui/icons-material";
import ElectricRickshawIcon from '@mui/icons-material/ElectricRickshaw';
import { LiveMontoringFiltersModal } from "../../../components/Modals";
import { LiveMonitorFilterState, LiveMonitoringTableProps } from "../Types/livemontoringtype";
import { formatDate, formatTime } from "../../../utils/utils";


const LiveMonitoringTable: React.FC<LiveMonitoringTableProps> = ({
  data,
  page,
  rowsPerPage,
  total,
  onPageChange,
  onRowsPerPageChange,
  appliedFilters,
  onApplyFilters
}) => {
  const navigate = useNavigate();
  const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);

  // Data
  const livemontoring = data;


  const handleChangePage = useCallback(
    (_: unknown, newPage: number) => {
      onPageChange(newPage);
    },
    []
  );

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    onRowsPerPageChange(parseInt(event.target.value, 10));
    onPageChange(0);
  };

  const handleOpenFilters = useCallback(() => {
    setFiltersModalOpen(true);
  }, []);

  const handleApplyFilters = useCallback((newFilters: LiveMonitorFilterState) => {
    onApplyFilters(newFilters);
    onPageChange(0);
    setFiltersModalOpen(false);
  }, []);



  const getVehicleIcon = (type: string) => {
    switch (type) {
      case '4-Wheeler': return <DirectionsCar fontSize="small" />;
      case 'Heavy Vehicle': return <LocalShipping fontSize="small" />;
      case '2-Wheeler': return <TwoWheeler fontSize="small" />;
      case '3-Wheeler': return <ElectricRickshawIcon fontSize="small" />;
      default: return <DirectionsCar fontSize="small" />;
    }
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (appliedFilters.siteFilter !== "all") count++;
    if (appliedFilters.locationFilter !== "all") count++;
    if (appliedFilters.cameraFilter !== "all") count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  return (
    <Card sx={{
      p: 2,
      borderRadius: 0,
      height: "100%",
      display: "flex",
      flexDirection: "column",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
      border: "1px solid rgba(0, 119, 255, 0.1)"
    }}>
      {/* Header with summary counts */}
      <Box sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 1,
        flexWrap: 'wrap',
        gap: 1
      }}>
        <Box>
          <Typography variant="h6" fontWeight={600}>
            Live Detections
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Real-time vehicle monitoring data
          </Typography>
        </Box>
        <Stack direction="row" spacing={1} alignItems="center">
          {/* Filter Button with Badge */}
          <Tooltip title="Open Filters">
            <Button
              variant="outlined"
              size="small"
              startIcon={<FilterList />}
              onClick={handleOpenFilters}
              sx={{ position: 'relative', borderRadius: '5px', height: 40, width: 100 }}
            >
              Filters
              {activeFilterCount > 0 && (
                <Chip
                  label={activeFilterCount}
                  size="small"
                  color="primary"
                  sx={{
                    position: 'absolute',
                    top: -8,
                    right: -8,
                    height: 18,
                    minWidth: 18,
                    fontSize: '0.6rem'
                  }}
                />
              )}
            </Button>
          </Tooltip>
          {/* Action Buttons */}
        </Stack>
      </Box>

      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{
          border: '1px solid rgba(0, 119, 255, 0.2)',
          borderRadius: 1,
          '& .MuiTable-root': {
            borderCollapse: 'collapse',
            borderRadius: 0
          }
        }}
      >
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
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Sr No.
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Registration Number
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                License Plate Image
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Captured Date & Time
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Site Name
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Location Name
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1
              }}>
                Vehicle Type
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody sx={{
            '& .MuiTableCell-root': {
              borderRight: '1px solid rgba(0, 119, 255, 0.15)',
              '&:last-child': {
                borderRight: 'none',
              }
            }
          }}>
            {livemontoring?.length > 0 ? (
              livemontoring.map((detection, index) => (
                <TableRow
                  key={detection.id}
                  hover
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(0, 119, 255, 0.02)'
                    }
                  }}
                >
                  <TableCell sx={{
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    p: 1,
                  }}>
                    {page * rowsPerPage + index + 1}
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1,
                    cursor: 'pointer',
                    ":hover": { textDecoration: 'underline' },
                  }} onClick={() => navigate(`/vehicle-details/${detection.registration_number}`)}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar
                        sx={{
                          bgcolor: `#0077ff15`,
                          color: "#0077ff",
                          width: 30,
                          height: 30,
                        }}
                      >
                        {getVehicleIcon(detection.vehicle_type)}
                      </Avatar>
                      <Typography variant="body2" fontWeight={700}
                        sx={{
                          color: "#1a237e",
                          letterSpacing: 0.2
                        }}>
                        {detection.registration_number}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    p: 1,
                  }}>
                    <Box
                      sx={{
                        width: '100%',
                        height: { xs: 36, sm: 50 },
                        borderRadius: 0,
                        overflow: "hidden",
                        position: "relative",
                        border: '1px solid rgba(0, 119, 255, 0.2)',
                      }}
                    >
                      <Box
                        component="img"
                        src={`http://192.168.5.101:8001/${detection.license_plate_image}`}
                        alt="License Plate"
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "fill",
                          objectPosition: "center"
                        }}
                      />
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1,
                  }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 12, mr: 0.5, color: '#666' }} />
                        <Typography variant="body2" fontWeight={500}>
                          {formatDate(detection.captured_at)}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTime sx={{ fontSize: 12, mr: 0.5, color: '#666' }} />
                        <Typography variant="body2" color="text.secondary">
                          {formatTime(detection.captured_at)}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1,
                  }}>
                    {detection.camera.site.site_name}
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1,
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationOn sx={{ fontSize: 12, mr: 0.5, color: '#ff4444' }} />
                      <Typography variant="body2" fontWeight={500}>
                        {detection.camera.location.location_name}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1
                  }}>
                    {detection.vehicle_type}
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
                    <Typography variant="body2">
                      Try adjusting your filters.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[10, 15, 20]}
        component="div"
        count={total}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{
          '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
            fontSize: '0.875rem'
          }
        }}
      />

      <LiveMontoringFiltersModal
        open={filtersModalOpen}
        onClose={() => setFiltersModalOpen(false)}
        onApplyFilters={handleApplyFilters}
        initialFilters={appliedFilters}
      />
    </Card>
  );
};

export default LiveMonitoringTable;