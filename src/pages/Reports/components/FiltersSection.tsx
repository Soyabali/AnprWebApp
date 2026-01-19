/** @format */

import React, { useCallback, useEffect, useState } from 'react';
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
    DateRange,
    CameraAlt,
    LocationOn
} from "@mui/icons-material";
import { FiltersSectionProps } from '../Types/types';
import { VEHICLE_TYPES } from '../constants/constants';
import ExportSection from '../components/ExportSection';
import { LocationResponse, SiteLocationResponse } from '../../System Settings/Location & Site Management/types/locationType';
import { Camera } from '../../System Settings/Camera Management/types/camera';
import { getApi } from '../../../Repository/Api';
import endPoints from '../../../Repository/apiConfig';


const FiltersSection: React.FC<FiltersSectionProps> = ({
    filters,
    showExportButtons,
    filteredRecordsCount,
    activeFiltersCount,
    onFilterChange,
    // onResetFilters,
    onApplyFilters,
    onExportExcel,
    onExportPDF,
    onExportCSV
}) => {
    const [locationData, setLocationData] = useState<LocationResponse[]>([]);
    const [siteData, setSiteData] = useState<SiteLocationResponse[]>([]);
    const [cameraData, setCameraData] = useState<Camera[]>([]);
    const [loading, setLoading] = useState(false);


    const FetchLocations = useCallback(async () => {
        await getApi<{ data: LocationResponse[]; }>(endPoints.getallLocationsData(1, 100), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch locations!",
            additionalFunctions: [
                (res) => {
                    setLocationData(res.data);
                },
            ],
        });
    }, []);

    const FetchSites = useCallback(async () => {
        await getApi<{
            data: SiteLocationResponse[]; meta: {
                total: number;
            };
        }>(endPoints.getallSitesData(1, 100), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Site!",
            additionalFunctions: [
                (res) => {
                    setSiteData(res.data);
                },
            ],
        });
    }, []);

    const FetchCameras = useCallback(async () => {
        await getApi<{
            data: Camera[]; meta: {
                total: number;
            };
        }>(endPoints.getallCameraData(
            {
                page: 1,
                page_size: 100,
            }
        ), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Cameras!",
            additionalFunctions: [
                (res) => {
                    setCameraData(res.data);
                },
            ],
        });
    }, []);


    useEffect(() => {
        FetchLocations();
        FetchSites();
        FetchCameras();
    }, [FetchLocations, FetchSites, FetchCameras]);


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
                        value={filters.fromDateFilter}
                        onChange={(e) => onFilterChange('fromDateFilter', e.target.value)}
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
                        value={filters.toDateFilter}
                        onChange={(e) => onFilterChange('toDateFilter', e.target.value)}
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
                            value={filters.vehicleTypeFilter}
                            label="Vehicle Type"
                            onChange={(e) => onFilterChange('vehicleTypeFilter', e.target.value)}
                        >
                            {VEHICLE_TYPES.map(type => (
                                <MenuItem key={type.value} value={type.value}>
                                    {type.label}
                                </MenuItem>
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
                            value={filters.locationFilter}
                            label="Select Location"
                            onChange={(e) => onFilterChange('locationFilter', e.target.value)}
                            startAdornment={<CameraAlt sx={{ mr: 1, fontSize: 16 }} />}
                        >
                            {loading ? (
                                <MenuItem value="" disabled>
                                    Loading locations...
                                </MenuItem>
                            ) : (
                                <MenuItem value="all" disabled>
                                    All Locations
                                </MenuItem>
                            )}
                            {locationData.map((loc, index) => (
                                <MenuItem key={index} value={loc.name}>
                                    {loc.name}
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
                            label="Select Site"
                            onChange={(e) => onFilterChange('siteFilter', e.target.value)}
                            startAdornment={<LocationOn sx={{ mr: 1, fontSize: 16 }} />}
                        >
                            {loading ? (
                                <MenuItem value="" disabled>
                                    Loading sites...
                                </MenuItem>
                            ) : (
                                <MenuItem value="all" disabled>
                                    All Sites
                                </MenuItem>
                            )}
                            {siteData.map(site => (
                                <MenuItem key={site?.site?.site_id} value={site?.site?.site_name}>{site?.site?.site_name}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                {/* Camera Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                    <FormControl fullWidth size="small" sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '5px',
                            height: 45
                        },
                    }}>
                        <InputLabel>Select Camera Id</InputLabel>
                        <Select
                            value={filters.cameraFilter}
                            label="Select Camera Id"
                            onChange={(e) => onFilterChange('cameraFilter', e.target.value)}
                            startAdornment={<LocationOn sx={{ mr: 1, fontSize: 16 }} />}
                        >
                            <MenuItem value="all"></MenuItem>
                            {loading ? (
                                <MenuItem value="" disabled>
                                    Loading camers...
                                </MenuItem>
                            ) : (
                                <MenuItem value="all" disabled>
                                    All Camera Id's
                                </MenuItem>
                            )}
                            {cameraData.map(camera => (
                                <MenuItem key={camera.camera_id} value={camera.camera_id}>{camera.camera_id}</MenuItem>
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
                            // onClick={onResetFilters}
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