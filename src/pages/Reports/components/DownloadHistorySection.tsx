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
    Button
} from "@mui/material";
import { History, CloudDownload, FilterList } from "@mui/icons-material";
import { DownloadHistory, FileFilterState } from '../Types/types';
import DownloadHistoryItem from './DownloadHistoryItem';

interface DownloadHistorySectionProps {
    downloadHistory: DownloadHistory[];
    onDownload: (item: DownloadHistory) => void;
    onDelete: (id: string) => void;
    onOpenFilters: () => void;
    appliedFilters: FileFilterState;
    filteredCount: number;
    totalCount: number;
}

const DownloadHistorySection: React.FC<DownloadHistorySectionProps> = ({
    downloadHistory,
    onDownload,
    onDelete,
    onOpenFilters,
    appliedFilters,
    filteredCount,
    totalCount,
}) => {
    const getActiveFilterCount = () => {
        let count = 0;
        if (appliedFilters.searchTerm) count++;
        if (appliedFilters.startDate) count++;
        if (appliedFilters.endDate) count++;
        if (appliedFilters.fileType !== "all") count++;
        if (appliedFilters.status !== "all") count++;
        return count;
    };

    const activeFilterCount = getActiveFilterCount();

    return (
        <Card sx={{
            p: 2,
            height: '80vh',
            borderRadius: 1,
            background: "#fff",
            border: "1px solid rgba(0, 119, 255, 0.1)",
            boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)"
        }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <History sx={{ color: "#0077ff" }} />
                    <Typography variant="subtitle1" fontWeight={600}>
                        Download History  
                    </Typography>
                    <Chip
                        label={`${downloadHistory.length} files`}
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
                        sx={{ position: 'relative',  borderRadius: '5px', height: 40, width: 110 }}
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
                <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: '60vh' }}>
                    <Table size="small" stickyHeader>
                        <TableHead>
                            <TableRow>
                                <TableCell>File Name</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {downloadHistory.map((item) => (
                                <DownloadHistoryItem
                                    key={item.id}
                                    item={item}
                                    onDownload={onDownload}
                                    onDelete={onDelete}
                                />
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid rgba(0, 0, 0, 0.1)" }}>
                <Typography variant="caption" color="text.secondary">
                    Files are automatically deleted after 30 days
                </Typography>
            </Box>
        </Card>
    );
};

export default React.memo(DownloadHistorySection);