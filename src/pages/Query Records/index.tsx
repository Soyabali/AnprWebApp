/** @format */

import { useState, useCallback, useEffect, useRef } from "react";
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


const QueryRecordsPage = () => {
    const navigate = useNavigate()
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [loading, setLoading] = useState(false);
    const [monitoringData, setMonitoringData] = useState<QueryRecord[]>([]);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<QueryRecordFilterState>(INITIAL_FILTER_STATE);

    const isFirstLoad = useRef(true);


    const isSameDetectionList = (
        prev: QueryRecord[],
        next: QueryRecord[]
    ): boolean => {
        if (prev.length !== next.length) return false;

        for (let i = 0; i < prev.length; i++) {
            if (
                prev[i].id !== next[i].id ||
                prev[i].captured_at !== next[i].captured_at
            ) {
                return false;
            }
        }

        return true;
    };


    const fetchMonitoring = async (silent = false) => {
        await getApi<QueryRecordsResponse>(
            endPoints.getQueryRecordsData(
                {
                    page: page + 1,
                    page_size: rowsPerPage,
                    registration_number: appliedFilters.searchFilter,
                    vehicle_type: appliedFilters.vehicleTypeFilter,
                    from_date: appliedFilters.fromDateFilter ?? undefined,
                    to_date: appliedFilters.toDateFilter ?? undefined,
                    location_name: appliedFilters.locationFilter,
                    site_name: appliedFilters.siteFilter,
                    camera_id: appliedFilters.cameraFilter,
                }
            ),
            {
                setLoading: silent ? undefined : setLoading,
                useAuth: true,
                errorMsg: "Failed to fetch monitoring data!",
                additionalFunctions: [
                    (res) => {
                        setMonitoringData(prev => {
                            const next = res.records;
                            return isSameDetectionList(prev, next) ? prev : next;
                        });

                        setTotal(res.meta.total);
                        isFirstLoad.current = false;
                    },
                ],
            }
        );
    };

    useEffect(() => {
        fetchMonitoring(false);
    }, [page, rowsPerPage, appliedFilters]);


    useEffect(() => {
        const interval = setInterval(() => {
            fetchMonitoring(true);
        }, 5000);

        return () => clearInterval(interval);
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


    useEffect(() => {
        setPage(0);
    }, [appliedFilters]);

    const start = page * rowsPerPage + 1;
    const end = Math.min(start + monitoringData?.length - 1, total);

    return (
        <DashboardLayout>
            <Box>
                {/* Page Header */}
                <Box sx={{ mb: 2 }}>
                    <Typography variant="h5" fontWeight={700} gutterBottom>
                        Query Records
                    </Typography>
                </Box>
                {/* Main Table Card */}

                <Card sx={{
                    borderRadius: 1,
                    border: "1px solid rgba(0, 119, 255, 0.1)",
                    boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)",
                    overflow: "hidden"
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
                        <CameraTableSkeleton rows={rowsPerPage} header={8}/>
                        :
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
                                        <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Vehicle Image</TableCell>
                                        <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Captured Date & Time</TableCell>
                                        <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Site Name</TableCell>
                                        <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Location</TableCell>
                                        <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Vehicle Type</TableCell>
                                        {/* <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }} align="center">Actions</TableCell> */}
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
                                                colSpan={10}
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
                                        fontSize: '0.875rem'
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