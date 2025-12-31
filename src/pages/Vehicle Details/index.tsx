/** @format */

import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import {
    Box,
    Card,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Grid,
    IconButton,
    Chip,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";


// Components
import VehicleCounts from './components/VehicleCounts'
import VehicleDetailsLeft from './components/VehicleDetailsLeft'
import TableHeader from './components/TableHeader';
import VehicleDetailsRow from './components/VehicleDetailsRow';
import { VehicleFiltersModal } from '../../components/Modals/index';


// Hooks
import { useFilteredRecords, useUniqueValues } from './hooks/useQueryFilters';

// Types & Data
import { Vehicledetailstype, VehicleFilterState } from './types/vehicleDetailsType';
import { SAMPLE_QUERY_RECORDS, INITIAL_FILTER_STATE } from './constants/vehicleDetails';
import { useCallback, useEffect, useState } from 'react';

const monitoringCount = [
    {
        label: "Today",
        value: "5",
        gradient: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
        description: "Captured today",
    },
    {
        label: "This Week",
        value: "30",
        gradient: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
        description: "Captured this week",
    },
    {
        label: "This Month",
        value: "100",
        gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
        description: "Captured this month",
    },
    {
        label: "This Year",
        value: "1000",
        gradient: "linear-gradient(135deg, #ff4081 0%, #ff6b6b 100%)",
        description: "Captured this year",
    },
    {
        label: "Total Records",
        value: "1050",
        gradient: "linear-gradient(135deg, #009688 0%, #4db6ac 100%)",
        description: "All-time captured count",
    },
];

const Vehicledetails = () => {
    const navigate = useNavigate()


    // State
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<VehicleFilterState>(INITIAL_FILTER_STATE);

    // Data
    const queryRecords: Vehicledetailstype[] = SAMPLE_QUERY_RECORDS.map(record => ({
        ...record,
    }));

    // Hooks
    const filteredRecords = useFilteredRecords(queryRecords, appliedFilters);
    const uniqueValues = useUniqueValues(queryRecords);

    // Event Handlers
    const handleChangePage = useCallback(
        (_: unknown, newPage: number) => {
            setPage(newPage);
        },
        []
    );

    const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    }, []);

    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);

    const handleApplyFilters = useCallback((newFilters: VehicleFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0); // Reset to first page when filters change
    }, []);

    // Reset page when filters change
    useEffect(() => {
        setPage(0);
    }, [appliedFilters]);


    return (
        <DashboardLayout>
            <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <IconButton
                        onClick={() => navigate(-1)}
                        sx={{
                            background: "rgba(0, 119, 255, 0.1)",
                            "&:hover": {
                                background: "rgba(0, 119, 255, 0.2)",
                            },
                        }}
                    >
                        <ArrowBackIcon />
                    </IconButton>
                    <Box>
                        <Typography variant="h5" fontWeight={700}>
                            Vehicle Details   <Chip
                                label="MH 46 X 9996"
                                size="small"
                                color="primary"
                                sx={{
                                    ml: 1,
                                    fontWeight: 600,
                                    fontSize: '1rem',
                                    height: 30,
                                    borderRadius: 0
                                }}
                            />
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ mt: 2 }}>
                    <VehicleCounts data={monitoringCount} />
                </Box>

                <Grid container spacing={1} alignItems="stretch" sx={{ mt: 2 }} >
                    <Grid size={{ xs: 12, lg: 6 }}  >
                        <VehicleDetailsLeft />
                    </Grid>

                    <Grid size={{ xs: 12, lg: 6 }}>
                        <Card sx={{
                            borderRadius: 0,
                            border: "1px solid rgba(0, 119, 255, 0.1)",
                            boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)",
                            overflow: "hidden"
                        }}>
                            {/* Table Header with Filter Button */}
                            <TableHeader
                                onOpenFilters={handleOpenFilters}
                                appliedFilters={appliedFilters}
                                filteredCount={filteredRecords.length}
                                totalCount={queryRecords.length}
                            />

                            {/* Table */}
                            <TableContainer sx={{
                                border: '1px solid rgba(0, 119, 255, 0.2)',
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
                                            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                                                Sr No.
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Registration Number</TableCell>
                                            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>License Plate</TableCell>
                                            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Date & Time</TableCell>
                                            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Site Name</TableCell>
                                            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Camera Location</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody
                                        sx={{
                                            "& .MuiTableCell-root": {
                                                borderRight: "1px solid rgba(0, 119, 255, 0.15)",
                                                "&:last-child": {
                                                    borderRight: "none",
                                                },
                                            },
                                        }}
                                    >
                                        {filteredRecords.length > 0 ? (
                                            filteredRecords
                                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                                .map((record, index) => (
                                                    <VehicleDetailsRow
                                                        key={record.id}
                                                        record={record}
                                                        index={index}
                                                        page={page}
                                                        rowsPerPage={rowsPerPage}
                                                    />
                                                ))
                                        ) : (
                                            <TableRow>
                                                <TableCell
                                                    colSpan={8} // ⚠️ set this to TOTAL NUMBER OF COLUMNS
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
                                                            Try adjusting your filters or search keywords.
                                                        </Typography>
                                                    </Box>
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>

                                </Table>
                            </TableContainer>

                            {/* Pagination */}
                            <Grid container spacing={2} alignItems="center" sx={{ p: 1 }}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary" align="left">
                                        Last updated: Today at 15:45 IST
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TablePagination
                                        rowsPerPageOptions={[10, 25, 50]}
                                        component="div"
                                        count={filteredRecords.length}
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
                                </Grid>
                            </Grid>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
            <VehicleFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplyFilters}
                initialFilters={appliedFilters}
                uniqueSites={uniqueValues.sites}
                uniqueLocations={uniqueValues.locations}
            />
        </DashboardLayout>
    );
};

export default Vehicledetails;