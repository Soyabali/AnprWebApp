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
      case 'four-wheeler': return <DirectionsCar fontSize="small" />;
      case 'heavy_vehicle': return <LocalShipping fontSize="small" />;
      case 'two-wheeler': return <TwoWheeler fontSize="small" />;
      case 'three-wheeler': return <ElectricRickshawIcon fontSize="small" />;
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
      borderRadius: '5px',
      height: "100%",
      background: "#ffffff",
      display: "flex",
      flexDirection: "column",
      boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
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
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
              fontWeight: 600,
              color: "text.primary",
              lineHeight: 1.3,
            }}
          >
            Live Detections
          </Typography>
          <Typography variant="caption" fontSize="0.7rem" color="text.secondary">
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
              sx={{ position: 'relative', fontWeight: "700", borderRadius: '5px', height: 35, width: 100 }}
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
        <Table size="small">
          <TableHead sx={{
            background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)",
            borderBottom: "1px solid rgba(0,0,0,0.08)",
            "& .MuiTableCell-root": {
              fontWeight: 600,
              fontSize: { xs: 12, sm: 13 },
              color: "black",
              px: { xs: 1, sm: 1.2 },
              py: { xs: 0.75, sm: 1 },
              whiteSpace: { xs: "nowrap", sm: "nowrap" }
            },
          }}>
            <TableRow>
              {[
                "Sr No.",
                "Reg. No.",
                "Plate",
                "Captured",
                "Site",
                "Location",
                "Vehicle Type",
              ].map((label) => (
                <TableCell
                  key={label}
                  align='left'
                >
                  {label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody sx={{
            "& .MuiTableCell-root": {
              borderBottom: "1px solid rgba(0, 119, 255, 0.15)",
              px: { xs: 1, sm: 1.2 },
              py: { xs: 0.75, sm: 1 },
              fontSize: { xs: 12, sm: 13 },
              whiteSpace: { xs: "nowrap", sm: "nowrap" },
            },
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
                  <TableCell sx={{ fontWeight: 600, }}>
                    {page * rowsPerPage + index + 1}
                  </TableCell>

                  <TableCell
                    sx={{
                      cursor: "pointer",
                      "&:hover .reg": { textDecoration: "underline" },
                    }}
                    onClick={() =>
                      navigate(`/vehicle-details/${detection.registration_number}`)
                    }
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar
                        sx={{
                          bgcolor: "#1976d215",
                          color: "#1976d2",
                          width: 25,
                          height: 25,
                        }}
                      >
                        {getVehicleIcon(detection.vehicle_type)}
                      </Avatar>

                      <Typography
                        className="reg"
                        sx={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#1a237e",
                          letterSpacing: 0.3,
                        }}
                      >
                        {detection.registration_number}
                      </Typography>
                    </Box>
                  </TableCell>


                  <TableCell>
                    <Box
                      sx={{
                        width: "100%",
                        height: 36,
                        borderRadius: 0,
                        overflow: "hidden",
                        border: "1px solid rgba(0,0,0,0.1)",
                        bgcolor: "#fafafa",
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
                        }}
                      />
                    </Box>
                  </TableCell>


                  <TableCell>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 12, color: "text.secondary" }} />
                        <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                          {formatDate(detection.captured_at)}
                        </Typography>
                      </Box>

                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <AccessTime sx={{ fontSize: 11, color: "text.secondary" }} />
                        <Typography sx={{ fontSize: 11, color: "text.secondary" }}>
                          {formatTime(detection.captured_at)}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>



                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {detection.camera.site.site_name}
                    </Typography>
                  </TableCell>


                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationOn sx={{ fontSize: 12, mr: 0.5, color: '#ff4444' }} />
                      <Typography variant="body2" fontWeight={500}>
                        {detection.camera.location.location_name}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                  }}>
                    {detection?.vehicle_type
                      ?.replace("-", " ")
                      ?.replace(/\b\w/g, char => char.toUpperCase())}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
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
                      color: "",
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
            fontSize: '0.8rem'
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