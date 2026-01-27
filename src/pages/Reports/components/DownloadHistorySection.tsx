/** @format */

import React from 'react';
import {
    Box,
    Card,
    Typography,
    Chip,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Paper,
    Stack,
    Tooltip,
    Button,
    TablePagination,
    Grid
} from "@mui/material";
import { History, CloudDownload, FilterList } from "@mui/icons-material";
import { FileFilterState, ReportHistoryRecord } from '../Types/types';
import DownloadHistoryItem from './DownloadHistoryItem';
import ReportHistorySkeleton from '../../../components/Skeleton/ReportHistorySkeleton';

interface DownloadHistorySectionProps {
    downloadHistory: ReportHistoryRecord[];
    onDownload: (id: string) => void;
    onDelete: (id: string) => void;
    downloadingId: string | null;
    onOpenFilters: () => void;
    handleChangePage: (event: unknown, newPage: number) => void;
    handleChangeRowsPerPage: (event: React.ChangeEvent<HTMLInputElement>) => void;
    appliedFilters: FileFilterState;
    filteredCount: number;
    totalCount: number;
    rowsPerPage: number;
    page: number;
    downloadloading: boolean;
}

const DownloadHistorySection: React.FC<DownloadHistorySectionProps> = ({
    downloadHistory,
    onDownload,
    onDelete,
    onOpenFilters,
    appliedFilters,
    filteredCount,
    totalCount,
    rowsPerPage,
    page,
    handleChangePage,
    handleChangeRowsPerPage,
    downloadloading,
    downloadingId,
}) => {
    const getActiveFilterCount = () => {
        let count = 0;
        if (appliedFilters.searchTerm) count++;
        if (appliedFilters.fromDateFilter) count++;
        if (appliedFilters.toDateFilter) count++;
        if (appliedFilters.fileTypeFilter !== "all") count++;
        if (appliedFilters.statusFilter !== "all") count++;
        return count;
    };

    const activeFilterCount = getActiveFilterCount();



    const start = page * rowsPerPage + 1;
    const end = Math.min(start + downloadHistory?.length - 1, totalCount);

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
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <History sx={{ color: "#0077ff" }} />
                    <Typography variant="subtitle1" fontWeight={600}>
                        Download History
                    </Typography>
                    <Chip
                        label={`${totalCount} files`}
                        size="small"
                        color="primary"
                        variant="outlined"
                    />
                    <Typography variant="body2" color="text.secondary">
                        {activeFilterCount > 0 && (
                            <>
                                Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong> records
                                <Chip
                                    label={`${activeFilterCount} filter${activeFilterCount > 1 ? 's' : ''} active`}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                    sx={{ ml: 1 }}
                                />
                            </>
                        )}
                    </Typography>
                </Stack>

                <Tooltip title="Open Filters">
                    <Button
                        variant="outlined"
                        size="small"
                        startIcon={<FilterList />}
                        onClick={onOpenFilters}
                        sx={{ position: 'relative', borderRadius: '5px', height: 35, width: 100 }}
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
            </Box>

            {downloadHistory.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                    <CloudDownload sx={{ fontSize: 48, color: 'rgba(0, 119, 255, 0.2)', mb: 2 }} />
                    <Typography color="text.secondary">
                        No download history yet
                    </Typography>
                </Box>
            ) : (
                <TableContainer component={Paper}
                    variant="outlined"
                    sx={{
                        border: '1px solid rgba(0, 119, 255, 0.2)',
                        borderRadius: 1,
                        height: "60vh",
                        '& .MuiTable-root': {
                            borderCollapse: 'collapse',
                            borderRadius: 0,
                        }
                    }}>
                    <Table size="small" stickyHeader>
                        <TableHead
                            sx={{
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
                            }}
                        >
                            <TableRow>
                                <TableCell
                                    align='left'>File Name</TableCell>
                                <TableCell align="right">Actions</TableCell>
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
                        {downloadloading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <ReportHistorySkeleton key={i} />
                                ))
                            ) : (

                                downloadHistory.map((item) => (
                                    <DownloadHistoryItem
                                        key={item.report_id}
                                        item={item}
                                        onDownload={onDownload}
                                        onDelete={onDelete}
                                        downloadingId={downloadingId}
                                    />
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <Grid container spacing={2} alignItems="center">
                <Grid size={{ xs: 12, md: 4 }}>
                    {/* Summary */}
                    <Typography variant="caption" color="text.secondary">
                        Showing {downloadHistory?.length === 0 ? 0 : start}–{end} of {totalCount} records
                    </Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 15]}
                        component="div"
                        count={totalCount}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        sx={{
                            '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                                fontSize: '0.8rem',
                                overflow: "hidden"
                            }
                        }}
                    />
                </Grid>
            </Grid>
        </Card>
    );
};

export default React.memo(DownloadHistorySection);