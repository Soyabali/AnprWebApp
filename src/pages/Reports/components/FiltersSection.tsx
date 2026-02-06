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
    Box,
    CircularProgress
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
import { locationdata, locationResponse, SiteLocationdata, SiteResponse, } from '../../System Settings/Location & Site Management/types/locationType';
import { Camera, CameraListApiResponse } from '../../System Settings/Camera Management/types/camera';
import { getApi } from '../../../Repository/Api';
import endPoints from '../../../Repository/apiConfig';


const FiltersSection: React.FC<FiltersSectionProps> = ({
    filters,
    showExportButtons,
    filteredRecordsCount,
    activeFiltersCount,
    loadingfilter,
    generatloading,
    onFilterChange,
    onResetFilters,
    onApplyFilters,
    onExportExcel,
    onExportPDF,
    onExportCSV
}) => {
    const [locationData, setLocationData] = useState<locationdata[]>([]);
    const [siteData, setSiteData] = useState<SiteLocationdata[]>([]);
    const [cameraData, setCameraData] = useState<Camera[]>([]);
    const [locationloading, setLocationLoading] = useState(false);
    const [siteloading, setSiteLoading] = useState(false);
    const [cameraloading, setCameraLoading] = useState(false);


    const FetchLocations = useCallback(async () => {
        await getApi<locationResponse>(endPoints.getallLocationsData(
            {
                page: 1,
                page_size: 100,
            }
        ), {
            setLoading: setLocationLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch locations!",
            additionalFunctions: [
                (res) => {
                    setLocationData(res.data);
                },
            ],
        });
    }, []);

    const FetchSites = useCallback(async (locationId?: string) => {
        await getApi<SiteResponse>(endPoints.getallSitesData(
            {
                page: 1,
                page_size: 100,
                ...(locationId && { location_id: locationId }),
            }
        ), {
            setLoading: setSiteLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Site!",
            additionalFunctions: [
                (res) => {
                    setSiteData(res.data);
                },
            ],
        });
    }, []);

    const FetchCameras = useCallback(async (siteId?: string, locationId?: string) => {
        await getApi<CameraListApiResponse>(endPoints.getallCameraData(
            {
                page: 1,
                page_size: 100,
                ...(siteId && { site_id: siteId }),
                ...(locationId && { location_id: locationId }),
            }
        ), {
            setLoading: setCameraLoading,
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
        if (filters.locationFilter === "all") {
            FetchSites();
        } else {
            FetchSites(filters.locationFilter);
        }
        onFilterChange("siteFilter", "all");
        // onFilterChange("cameraFilter", "all");
    }, [filters.locationFilter, FetchSites]);



    useEffect(() => {
        if (filters.siteFilter === "all" && filters.locationFilter === "all") {
            FetchCameras();
        } else {
            FetchCameras(filters.siteFilter, filters.locationFilter);
        }
        onFilterChange("cameraFilter", "all");
    }, [filters.siteFilter, filters.locationFilter, FetchCameras]);


    useEffect(() => {
        FetchLocations();
        FetchSites();     // all sites initially
        FetchCameras();   // all cameras initially
    }, [FetchLocations, FetchSites, FetchCameras]);



    const isAnyFilterSelected = () => {
        return Boolean(
            filters.searchTerm ||
            filters.fromDateFilter ||
            filters.toDateFilter ||
            (filters.vehicleTypeFilter && filters.vehicleTypeFilter !== "all") ||
            (filters.siteFilter && filters.siteFilter !== "all") ||
            (filters.locationFilter && filters.locationFilter !== "all") ||
            (filters.cameraFilter && filters.cameraFilter !== "all")
        );
    };

    const disableApply = !isAnyFilterSelected() || loadingfilter;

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
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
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
                        placeholder="Search registration number"
                        value={filters.searchTerm}
                        onChange={(e) => onFilterChange('searchTerm', e.target.value.toUpperCase())}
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
                                height: 40,
                                fontSize: "15px",
                                textTransform: "uppercase",
                            },
                        }}
                    />
                </Grid>

                {/* Date Range */}
                <Grid size={{ xs: 12, md: 12 }}>
                    <TextField
                        fullWidth
                        type="datetime-local"
                        label="From Date"
                        value={filters.fromDateFilter ?? ""}
                        onChange={(e) => onFilterChange("fromDateFilter", e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <CalendarToday fontSize="small" />
                                </InputAdornment>
                            ),
                        }}
                        InputLabelProps={{
                            shrink: true, // ✅ IMPORTANT for datetime-local
                        }}
                        size="small"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '5px',
                                height: 40,
                                fontSize: "15px"
                            },
                        }}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 12 }}>
                    <TextField
                        fullWidth
                        type="datetime-local"
                        label="To Date"
                        value={filters.toDateFilter ?? ""}
                        onChange={(e) => onFilterChange('toDateFilter', e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <DateRange fontSize="small" />
                                </InputAdornment>
                            ),
                        }}
                        InputLabelProps={{
                            shrink: true, // ✅ IMPORTANT for datetime-local
                        }}
                        size="small"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '5px',
                                height: 40,
                                fontSize: "15px"
                            },
                        }}
                    />
                </Grid>

                {/* Vehicle Type Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                    <FormControl fullWidth size="small" sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '5px',
                            height: 40,
                            fontSize: "15px"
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
                            height: 40,
                            fontSize: "15px"
                        },
                    }}>
                        <InputLabel>Location</InputLabel>
                        <Select
                            value={filters.locationFilter}
                            label="Location"
                            onChange={(e) => onFilterChange('locationFilter', e.target.value)}
                            startAdornment={<CameraAlt sx={{ mr: 1, fontSize: 16 }} />}
                        >
                            {locationloading ? (
                                <MenuItem value="" disabled>
                                    Loading locations...
                                </MenuItem>
                            ) : locationData.length === 0 ? (
                                <MenuItem value="all">
                                    No Location found
                                </MenuItem>
                            ) : (
                                <MenuItem value="all">
                                    All Locations
                                </MenuItem>
                            )}
                            {locationData.map((loc, index) => (
                                <MenuItem key={index} value={loc.id}>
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
                            height: 40,
                            fontSize: "15px"
                        },
                    }}>
                        <InputLabel>Site</InputLabel>
                        <Select
                            value={filters.siteFilter}
                            label="Site"
                            onChange={(e) => onFilterChange('siteFilter', e.target.value)}
                            startAdornment={<LocationOn sx={{ mr: 1, fontSize: 16 }} />}
                        >
                            {siteloading ? (
                                <MenuItem value="" disabled>
                                    Loading sites...
                                </MenuItem>
                            ) : siteData.length === 0 ? (
                                <MenuItem value="all">
                                    No Site found
                                </MenuItem>
                            ) : (
                                <MenuItem value="all" disabled>
                                    All Sites
                                </MenuItem>
                            )}
                            {siteData.map(site => (
                                <MenuItem key={site?.site?.site_id} value={site?.site?.site_id}>{site?.site?.site_name}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                {/* Camera Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                    <FormControl fullWidth size="small" sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '5px',
                            height: 40,
                            fontSize: "15px"
                        },
                    }}>
                        <InputLabel>Camera Id</InputLabel>
                        <Select
                            value={filters.cameraFilter}
                            label="Camera Id"
                            onChange={(e) => onFilterChange('cameraFilter', e.target.value)}
                            startAdornment={<LocationOn sx={{ mr: 1, fontSize: 16 }} />}
                        >
                            <MenuItem value="all"></MenuItem>
                            {cameraloading ? (
                                <MenuItem value="" disabled>
                                    Loading camers...
                                </MenuItem>
                            ) : cameraData.length === 0 ? (
                                <MenuItem value="all">
                                    No Camera found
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
                            onClick={onResetFilters}
                            disabled={!isAnyFilterSelected()}
                            startIcon={<Refresh />}
                            fullWidth
                            sx={{
                                borderRadius: '5px',
                                height: 40,
                                boxShadow: "none"
                            }}
                        >
                            Reset
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={onApplyFilters}
                            disabled={disableApply}
                            startIcon={
                                loadingfilter ? (
                                    <CircularProgress size={18} color="inherit" />
                                ) : (
                                    <FilterList />
                                )
                            }
                            fullWidth
                            sx={{
                                borderRadius: "5px",
                                height: 40,
                                boxShadow: "none"
                            }}
                        >
                            {loadingfilter ? "Applying..." : "Apply Filters"}
                        </Button>

                    </Stack>
                </Grid>
            </Grid>

            {/* Results Summary */}
            {showExportButtons && (
                <Box sx={{ mt: 2, pt: 1, borderTop: "1px solid rgba(0, 119, 255, 0.1)" }}>
                    {filteredRecordsCount === 0 ? (
                        <Box
                            sx={{
                                textAlign: "center",
                                py: 2,
                                color: "text.secondary",
                            }}
                        >
                            <Typography variant="body2">
                                No records found for selected filters.
                            </Typography>
                            <Typography variant="caption">
                                Try adjusting your filters or date range.
                            </Typography>
                        </Box>
                    ) : (
                        <Grid container spacing={1}>
                            <Grid size={{ xs: 12, md: 5 }}>
                                {showExportButtons && (
                                    <>
                                        <Typography variant="body1" fontWeight={600} sx={{ fontSize: "1rem" }} gutterBottom>
                                            Ready to Export
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>{filteredRecordsCount}</strong> records match your criteria
                                        </Typography>
                                        <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 0.5 }}>
                                            {activeFiltersCount - 1} active filters applied
                                        </Typography>
                                    </>
                                )}
                            </Grid>
                            <Grid size={{ xs: 12, md: 7 }}>
                                {showExportButtons && (
                                    <ExportSection
                                        showExportButtons={showExportButtons}
                                        onExportExcel={onExportExcel}
                                        onExportPDF={onExportPDF}
                                        onExportCSV={onExportCSV}
                                        generatloading={generatloading}
                                    />
                                )}
                            </Grid>
                        </Grid>
                    )}
                </Box>
            )}
        </Card>
    );
};

export default React.memo(FiltersSection);