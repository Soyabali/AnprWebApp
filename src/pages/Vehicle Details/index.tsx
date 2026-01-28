/** @format */

import { useNavigate, useParams } from 'react-router-dom';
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
    Paper,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";


// Components
import VehicleCounts from './components/VehicleCounts'
import VehicleDetailsLeft from './components/VehicleDetailsLeft'
import TableHeader from './components/TableHeader';
import VehicleDetailsRow from './components/VehicleDetailsRow';
import { RegistrationNumberUpdate, VehicleFiltersModal } from '../../components/Modals/index';


// Hooks

// Types & Data
import { DetectionApiResponse, DetectionSummary, UpdateRegistrationPayload, VehicledetailsRecords, VehicleFilterState } from './types/vehicleDetailsType';
import { INITIAL_FILTER_STATE } from './constants/vehicleDetails';
import { useCallback, useEffect, useState } from 'react';
import { getApi, putApi } from '../../Repository/Api';
import endPoints from '../../Repository/apiConfig';
import { StatCardItem } from '../Dashboard/type/dashboard';
import CameraTableSkeleton from '../../components/Skeleton/CameraTableSkeleton';

const mapCountSummaryToStats = (
    summary: DetectionSummary
): StatCardItem[] => {
    return [
        {
            label: "Today",
            value: summary.today,
            gradient: "#1976d2",
            description: "Captured today",
        },
        {
            label: "This Week",
            value: summary.this_week,
            gradient: "#2e7d32",
            description: "Captured this week",
        },
        {
            label: "This Month",
            value: summary.this_month,
            gradient: "#ed6c02",
            description: "Captured this month",
        },
        {
            label: "This Year",
            value: summary.this_year,
            gradient: "#d32f2f",
            description: "Captured this year",
        },
        {
            label: "Total Records",
            value: summary.total_records,
            gradient: "#455a64",
            description: "All-time captured count",
        },
    ];
};

const Vehicledetails = () => {
    const navigate = useNavigate()
    const { id } = useParams()

    // State
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<VehicleFilterState>(INITIAL_FILTER_STATE);
    const [currentDetection, setCurrentDetection] = useState<VehicledetailsRecords | null>(null);
    const [monitoringData, setMonitoringData] = useState<VehicledetailsRecords[]>([]);
    const [stats, setStats] = useState<StatCardItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [editloading, setEditLoading] = useState(false);

    const [EditingModal, setEditingModal] = useState(false);


    const fetchMonitoring = async (id: any) => {
        if (!id) return;
        await getApi<DetectionApiResponse>(
            endPoints.getVehicleDetailsData(
                {
                    page: page + 1,
                    page_size: rowsPerPage,
                    search: appliedFilters.searchTerm,
                    duration: appliedFilters.durationFilter,
                    from_date: appliedFilters.fromDateFilter ?? undefined,
                    to_date: appliedFilters.toDateFilter ?? undefined,
                    location_name: appliedFilters.locationFilter,
                    site_name: appliedFilters.siteFilter,
                    camera_id: appliedFilters.cameraFilter,
                },
                id
            ),
            {
                setLoading,
                useAuth: true,
                errorMsg: "Failed to fetch vehicle data!",
                additionalFunctions: [
                    (res) => {
                        setCurrentDetection(res.data.detection_records.records[0] ?? null);
                        setMonitoringData(res.data.detection_records.records);
                        setStats(mapCountSummaryToStats(res.data.detection_summary));
                        setTotal(res.data?.detection_summary?.total_records ?? 0);
                    },

                ],
            }
        );
    };

    useEffect(() => {
        fetchMonitoring(id);
    }, [page, rowsPerPage, appliedFilters, id]);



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

    useEffect(() => {
        setPage(0);
    }, [appliedFilters]);


    const handleUpdateRegistrationNumber = useCallback(
        async (payload: Partial<UpdateRegistrationPayload>) => {
            if (!currentDetection) return;

            const updatedRecord = await putApi<VehicledetailsRecords>(
                endPoints.Updateregistrationnumber(currentDetection.registration_number),
                payload,
                {
                    setLoading: setEditLoading,
                    useAuth: true,
                    successMsg: "Vehicle number updated successfully",
                    errorMsg: "Failed to update vehicle number",
                }
            );

            if (updatedRecord) {
                setEditingModal(false);

                const timeoutId = setTimeout(() => {
                    navigate(
                        `/vehicle-details/${payload.new_plate_text}`,
                        { replace: true }
                    );
                    fetchMonitoring(payload.new_plate_text);
                }, 2000);

                return () => clearTimeout(timeoutId);
            }
        },
        [currentDetection, navigate]
    );



    const start = page * rowsPerPage + 1;
    const end = Math.min(start + monitoringData?.length - 1, total);



    return (
        <DashboardLayout>
            <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                    <IconButton
                        onClick={() => navigate(-1)}
                        sx={{
                            background: "rgba(0, 119, 255, 0.1)",
                            "&:hover": {
                                background: "rgba(0, 119, 255, 0.2)",
                            },
                        }}
                    >
                        <ArrowBackIcon sx={{ fontSize: "20px" }} />
                    </IconButton>
                    <Box>
                        <Typography component="h2"
                            sx={{
                                fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                                fontWeight: 600,
                                color: "text.primary",
                                lineHeight: 1.3,
                            }}>
                            Vehicle Details
                            <Chip
                                label={id}
                                size="small"
                                color="primary"
                                sx={{
                                    ml: 1,
                                    fontWeight: 600,
                                    fontSize: '0.9rem',
                                    height: 30,
                                    borderRadius: 0,
                                    letterSpacing: 2
                                }}
                            />
                        </Typography>
                    </Box>
                </Box>
                <Box>
                    <VehicleCounts data={stats} />
                </Box>

                <Grid container spacing={1} alignItems="stretch" sx={{ mt: 2 }} >
                    <Grid size={{ xs: 12, lg: 4.9 }}  >
                        <VehicleDetailsLeft
                            currentDetection={currentDetection}
                            loading={loading}
                            openModal={() => setEditingModal(true)}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, lg: 7.1 }}>
                        <Card sx={{
                            p: 2,
                            borderRadius: '5px',
                            height: "100%",
                            background: "#ffffff",
                            display: "flex",
                            flexDirection: "column",
                            boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
                        }}>
                            <TableHeader
                                onOpenFilters={handleOpenFilters}
                                appliedFilters={appliedFilters}
                                filteredCount={monitoringData.length}
                                totalCount={monitoringData.length}
                            />

                            {/* Table */}
                            {loading ?
                                <CameraTableSkeleton rows={rowsPerPage} header={6} />
                                :
                                <TableContainer component={Paper}
                                    variant="outlined"
                                    sx={{
                                        border: '1px solid rgba(0, 119, 255, 0.2)',
                                        borderRadius: 1,
                                        '& .MuiTable-root': {
                                            borderCollapse: 'collapse',
                                            borderRadius: 0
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
                                        <TableBody
                                            sx={{
                                                "& .MuiTableCell-root": {
                                                    borderBottom: "1px solid rgba(0, 119, 255, 0.15)",
                                                    px: { xs: 1, sm: 1.2 },
                                                    py: { xs: 0.75, sm: 1 },
                                                    fontSize: { xs: 12, sm: 13 },
                                                    whiteSpace: { xs: "nowrap", sm: "nowrap" },
                                                },
                                            }}
                                        >
                                            {monitoringData?.length > 0 ? (
                                                monitoringData
                                                    ?.map((record, index) => (
                                                        <VehicleDetailsRow
                                                            key={record.id}
                                                            record={record}
                                                            index={index}
                                                            page={page}
                                                            rowsPerPage={rowsPerPage}
                                                            selected={currentDetection?.id === record.id}
                                                            onSelect={() => setCurrentDetection(record)}
                                                        />
                                                    ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell
                                                        colSpan={6}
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
                            }
                            {/* Pagination */}
                            <Grid container spacing={2} alignItems="center">
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Showing {monitoringData?.length === 0 ? 0 : start}–{end} of {total} records
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 8 }}>
                                    <TablePagination
                                        rowsPerPageOptions={[10, 25, 50]}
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
            />
            <RegistrationNumberUpdate
                open={EditingModal}
                onClose={() => setEditingModal(false)}
                onSave={handleUpdateRegistrationNumber}
                vehicle={currentDetection}
                editloading={editloading}
            />
        </DashboardLayout>
    );
};

export default Vehicledetails;