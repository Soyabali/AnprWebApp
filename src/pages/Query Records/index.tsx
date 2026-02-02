/** @format */

import { useState, useCallback, useEffect } from "react";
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
    Paper,
} from "@mui/material";

// Components
import TableHeader from './components/TableHeader';
import QueryRecordRow from './components/QueryRecordRow';
import { QueryRecodFiltersModal, } from '../../components/Modals/index';

// Types & Data
import { QueryRecord, QueryRecordFilterState, QueryRecordsResponse } from './types/queryRecords';
import { INITIAL_FILTER_STATE } from './constants/queryRecords';
import { useNavigate } from "react-router-dom";
import { getApi } from "../../Repository/Api";
import endPoints from "../../Repository/apiConfig";
import CameraTableSkeleton from "../../components/Skeleton/CameraTableSkeleton";

// Storage keys for persisting state
const STORAGE_KEYS = {
    PAGE: 'queryRecords_page',
    ROWS_PER_PAGE: 'queryRecords_rowsPerPage',
    FILTERS: 'queryRecords_filters',
};

// Helper functions for state persistence
const saveToStorage = (key: string, value: any) => {
    try {
        sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Failed to save to sessionStorage:', error);
    }
};

const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
    try {
        const stored = sessionStorage.getItem(key);
        return stored ? JSON.parse(stored) : defaultValue;
    } catch (error) {
        console.error('Failed to load from sessionStorage:', error);
        return defaultValue;
    }
};

const QueryRecordsPage = () => {
    const navigate = useNavigate()
    // Load persisted state from sessionStorage
    const [page, setPage] = useState<number>(() => loadFromStorage(STORAGE_KEYS.PAGE, 0));
    const [rowsPerPage, setRowsPerPage] = useState<number>(() => loadFromStorage(STORAGE_KEYS.ROWS_PER_PAGE, 10));
    const [total, setTotal] = useState<number>(0);
    const [loading, setLoading] = useState(false);
    const [monitoringData, setMonitoringData] = useState<QueryRecord[]>([]);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<QueryRecordFilterState>(() =>
        loadFromStorage(STORAGE_KEYS.FILTERS, INITIAL_FILTER_STATE)
    );




    const fetchMonitoring = useCallback(async () => {
        await getApi<QueryRecordsResponse>(
            endPoints.getQueryRecordsData({
                page: page + 1,
                page_size: rowsPerPage,

                registration_number:
                    appliedFilters.searchFilter || undefined,

                vehicle_type:
                    appliedFilters.vehicleTypeFilter !== "all"
                        ? appliedFilters.vehicleTypeFilter
                        : undefined,

                from_date: appliedFilters.fromDateFilter ?? undefined,
                to_date: appliedFilters.toDateFilter ?? undefined,

                location_id:
                    appliedFilters.locationFilter !== "all"
                        ? appliedFilters.locationFilter
                        : undefined,

                site_id:
                    appliedFilters.siteFilter !== "all"
                        ? appliedFilters.siteFilter
                        : undefined,

                camera_id:
                    appliedFilters.cameraFilter !== "all"
                        ? appliedFilters.cameraFilter
                        : undefined,
            }),
            {
                setLoading,
                useAuth: true,
                errorMsg: "Failed to fetch monitoring data!",
                additionalFunctions: [
                    (res) => {
                        setMonitoringData(res.records);
                        setTotal(res.meta.total);
                    },
                ],
            }
        );
    }, [page, rowsPerPage, appliedFilters]);

    useEffect(() => {
        fetchMonitoring();
    }, [fetchMonitoring]);

    // Persist state changes to sessionStorage
    useEffect(() => {
        saveToStorage(STORAGE_KEYS.PAGE, page);
        saveToStorage(STORAGE_KEYS.ROWS_PER_PAGE, rowsPerPage);
        saveToStorage(STORAGE_KEYS.FILTERS, appliedFilters);
    }, [page, rowsPerPage, appliedFilters]);

    const queryRecords = monitoringData;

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

    const handleApplyFilters = useCallback((newFilters: QueryRecordFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, []);

    const handleViewDetails = useCallback((record: QueryRecord) => {
        navigate(`/vehicle-details/${record.registration_number}`)
    }, []);

    const start = page * rowsPerPage + 1;
    const end = Math.min(start + monitoringData?.length - 1, total);

    return (
        <DashboardLayout>
            <Box>
                <Box sx={{ mb: 1 }}>
                    <Typography
                        component="h2"
                        sx={{
                            fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                            fontWeight: 600,
                            color: "text.primary",
                            lineHeight: 1.3,
                        }}
                    >
                        Query Records
                    </Typography>
                </Box>
                {/* Main Table Card */}

                <Card sx={{
                    p: 1,
                    borderRadius: '5px',
                    height: "100%",
                    background: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
                }}>
                    {/* Table Header with Filter Button */}
                    <TableHeader
                        onOpenFilters={handleOpenFilters}
                        appliedFilters={appliedFilters}
                        filteredCount={queryRecords.length}
                        totalCount={queryRecords.length}
                    />

                    {/* Table */}
                    {loading ?
                        <CameraTableSkeleton rows={rowsPerPage} header={8} />
                        :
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
                                            "Vehicle Image",
                                            "Captured",
                                            "Site",
                                            "Location",
                                            "Camera Id",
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
                                    {queryRecords.length > 0 ? (
                                        queryRecords
                                            .map((record, index) => (
                                                <QueryRecordRow
                                                    key={record.id}
                                                    record={record}
                                                    index={index}
                                                    page={page}
                                                    rowsPerPage={rowsPerPage}
                                                    onViewDetails={handleViewDetails}
                                                />
                                            ))
                                    ) : (
                                        <TableRow>
                                            <TableCell
                                                colSpan={8}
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
                    <Grid container spacing={2} alignItems="center" sx={{ p: 1 }}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            {/* Summary */}
                            <Typography variant="caption" color="text.secondary">
                                Showing {monitoringData?.length === 0 ? 0 : start}–{end} of {total} records
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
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

                {/* Filters Modal */}
                <QueryRecodFiltersModal
                    open={filtersModalOpen}
                    onClose={() => setFiltersModalOpen(false)}
                    onApplyFilters={handleApplyFilters}
                    initialFilters={appliedFilters}
                />
            </Box>
        </DashboardLayout>
    );
};

export default QueryRecordsPage;