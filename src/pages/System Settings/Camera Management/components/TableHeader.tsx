/** @format */

import React from 'react';
import {
    Box,
    Typography,
    Button,
    Stack,
    Tooltip,
    Chip,
} from "@mui/material";
import { Download } from "@mui/icons-material";
import { FilterList } from "@mui/icons-material";
import { CameraFilterState } from '../types/camera';

interface TableHeaderProps {
    onExport: () => void;
    onOpenFilters: () => void;
    appliedFilters: CameraFilterState;
    filteredCount: number;
    totalCount: number;
}

const TableHeader: React.FC<TableHeaderProps> = ({
    onExport,
    onOpenFilters,
    appliedFilters,
    filteredCount,
    totalCount,

}) => {
    const getActiveFilterCount = () => {
        let count = 0;
        if (appliedFilters.searchTerm) count++;
        if (appliedFilters.locationFilter !== "all") count++;
        if (appliedFilters.siteFilter !== "all") count++;
        if (appliedFilters.statusFilter !== "all") count++;
        return count;
    };

    const activeFilterCount = getActiveFilterCount();
    return (
        <Box sx={{
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
        }}><Box>
                <Typography variant="subtitle1" fontWeight={600}>
                    All Cameras
                </Typography>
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
            </Box>
            <Stack direction="row" spacing={1}>
                <Tooltip title="Open Filters">
                    <Button
                        variant="outlined"
                        size="small"
                        startIcon={<FilterList />}
                        onClick={onOpenFilters}
                        sx={{ position: 'relative', borderRadius: '5px', height: 40, width: 110 }}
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
                <Button
                    variant="contained"
                    size="small"
                    startIcon={<Download />}
                    color="primary"
                    onClick={onExport}
                    sx={{ borderRadius: '5px' }}
                >
                    Export
                </Button>
            </Stack>
        </Box>
    );
};

export default React.memo(TableHeader);