/** @format */

import {
    Box,
    Button,
    Chip,
    Typography,
    Stack,
    Tooltip,
} from "@mui/material";
import {
    FilterList,
} from "@mui/icons-material";
import { Download } from "@mui/icons-material";
import { HotlistFilterState } from "../Types/hotlist";
import React from "react";

interface TableHeaderProps {
    onExport: () => void;
    onOpenFilters: () => void;
    appliedFilters: HotlistFilterState;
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
        if (appliedFilters.searchFilter) count++;
        if (appliedFilters.fromDateFilter || appliedFilters.toDateFilter) count++;
        if (appliedFilters.vehicleTypeFilter !== "all") count++;
        if (appliedFilters.statusFilter !== "all") count++;
        if (appliedFilters.alertFilter !=='') count++;
        return count;
    };
    const activeFilterCount = getActiveFilterCount();

    return (
        <Box sx={{
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
        }}>
            <Box>
                <Typography variant="subtitle1" fontWeight={600}>
                    All Hotlist Vehicles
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
                    sx={{ borderRadius: '5px', }}
                >
                    Export
                </Button>
            </Stack>
        </Box>
    );
};

export default React.memo(TableHeader);;