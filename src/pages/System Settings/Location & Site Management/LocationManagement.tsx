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
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Add } from "@mui/icons-material";
import { useCallback, useEffect, useState } from "react";
import { CreateLocationPayload, LocationResponse, LocationFilterState } from "./types/locationType";
import TableHeader from "./components/TableHeader";
import { INITIAL_LOCATION_FILTERS } from "./data/locationData";
import { useLocationFilters } from "./hooks/useLocationFilters";
import LocationTableRow from "./components/LocationTableRow";
import { AddEditLocationModal, LocationFiltersModal } from "../../../components/Modals";
import { deleteApi, getApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";


const LocationManagement = () => {
    const navigate = useNavigate()
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [selectedLocation, setSelectedLocation] = useState<LocationResponse | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    // const [locationDetailsOpen, setLocationDetailsOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<LocationFilterState>(INITIAL_LOCATION_FILTERS);
    const [locationData, setLocationData] = useState<LocationResponse[]>([]);

    const [loading, setLoading] = useState(false);

    const FetchLocations = async () => {
        await getApi<{ data: LocationResponse[]; total: number; }>(endPoints.getallLocationsData(page + 1, rowsPerPage), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Location!",
            additionalFunctions: [
                (res) => {
                    setLocationData(res.data);
                    setTotal(res.total);
                },
            ],
        });
    };

    useEffect(() => {
        FetchLocations();
    }, [page, rowsPerPage]);


    const locationRecords: LocationResponse[] = locationData;

    // Custom hooks for optimized calculations
    const filteredLocation = useLocationFilters(locationRecords, appliedFilters);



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

    const handleViewDetails = useCallback((location: LocationResponse) => {
        setSelectedLocation(location);
        // setLocationDetailsOpen(true);
    }, []);

    const handleEditCamera = useCallback((location: LocationResponse) => {
        setSelectedLocation(location);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);

    const handleExport = useCallback(() => {
        alert("Export functionality would be implemented here");
    }, []);



    const handleDelete = useCallback(
        async (id: number) => {
            const res = await deleteApi(
                endPoints.deleteUser(id),
                {
                    setLoading,
                    useAuth: true,
                    successMsg: "User deleted successfully",
                    errorMsg: "Failed to delete user",
                }
            );

            if (res !== null) {
                return;
            }
        },
        []
    );


    const handleSaveLocation = useCallback(
        async (payload: Partial<CreateLocationPayload>) => {
            if (isEditing && selectedLocation) {
                // 🔵 EDIT USER
                const updatedLocation = await putApi<LocationResponse>(
                    `${endPoints.editLocation(selectedLocation.location.location_id)}`,
                    payload,
                    {
                        setLoading,
                        useAuth: true,
                        successMsg: "Location updated successfully",
                        errorMsg: "Failed to update location",
                    }
                );

                if (updatedLocation) {
                    setLocationData(prev =>
                        prev.map(location =>
                            location.location.location_id === selectedLocation.location.location_id ? updatedLocation : location
                        )
                    );
                }
            } else {
                // 🟢 ADD USER
                const newLocation = await postApi<LocationResponse>(
                    endPoints.createLocation,
                    payload,
                    {
                        setLoading,
                        useAuth: true,
                        successMsg: "Location created successfully",
                        errorMsg: "Failed to create location",
                    }
                );

                if (newLocation) {
                    setLocationData(prev => [...prev, newLocation]);
                }
            }

            setAddEditModalOpen(false);
        },
        [isEditing, selectedLocation]
    );



    const start = page * rowsPerPage + 1;
    const end = Math.min(start + filteredLocation.length - 1, total);


    return (
        <DashboardLayout>
            <Box>
                {/* Page Header */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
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
                            <ArrowBackIcon />
                        </IconButton>

                        <Box>
                            <Typography variant="h5" fontWeight={700}>
                                Location Management
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => navigate('/system-settings/location-management/site')}
                            sx={{ borderRadius: '5px', }}
                        >
                            View All Sites
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<Add />}
                            onClick={handleAddLocation}
                            sx={{ borderRadius: '5px', }}
                        >
                            Add New Location
                        </Button>
                    </Box>
                </Box>


                {/* Main Table */}
                <Card sx={{
                    borderRadius: 1,
                    border: "1px solid rgba(0, 119, 255, 0.1)",
                    boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)",
                    overflow: "hidden"
                }}>
                    {/* Table Header */}
                    <TableHeader
                        onExport={handleExport}
                        onOpenFilters={handleOpenFilters}
                        appliedFilters={appliedFilters}
                        filteredCount={filteredLocation.length}
                        totalCount={locationRecords.length}
                    />

                    {/* Table */}
                    <TableContainer sx={{
                        border: '1px solid rgba(0, 119, 255, 0.2)',
                        '& .MuiTable-root': {
                            borderCollapse: 'collapse',
                        }
                    }}>
                        <Table sx={{ minWidth: 650 }} size="small">
                            <TableHead sx={{
                                background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)",
                                '& .MuiTableCell-root': {
                                    borderRight: '1px solid rgba(0, 119, 255, 0.15)',
                                    '&:last-child': {
                                        borderRight: 'none',
                                    }
                                }
                            }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Sr No.</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Location ID</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Location Name</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }} align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody sx={{
                                '& .MuiTableCell-root': {
                                    borderRight: '1px solid rgba(0, 119, 255, 0.15)',
                                    '&:last-child': {
                                        borderRight: 'none',
                                    }
                                }
                            }}>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                                            <Typography variant="body1">Loading locations...</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) :
                                    filteredLocation.length > 0 ? (
                                        filteredLocation
                                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                            .map((location, index) => (
                                                <LocationTableRow
                                                    key={location.location_id}
                                                    index={index}
                                                    page={page}
                                                    rowsPerPage={rowsPerPage}
                                                    location={location}
                                                    onViewDetails={handleViewDetails}
                                                    onEditLocation={handleEditCamera}
                                                    onDelete={handleDelete}
                                                />
                                            ))
                                    ) : (
                                        <TableRow>
                                            <TableCell
                                                colSpan={9}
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

                    {/* Pagination */}
                    <TablePagination
                        rowsPerPageOptions={[10, 15, 20]}
                        component="div"
                        count={total}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        sx={{ border: 0 }}
                    />

                    {/* Summary */}
                    <Box sx={{
                        mt: 1,
                        p: 1,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <Typography variant="caption" color="text.secondary">
                            Showing {filteredLocation.length === 0 ? 0 : start}–{end} of {total} locations
                        </Typography>
                    </Box>
                </Card>
            </Box>


            {/* Modals */}
            <AddEditLocationModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveLocation}
                location={selectedLocation}
                isEdit={isEditing}
            />

            {/* <UserDetailsModal
                open={locationDetailsOpen}
                onClose={() => setLocationDetailsOpen(false)}
                location={selectedLocation}
            /> */}

            <LocationFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplyFilters}
                initialFilters={appliedFilters}
            />
        </DashboardLayout>
    );
};

export default LocationManagement;