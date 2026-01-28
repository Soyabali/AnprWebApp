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
        if (appliedFilters.alertFilter !== '') count++;
        return count;
    };
    const activeFilterCount = getActiveFilterCount();

    return (
        <Box sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: 'wrap',
            gap: 2,
            mb: 1
        }}>
            <Box>
                <Typography component="h2"
                    sx={{
                        fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1rem" },
                        fontWeight: 600,
                        color: "text.primary",
                        lineHeight: 1.3,
                    }}>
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
                <Button
                    variant="contained"
                    size="small"
                    startIcon={<Download />}
                    color="primary"
                    onClick={onExport}
                    sx={{ borderRadius: '5px', fontSize:"13px", boxShadow: "none" }}
                >
                    Export
                </Button>
            </Stack>
        </Box>
    );
};

export default React.memo(TableHeader);;