/** @format */

import { useCallback, memo, useMemo, useState } from "react";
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
  Stack,
  Tooltip,
  Button,
  Chip,
  Avatar
} from "@mui/material";
import { CalendarToday, AccessTime, LocationOn, FilterList } from "@mui/icons-material";
import { VehicleClassficationTableProps, VehicleClassifiedFilterState } from "../types/vehicleclassficationType";
import {
  DirectionsCar, LocalShipping,
  TwoWheeler,
} from "@mui/icons-material";
import ElectricRickshawIcon from '@mui/icons-material/ElectricRickshaw';
import { VehicleclassifiedFiltersModal, VehicleImagePreviewModal } from "../../../components/Modals";
import { formatDate, formatTime } from "../../../utils/utils";

// Memoized table row component
const TableRowItem = memo(({ detection, index, page, rowsPerPage }: any) => {

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case '4-Wheeler': return <DirectionsCar fontSize="small" />;
      case 'Heavy Vehicle': return <LocalShipping fontSize="small" />;
      case '2-Wheeler': return <TwoWheeler fontSize="small" />;
      case '3-Wheeler': return <ElectricRickshawIcon fontSize="small" />;
      default: return <DirectionsCar fontSize="small" />;
    }
  };

  const [previewModalOpen, setPreviewModalOpen] = useState<boolean>(false);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);


  return (
    <>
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
        }}>
          {page * rowsPerPage + index + 1}
        </TableCell>

        <TableCell sx={{
          whiteSpace: "nowrap",
          p: 1,
        }}>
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
            <Typography variant="body2"
              sx={{
                fontSize: 12,
                fontWeight: 600,
                color: "#1a237e",
                letterSpacing: 0.2
              }}>
              {detection.vehicle_type}
            </Typography>
          </Box>
        </TableCell>

        <TableCell>
          <Box
            sx={{
              width: '100%',
              height: { xs: 36, sm: 36 },
              borderRadius: 0,
              overflow: "hidden",
              border: '1px solid rgba(0, 119, 255, 0.2)',
            }}
          >
            <Box
              component="img"
              src={`http://192.168.5.101:8001/${detection.vehicle_image}`}
              alt="vehicle img"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "fill",
                cursor: "pointer",
              }}
              onClick={() => {
                setSelectedVehicle(detection);
                setPreviewModalOpen(true);
              }}
            />

          </Box>
        </TableCell>

        <TableCell>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CalendarToday sx={{ fontSize: 12, color: "text.secondary" }} />
              <Typography variant="body2" fontWeight={500}>
                {formatDate(detection.captured_at)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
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
      </TableRow>
      <VehicleImagePreviewModal
        open={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
        vehicleData={selectedVehicle}
      />
    </>
  );
});

TableRowItem.displayName = 'TableRowItem';


const VehicleClassficationTable: React.FC<VehicleClassficationTableProps> = ({
  data,
  page,
  rowsPerPage,
  total,
  onPageChange,
  onRowsPerPageChange,
  appliedFilters,
  onApplyFilters,
}) => {
  const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);




  const handleChangePage = useCallback(
    (_: unknown, newPage: number) => {
      onPageChange(newPage);
    },
    [onPageChange]
  );


  const handleChangeRowsPerPage = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onRowsPerPageChange(parseInt(event.target.value, 10));
      onPageChange(0);
    },
    [onRowsPerPageChange, onPageChange]
  );


  const handleOpenFilters = useCallback(() => {
    setFiltersModalOpen(true);
  }, []);

  const handleApplyFilters = useCallback((newFilters: VehicleClassifiedFilterState) => {
    onApplyFilters(newFilters);
    onPageChange(0);
    setFiltersModalOpen(false);
  }, [onApplyFilters, onPageChange]);



  const getActiveFilterCount = useMemo(() => {
    let count = 0;
    if (appliedFilters.vehicleTypeFilter !== "all") count++;
    if (appliedFilters.siteFilter !== "all") count++;
    if (appliedFilters.locationFilter !== "all") count++;
    if (appliedFilters.cameraFilter !== "all") count++;
    return count;
  }, [appliedFilters]);

  const tableRows = useMemo(() => {
    return data.map((detection, index) => (
      <TableRowItem
        key={detection.id}
        detection={detection}
        index={index}
        page={page}
        rowsPerPage={rowsPerPage}
      />
    ));
  }, [data, page, rowsPerPage]);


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
            Vehicle Classification Records
          </Typography>
          <Typography variant="caption" fontSize="0.7rem" color="text.secondary">
            Latest classified vehicle detections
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
              sx={{ position: 'relative', borderRadius: '5px', height: 35, width: 100 }}
            >
              Filters
              {getActiveFilterCount > 0 && (
                <Chip
                  label={getActiveFilterCount}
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
                "Vehicle Type",
                "Vehicle Image",
                "Captured",
                "Site",
                "Location",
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
            {data?.length > 0 ? (
              tableRows
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                  <Typography variant="h6" fontWeight={600}>
                    No records found
                  </Typography>
                  <Typography variant="body2">
                    Try adjusting your filters.
                  </Typography>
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


      <VehicleclassifiedFiltersModal
        open={filtersModalOpen}
        onClose={() => setFiltersModalOpen(false)}
        onApplyFilters={handleApplyFilters}
        initialFilters={appliedFilters}
      />
    </Card>
  );
};

export default VehicleClassficationTable;