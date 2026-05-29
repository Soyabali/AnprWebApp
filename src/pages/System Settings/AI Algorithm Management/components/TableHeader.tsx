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
import { FilterList } from "@mui/icons-material";
import { AlgorithmFilterState } from '../types/algorithmTypes';

interface TableHeaderProps {
    onExport: () => void;
    onOpenFilters: () => void;
    appliedFilters: AlgorithmFilterState;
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
        if (appliedFilters.categoryFilter !== "all") count++;
        if (appliedFilters.statusFilter !== "all") count++;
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
                    All AI Algorithms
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
            </Stack>
        </Box>
    );
};

export default React.memo(TableHeader);