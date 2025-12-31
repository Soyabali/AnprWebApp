/** @format */

import React from 'react';
import {
    Grid,
    Card,
    Typography,
    TextField,
    Button,
    InputAdornment,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    Stack,
    Box
} from "@mui/material";
import {
    Search,
    FilterList,
    CalendarToday,
    Refresh,
    DateRange
} from "@mui/icons-material";
import { FilterState } from './types';
import { VEHICLE_TYPES } from './constants';
import ExportSection from './ExportSection';

interface FiltersSectionProps {
    filters: FilterState;
    uniqueSites: string[];
    uniqueCameras: string[];
    showExportButtons: boolean;
    filteredRecordsCount: number;
    activeFiltersCount: number;
    onFilterChange: (key: keyof FilterState, value: string) => void;
    onResetFilters: () => void;
    onApplyFilters: () => void;

    onExportExcel: () => void;
    onExportPDF: () => void;
    onExportCSV: () => void;
}

const FiltersSection: React.FC<FiltersSectionProps> = ({
    filters,
    uniqueSites,
    uniqueCameras,
    showExportButtons,
    filteredRecordsCount,
    activeFiltersCount,
    onFilterChange,
    onResetFilters,
    onApplyFilters,
    onExportExcel,
    onExportPDF,
    onExportCSV
}) => {
    return (
        <Card sx={{
            p: 2,
            borderRadius: 1,
            height: '80vh',
            background: "#fff",
            border: "1px solid rgba(0, 119, 255, 0.1)",
            boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)"
        }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <FilterList sx={{ mr: 1, color: "#0077ff" }} />
                <Typography variant="subtitle1" fontWeight={600}>
                    Report Filters
                </Typography>
            </Box>

            <Grid container spacing={2} alignItems="center">
                {/* Search Bar */}
                <Grid size={{ xs: 12, md: 12 }}>
                    <TextField
                        fullWidth
                        placeholder="Search plates, sites, cameras locations..."
                        value={filters.searchTerm}
                        onChange={(e) => onFilterChange('searchTerm', e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search sx={{ color: '#0077ff' }} />
                                </InputAdornment>
                            ),
                        }}
                        size="small"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '5px',
                                height: 45
                            },
                        }}
                    />
                </Grid>

                {/* Date Range */}
                <Grid size={{ xs: 12, md: 12 }}>
                    <TextField
                        fullWidth
                        type="date"
                        label="From Date"
                        value={filters.startDate}
                        onChange={(e) => onFilterChange('startDate', e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <CalendarToday fontSize="small" />
                                </InputAdornment>
                            ),
                        }}
                        size="small"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '5px',
                                height: 45
                            },
                        }}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 12 }}>
                    <TextField
                        fullWidth
                        type="date"
                        label="To Date"
                        value={filters.endDate}
                        onChange={(e) => onFilterChange('endDate', e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <DateRange fontSize="small" />
                                </InputAdornment>
                            ),
                        }}
                        size="small"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '5px',
                                height: 45
                            },
                        }}
                    />
                </Grid>

                {/* Vehicle Type Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                    <FormControl fullWidth size="small" sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '5px',
                            height: 45
                        },
                    }}>
                        <InputLabel>Vehicle Type</InputLabel>
                        <Select
                            value={filters.vehicleType}
                            label="Vehicle Type"
                            onChange={(e) => onFilterChange('vehicleType', e.target.value)}
                        >
                            {VEHICLE_TYPES.map(type => (
                                <MenuItem key={type.value} value={type.value}>
                                    {type.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                {/* Site Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                    <FormControl fullWidth size="small" sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '5px',
                            height: 45
                        },
                    }}>
                        <InputLabel>Site</InputLabel>
                        <Select
                            value={filters.siteFilter}
                            label="Site"
                            onChange={(e) => onFilterChange('siteFilter', e.target.value)}
                        >
                            <MenuItem value="all">All Sites</MenuItem>
                            {uniqueSites.map(site => (
                                <MenuItem key={site} value={site}>{site}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                {/* Location Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                    <FormControl fullWidth size="small" sx={{
                        "& .MuiOutlinedInput-root": {
                            borderRadius: '5px',
                            height: 45,
                        },
                    }}>
                        <InputLabel>Location</InputLabel>
                        <Select
                            value={filters.cameraFilter}
                            label="Location"
                            onChange={(e) => onFilterChange('cameraFilter', e.target.value)}
                        >
                            <MenuItem value="all">All Cameras</MenuItem>
                            {uniqueCameras.map(camera => (
                                <MenuItem key={camera} value={camera}>{camera}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                {/* Action Buttons */}
                <Grid size={{ xs: 12, md: 12 }}>
                    <Stack direction="row" spacing={1}>
                        <Button
                            variant="outlined"
                            color="primary"
                            size="small"
                            onClick={onResetFilters}
                            startIcon={<Refresh />}
                            fullWidth
                            sx={{
                                borderRadius: '5px',
                                height: 45
                            }}
                        >
                            Reset
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={onApplyFilters}
                            startIcon={<FilterList />}
                            fullWidth
                            sx={{
                                borderRadius: '5px',
                                height: 45
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Stack>
                </Grid>
            </Grid>

            {/* Results Summary */}
            {showExportButtons && (

                // <Box sx={{ mt: 3, pt: 3, borderTop: "1px solid rgba(0, 119, 255, 0.1)" }}>
                //     <Typography variant="body1" fontWeight={600} gutterBottom>
                //         Ready to Export
                //     </Typography>
                //     <Typography variant="body2" color="text.secondary">
                //         <strong>{filteredRecordsCount}</strong> records match your criteria
                //     </Typography>
                //     <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 0.5 }}>
                //         {activeFiltersCount} active filters applied
                //     </Typography>
                // </Box>


                <Box sx={{ mt: 2, pt: 1, borderTop: "1px solid rgba(0, 119, 255, 0.1)" }}>
                    <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            {showExportButtons && (
                                <>
                                    <Typography variant="body1" fontWeight={600} gutterBottom>
                                        Ready to Export
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>{filteredRecordsCount}</strong> records match your criteria
                                    </Typography>
                                    <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 0.5 }}>
                                        {activeFiltersCount} active filters applied
                                    </Typography>
                                </>
                            )}
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            {showExportButtons && (
                                <ExportSection
                                    showExportButtons={showExportButtons}
                                    onExportExcel={onExportExcel}
                                    onExportPDF={onExportPDF}
                                    onExportCSV={onExportCSV}
                                />
                            )}
                        </Grid>
                    </Grid>
                </Box>
            )}
        </Card>
    );
};

export default React.memo(FiltersSection);