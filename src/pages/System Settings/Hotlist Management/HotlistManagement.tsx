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
    Snackbar,
    Alert,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Add } from "@mui/icons-material";
import { useCallback, useEffect, useState } from "react";
import { CreateHotlistPayload, HotlistVehicle, NotificationState, HotlistFilterState } from "./Types/hotlist";
import TableHeader from "./components/TableHeader";
import { INITIAL_HOTLIST_FILTERS, SAMPLE_HOTLIST_DATA } from "./data/hotlistData";
import { useFilteredHotlists } from "./hooks/useHotlistFilters";
import HotlistTableRow from "./components/HotlistTableRow";
import { AddEditHotlistVehicleModal, HotlistDetailsModal } from "../../../components/Modals";


const HotlistManagement = () => {
    const navigate = useNavigate();
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [selectedVehicle, setSelectedVehicle] = useState<HotlistVehicle | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [vehicleDetailsOpen, setVehicleDetailsOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<HotlistFilterState>(INITIAL_HOTLIST_FILTERS);
    const [hotlistData, setHotlistData] = useState<HotlistVehicle[]>(SAMPLE_HOTLIST_DATA);
    const [notification, setNotification] = useState<NotificationState>({
        open: false,
        message: '',
        severity: 'success'
    });
    const [loading, setLoading] = useState(false);

    const fetchHotlists = async () => {

        setHotlistData(SAMPLE_HOTLIST_DATA); // Using sample data for now
    };

    useEffect(() => {
        fetchHotlists();
    }, []);

    const filteredVehicles = useFilteredHotlists(hotlistData, appliedFilters);

    const handleAddVehicle = useCallback(() => {
        setSelectedVehicle(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);

    const handleExport = useCallback(() => {
        // Export functionality
        const csvContent = [
            ['License Plate', 'Vehicle', 'List Type', 'Reason', 'Severity', 'Status', 'Added Date', 'Detection Count'],
            ...filteredVehicles.map(v => [
                v.license_plate,
                `${v.vehicle_make} ${v.vehicle_model}`,
                v.list_type,
                v.reason,
                v.severity,
                v.status,
                new Date(v.added_date).toLocaleDateString(),
                v.detection_count.toString()
            ])
        ].map(row => row.join(',')).join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `hotlist-export-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);

        setNotification({
            open: true,
            message: 'Hotlist exported successfully',
            severity: 'success'
        });
    }, [filteredVehicles]);

    const handleRefresh = useCallback(() => {
        fetchHotlists();
        setNotification({
            open: true,
            message: 'Hotlist refreshed',
            severity: 'info'
        });
    }, []);

    const handleViewDashboard = useCallback(() => {
        navigate('/dashboard/hotlist-analytics');
    }, [navigate]);

    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);

    const handleViewDetails = useCallback((vehicle: HotlistVehicle) => {
        setSelectedVehicle(vehicle);
        setVehicleDetailsOpen(true);
    }, []);

    const handleEditVehicle = useCallback((vehicle: HotlistVehicle) => {
        setSelectedVehicle(vehicle);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);

    const handleDelete = useCallback(async (id: number) => {
        if (window.confirm('Are you sure you want to delete this vehicle from the hotlist?')) {

            // Simulate API call
            setHotlistData(prev => prev.filter(v => v.id !== id));
            setNotification({
                open: true,
                message: 'Vehicle removed from hotlist',
                severity: 'success'
            });
        }
    }, []);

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

    const handleCloseNotification = useCallback(() => {
        setNotification(prev => ({ ...prev, open: false }));
    }, []);

    const handleSaveVehicle = useCallback(async (payload: CreateHotlistPayload) => {
        // TODO: Replace with actual API call
        if (isEditing && selectedVehicle) {
            // Edit vehicle
            // const updatedVehicle = await putApi<HotlistVehicle>(
            //     endPoints.updateHotlist(selectedVehicle.id),
            //     payload,
            //     {
            //         setLoading,
            //         useAuth: true,
            //         successMsg: "Vehicle updated successfully",
            //         errorMsg: "Failed to update vehicle",
            //     }
            // );
            // if (updatedVehicle) {
            //     setHotlistData(prev =>
            //         prev.map(v => v.id === selectedVehicle.id ? updatedVehicle : v)
            //     );
            // }

            // Simulate API call
            const updatedVehicle: HotlistVehicle = {
                ...selectedVehicle,
                ...payload,
                id: selectedVehicle.id,
                added_by: selectedVehicle.added_by,
                added_date: selectedVehicle.added_date,
                last_seen: selectedVehicle.last_seen,
                last_seen_location: selectedVehicle.last_seen_location,
                detection_count: selectedVehicle.detection_count,
                status: payload.expiry_date && new Date(payload.expiry_date) < new Date() ? 'EXPIRED' : 'ACTIVE',
            };
            setHotlistData(prev => prev.map(v => v.id === selectedVehicle.id ? updatedVehicle : v));
        } else {
            // Add new vehicle
            // const newVehicle = await postApi<HotlistVehicle>(
            //     endPoints.createHotlist,
            //     payload,
            //     {
            //         setLoading,
            //         useAuth: true,
            //         successMsg: "Vehicle added to hotlist",
            //         errorMsg: "Failed to add vehicle",
            //     }
            // );
            // if (newVehicle) {
            //     setHotlistData(prev => [...prev, newVehicle]);
            // }

            // Simulate API call
            const newVehicle: HotlistVehicle = {
                id: Date.now(),
                ...payload,
                expiry_date: payload.expiry_date ?? null, // ✅ FIX
                added_by: 'Current User',
                added_date: new Date().toISOString(),
                last_seen: null,
                last_seen_location: null,
                detection_count: 0,
                status:
                    payload.expiry_date && new Date(payload.expiry_date) < new Date()
                        ? 'EXPIRED'
                        : 'ACTIVE',
                image_url: payload.image_file
                    ? URL.createObjectURL(payload.image_file)
                    : null,
            };
            setHotlistData(prev => [...prev, newVehicle]);
        }

        setAddEditModalOpen(false);
        setNotification({
            open: true,
            message: isEditing ? 'Vehicle updated successfully' : 'Vehicle added to hotlist',
            severity: 'success'
        });
    }, [isEditing, selectedVehicle]);

    const handleApplyFilters = useCallback((newFilters: HotlistFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
    }, []);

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
                                Hotlist Management
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<Add />}
                            onClick={handleAddVehicle}
                            sx={{ borderRadius: '5px', }}
                        >
                            Add New Vehicle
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
                        onRefresh={handleRefresh}
                        onAddNew={handleAddVehicle}
                        onViewDashboard={handleViewDashboard}
                        appliedFilters={appliedFilters}
                        filteredCount={filteredVehicles.length}
                        totalCount={hotlistData.length}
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
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>#</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Vehicle</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Vehicle Type</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Last seen</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Last seen Location</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Reason</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Added Date</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Status</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Detections</TableCell>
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
                                            <Typography variant="body1">Loading hotlist vehicles...</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) :
                                    filteredVehicles.length > 0 ? (
                                        filteredVehicles
                                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                            .map((vehicle, index) => (
                                                <HotlistTableRow
                                                    key={vehicle.id}
                                                    index={index}
                                                    page={page}
                                                    rowsPerPage={rowsPerPage}
                                                    vehicle={vehicle}
                                                    onViewDetails={handleViewDetails}
                                                    onEditVehicle={handleEditVehicle}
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
                                                        No vehicles found
                                                    </Typography>
                                                    <Typography variant="body2">
                                                        Try adjusting your filters or add new vehicles to the hotlist.
                                                    </Typography>
                                                    <Button
                                                        variant="contained"
                                                        startIcon={<Add />}
                                                        onClick={handleAddVehicle}
                                                        sx={{ mt: 1 }}
                                                    >
                                                        Add First Vehicle
                                                    </Button>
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
                        count={filteredVehicles.length}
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
                        alignItems: "center",
                        background: "rgba(255, 61, 0, 0.02)",
                    }}>
                        <Typography variant="caption" color="text.secondary">
                            Showing {Math.min(rowsPerPage, filteredVehicles.length - page * rowsPerPage)} of {filteredVehicles.length} vehicles
                        </Typography>
                    </Box>
                </Card>
            </Box>

            {/* Modals */}
            <AddEditHotlistVehicleModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveVehicle}
                vehicle={selectedVehicle}
                isEdit={isEditing}
            />
            
            <HotlistDetailsModal
                open={vehicleDetailsOpen}
                onClose={() => setVehicleDetailsOpen(false)}
                vehicle={selectedVehicle}
            />

            {/* <HotlistFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplyFilters}
                initialFilters={appliedFilters}
            /> */}

            {/* Notification Snackbar */}
            <Snackbar
                open={notification.open}
                autoHideDuration={4000}
                onClose={handleCloseNotification}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    onClose={handleCloseNotification}
                    severity={notification.severity}
                    sx={{ width: '100%' }}
                >
                    {notification.message}
                </Alert>
            </Snackbar>
        </DashboardLayout>
    );
};

export default HotlistManagement;