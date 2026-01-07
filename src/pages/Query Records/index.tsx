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
} from "@mui/material";

// Components
import TableHeader from './components/TableHeader';
import QueryRecordRow from './components/QueryRecordRow';
import { FiltersModal } from '../../components/Modals/index';


// Hooks
import { useFilteredRecords, useUniqueValues } from './hooks/useQueryFilters';

// Types & Data
import { QueryRecord, FilterState } from './types/queryRecords';
import { SAMPLE_QUERY_RECORDS, INITIAL_FILTER_STATE } from './constants/queryRecords';
import { useNavigate } from "react-router-dom";

const QueryRecordsPage = () => {
    const navigate = useNavigate()
    // State
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<FilterState>(INITIAL_FILTER_STATE);

    // Data
    const queryRecords: QueryRecord[] = SAMPLE_QUERY_RECORDS.map(record => ({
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

    const handleApplyFilters = useCallback((newFilters: FilterState) => {
        setAppliedFilters(newFilters);
        setPage(0); // Reset to first page when filters change
    }, []);

    const handleViewDetails = useCallback((record: QueryRecord) => {
        navigate(`/query-records/${record.id}`)
    }, []);
    // Reset page when filters change
    useEffect(() => {
        setPage(0);
    }, [appliedFilters]);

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
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Vehicle Image</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Captured Date & Time</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Site Name</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Camera Location</TableCell>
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
                                {filteredRecords.length > 0 ? (
                                    filteredRecords
                                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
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

                {/* Filters Modal */}
                <FiltersModal
                    open={filtersModalOpen}
                    onClose={() => setFiltersModalOpen(false)}
                    onApplyFilters={handleApplyFilters}
                    initialFilters={appliedFilters}
                    uniqueSites={uniqueValues.sites}
                    uniqueLocations={uniqueValues.locations}
                    uniqueCamera={uniqueValues.cameraId}
                />
            </Box>
        </DashboardLayout>
    );
};

export default QueryRecordsPage;