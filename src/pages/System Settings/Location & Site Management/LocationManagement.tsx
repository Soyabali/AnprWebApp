/** @format */

import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import {
    Box,
    Typography,
    Card,
    Button,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TablePagination,
    IconButton,
    Paper,
    Grid,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Add } from "@mui/icons-material";
import { useCallback, useEffect, useState } from "react";
import { CreateLocationPayload, LocationFilterState, locationResponse, locationdata } from "./types/locationType";
import TableHeader from "./components/TableHeader";
import { INITIAL_LOCATION_FILTERS } from "./data/locationData";
import LocationTableRow from "./components/LocationTableRow";
import { AddEditLocationModal, ExportCameraModal, LocationFiltersModal } from "../../../components/Modals";
import { deleteApi, getApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";
import CameraTableSkeleton from "../../../components/Skeleton/CameraTableSkeleton";
import { BaseUrl, getAuthHeaders } from "../../../components/BaseURl/BaseUrl";
import axios from "axios";
import { showToast } from "../../../components/common/toastService";


const LocationManagement = () => {
    const navigate = useNavigate()
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [selectedLocation, setSelectedLocation] = useState<locationdata | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<LocationFilterState>(INITIAL_LOCATION_FILTERS);
    const [locationData, setLocationData] = useState<locationdata[]>([]);
    const [exportModalOpen, setExportModalOpen] = useState(false);


    const [loading, setLoading] = useState(false);
    const [addloading, setAddLoading] = useState(false);
    const [editloading, setEditLoading] = useState(false);
    const [exportingLoading, setExportingLoading] = useState(false);


    const FetchLocations = async () => {
        await getApi<locationResponse>(endPoints.getallLocationsData(
            {
                page: page + 1,
                page_size: rowsPerPage,
                search: appliedFilters.searchTerm,
                project_id: appliedFilters.projectIdFilter,
            }
        ), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Location!",
            additionalFunctions: [
                (res) => {
                    setLocationData(res.data);
                    setTotal(res.meta.total);
                },
            ],
        });
    };

    useEffect(() => {
        FetchLocations();
    }, [page, rowsPerPage, appliedFilters]);


    const handleChangePage = useCallback(
        (_: unknown, newPage: number) => {
            setPage(newPage);
        },
        []
    );

    const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    }, []);


    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);

    const handleApplyFilters = useCallback((newFilters: LocationFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
    }, []);


    const handleAddLocation = useCallback(() => {
        setSelectedLocation(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);


    const handleEditCamera = useCallback((location: locationdata) => {
        setSelectedLocation(location);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);


    const handleDelete = useCallback(
        async (id: string) => {
            const res = await deleteApi(
                endPoints.deleteLocation(id),
                {
                    useAuth: true,
                    successMsg: "Location deleted successfully",
                    errorMsg: "Failed to delete location",
                }
            );

            if (res !== null) {
                FetchLocations();
            }
        },
        []
    );


    const handleSaveLocation = useCallback(
        async (payload: Partial<CreateLocationPayload>) => {
            if (isEditing && selectedLocation) {
                const updatedLocation = await putApi<locationdata>(
                    `${endPoints.editLocation(selectedLocation.id)}`,
                    payload,
                    {
                        setLoading: setEditLoading,
                        useAuth: true,
                        successMsg: "Location updated successfully",
                        errorMsg: "Failed to update location",
                    }
                );

                if (updatedLocation) {
                    setLocationData(prev =>
                        prev.map(location =>
                            location.id === selectedLocation.id ? updatedLocation : location
                        )
                    );
                    FetchLocations();
                }
            } else {
                const newLocation = await postApi<locationdata>(
                    endPoints.createLocation,
                    payload,
                    {
                        setLoading: setAddLoading,
                        useAuth: true,
                        successMsg: "Location created successfully",
                        errorMsg: "Failed to create location",
                    }
                );

                if (newLocation) {
                    setLocationData(prev => [...prev, newLocation]);
                    FetchLocations();
                }
            }

            setAddEditModalOpen(false);
        },
        [isEditing, selectedLocation]
    );


    const handleExport = useCallback(
        async (reportType: "excel" | "csv" | "pdf") => {
            setExportingLoading(true); // ✅ start loader

            try {
                const response = await axios.get(
                    `${BaseUrl}${endPoints.exportLocation(
                        {
                            report_type: reportType,
                        }
                    )}`,
                    {
                        ...getAuthHeaders(),
                        responseType: "blob",
                    }
                );

                // ✅ filename from header
                const disposition = response.headers["content-disposition"];
                let fileName = `location_report.${reportType === "excel" ? "xlsx" : reportType}`;

                if (disposition) {
                    const match = disposition.match(/filename="?(.+)"?/);
                    if (match?.[1]) fileName = match[1];
                }

                // ✅ create blob
                const blob = new Blob([response.data], {
                    type: response.headers["content-type"],
                });

                const url = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();

                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);

                showToast("Location exported successfully", "success");
                FetchLocations();
            } catch (error) {
                showToast("Failed to export location", "error");
            } finally {
                setExportingLoading(false);
            }
        },
        []
    );




    const start = page * rowsPerPage + 1;
    const end = Math.min(start + locationData.length - 1, total);


    return (
        <DashboardLayout>
            <Box>
                {/* Page Header */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                            onClick={() => navigate(-1)}
                            sx={{
                                background: "rgba(0, 119, 255, 0.1)",
                                "&:hover": {
                                    background: "rgba(0, 119, 255, 0.2)",
                                },
                            }}
                        >
                            <ArrowBackIcon sx={{ fontSize: "20px" }} />
                        </IconButton>

                        <Box>
                            <Typography component="h2"
                                sx={{
                                    fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                                    fontWeight: 600,
                                    color: "text.primary",
                                    lineHeight: 1.3,
                                }}>
                                Location Management
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => navigate('/system-settings/location-management/site')}
                            sx={{ borderRadius: '5px', fontSize: "13px", boxShadow: "none" }}
                        >
                            View All Sites
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<Add />}
                            onClick={handleAddLocation}
                            sx={{ borderRadius: '5px', fontSize: "13px", boxShadow: "none" }}
                        >
                            Add New Location
                        </Button>
                    </Box>
                </Box>


                {/* Main Table */}
                <Card sx={{
                    p: 1,
                    borderRadius: '5px',
                    height: "100%",
                    background: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
                }}>
                    {/* Table Header */}
                    <TableHeader
                        onExport={() => setExportModalOpen(true)}
                        onOpenFilters={handleOpenFilters}
                        appliedFilters={appliedFilters}
                        filteredCount={locationData.length}
                        totalCount={locationData.length}
                    />

                    {/* Table */}
                    {loading ?
                        <CameraTableSkeleton rows={rowsPerPage} header={5} />
                        :
                        <TableContainer component={Paper}
                            variant="outlined"
                            sx={{
                                border: '1px solid rgba(0, 119, 255, 0.2)',
                                borderRadius: 1,
                                '& .MuiTable-root': {
                                    borderCollapse: 'collapse',
                                    borderRadius: 0
                                }
                            }}>
                            <Table size="small">
                                <TableHead sx={{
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
                                }}>
                                    <TableRow>
                                        {[
                                            "Sr No.",
                                            "Location Name",
                                            "Project Name",
                                            "Create at",
                                            "Actions",
                                        ].map((label) => (
                                            <TableCell
                                                key={label}
                                                align={label === "Actions" ? "center" : "left"}
                                            >
                                                {label}
                                            </TableCell>
                                        ))}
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
                                    {locationData.length > 0 ? (
                                        locationData.map((location, index) => (
                                            <LocationTableRow
                                                key={location.id}
                                                index={index}
                                                page={page}
                                                rowsPerPage={rowsPerPage}
                                                location={location}
                                                onEditLocation={handleEditCamera}
                                                onDelete={handleDelete}
                                            />
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell
                                                colSpan={5}
                                                align="center"
                                                sx={{
                                                    py: 6,
                                                    borderRight: "none",
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        alignItems: "center",
                                                        gap: 1,
                                                        color: "text.secondary",
                                                    }}
                                                >
                                                    <Typography variant="h6" fontWeight={600}>
                                                        No records found
                                                    </Typography>
                                                    <Typography variant="body2">
                                                        Try adjusting your filters or search keywords.
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>

                    }
                    {/* Pagination */}
                    <Grid container spacing={2} alignItems="center" sx={{ p: 1 }}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            {/* Summary */}
                            <Typography variant="caption" color="text.secondary">
                                Showing {locationData.length === 0 ? 0 : start}–{end} of {total} locations
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TablePagination
                                rowsPerPageOptions={[10, 15, 20]}
                                component="div"
                                count={total}
                                rowsPerPage={rowsPerPage}
                                page={page}
                                onPageChange={handleChangePage}
                                onRowsPerPageChange={handleChangeRowsPerPage}
                                sx={{
                                    '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                                        fontSize: '0.8rem'
                                    }
                                }}
                            />
                        </Grid>
                    </Grid>
                </Card>
            </Box>


            {/* Modals */}
            <AddEditLocationModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveLocation}
                location={selectedLocation}
                isEdit={isEditing}
                loading={isEditing ? editloading : addloading}
            />

            <LocationFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplyFilters}
                initialFilters={appliedFilters}
            />
            <ExportCameraModal
                open={exportModalOpen}
                onClose={() => setExportModalOpen(false)}
                loading={exportingLoading}
                onDownload={(type) => {
                    handleExport(type);
                    setExportModalOpen(false);
                }}
            />
        </DashboardLayout >
    );
};

export default LocationManagement;