/** @format */

import React from 'react';
import {
    Box,
    Typography,
    Button,
    Chip,
    Tooltip,
    Stack
} from "@mui/material";
import { FilterList } from "@mui/icons-material";
import { VehicleFilterState } from '../types/vehicleDetailsType';


interface TableHeaderProps {
    onOpenFilters: () => void;
    appliedFilters: VehicleFilterState;
    filteredCount: number;
    totalCount: number;
}

const TableHeader: React.FC<TableHeaderProps> = ({
    onOpenFilters,
    appliedFilters,
    filteredCount,
    totalCount,
}) => {
    const getActiveFilterCount = () => {
        let count = 0;
        if (appliedFilters.searchTerm) count++;
         if (appliedFilters.fromDateFilter || appliedFilters.toDateFilter) count++;
        if (appliedFilters.siteFilter !== "all") count++;
        if (appliedFilters.locationFilter !== "all") count++;
        if (appliedFilters.durationFilter !== "all") count++;
        return count;
    };

    const activeFilterCount = getActiveFilterCount();

    return (
        <Box sx={{
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: 'wrap',
            gap: 2
        }}>
            <Box>
                <Typography variant="subtitle1" fontWeight={600}>
                    Detection Records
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

            <Stack direction="row" spacing={1} alignItems="center">
                {/* Filter Button with Badge */}
                <Tooltip title="Open Filters">
                    <Button
                        variant="outlined"
                        size="small"
                        startIcon={<FilterList />}
                        onClick={onOpenFilters}
                        sx={{ position: 'relative', borderRadius:'5px', height:40, width:110 }}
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

                {/* Action Buttons */}
            </Stack>
        </Box>
    );
};

export default TableHeader;