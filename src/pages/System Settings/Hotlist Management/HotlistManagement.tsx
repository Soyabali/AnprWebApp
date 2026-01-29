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
import { HotlistVehicleRecord, HotlistFilterState, VehicleListResponse, HotlistFormData } from "./Types/hotlist";
import TableHeader from "./components/TableHeader";
import { INITIAL_HOTLIST_FILTERS } from "./data/hotlistData";
import HotlistTableRow from "./components/HotlistTableRow";
import { AddEditHotlistVehicleModal, ExportCameraModal, HotlistDetailsModal, HotlistFiltersModal } from "../../../components/Modals";
import { deleteApi, getApi, patchApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";
import CameraTableSkeleton from "../../../components/Skeleton/CameraTableSkeleton";
import { showToast } from "../../../components/common/toastService";
import { BaseUrl, getAuthHeaders } from "../../../components/BaseURl/BaseUrl";
import axios from "axios";


const HotlistManagement = () => {
    const navigate = useNavigate();
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [selectedVehicle, setSelectedVehicle] = useState<HotlistVehicleRecord | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [vehicleDetailsOpen, setVehicleDetailsOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<HotlistFilterState>(INITIAL_HOTLIST_FILTERS);
    const [hotlistData, setHotlistData] = useState<HotlistVehicleRecord[]>([]);
    const [loading, setLoading] = useState(false);
    const [addloading, setAddLoading] = useState(false);
    const [Editloading, setEditLoading] = useState(false);
    const [toggleLoadingId, setToggleLoadingId] = useState<string | null>(null);

    const [exportingLoading, setExportingLoading] = useState(false);
    const [exportModalOpen, setExportModalOpen] = useState(false);


    const fetchHotlists = useCallback(async () => {
        await getApi<VehicleListResponse>
            (endPoints.getallHotlistData(
                {
                    page: page + 1,
                    page_size: rowsPerPage,
                    from_date: appliedFilters.fromDateFilter ?? undefined,
                    to_date: appliedFilters.toDateFilter ?? undefined,
                    search: appliedFilters?.searchFilter,
                    status: appliedFilters.statusFilter,
                    vehicle_type: appliedFilters.vehicleTypeFilter,
                    alert_enabled: appliedFilters.alertFilter ?? undefined,
                }
            ),
                {
                    setLoading,
                    useAuth: true,
                    errorMsg: "Failed to Fetch hotlist!",
                    additionalFunctions: [
                        (res) => {
                            setHotlistData(res.records);
                            setTotal(res.meta.total);
                        },
                    ],
                });
    }, [page, rowsPerPage, appliedFilters]);


    useEffect(() => {
        fetchHotlists();
    }, [page, rowsPerPage, appliedFilters]);



    const handleChangePage = useCallback(
        (_: unknown, newPage: number) => {
            setPage(newPage);
        },
        []
    );


    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);


    // Event Handlers
    const handleApplyFilters = useCallback((newFilters: HotlistFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, []);


    const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    }, []);

    const handleViewDetails = useCallback((vehicle: HotlistVehicleRecord) => {
        setSelectedVehicle(vehicle);
        setVehicleDetailsOpen(true);
    }, []);



    const handleAddVehicle = useCallback(() => {
        setSelectedVehicle(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);


    const handleEditVehicle = useCallback((vehicle: HotlistVehicleRecord) => {
        setSelectedVehicle(vehicle);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);




    const handleSaveVehicle = useCallback(
        async (payload: Partial<HotlistFormData>) => {
            if (isEditing && selectedVehicle) {
                const updatedHotlistlist = await putApi<HotlistVehicleRecord>(
                    `${endPoints.edithotlist(selectedVehicle.id)}`,
                    payload,
                    {
                        setLoading: setEditLoading,
                        useAuth: true,
                        successMsg: "Hotlist Vehicle updated successfully",
                        errorMsg: "Failed to update hotlist vehicle",
                    }
                );
                if (updatedHotlistlist) {
                    setHotlistData(prev =>
                        prev.map(hot =>
                            hot.id === selectedVehicle.id ? updatedHotlistlist : hot
                        )
                    );
                    fetchHotlists();
                }
            } else {
                const newVehicle = await postApi<HotlistVehicleRecord>(
                    endPoints.createHotlist,
                    payload,
                    {
                        setLoading: setAddLoading,
                        useAuth: true,
                        successMsg: "Hotlist Vehicle created successfully",
                        errorMsg: "Failed to hotlist vehicle",
                    }
                );
                if (newVehicle) {
                    setHotlistData(prev => [...prev, newVehicle]);
                    fetchHotlists();
                }
            }

            setAddEditModalOpen(false);
        },
        [isEditing, selectedVehicle]
    );



    const handleDelete = useCallback(
        async (id: string) => {
            const res = await deleteApi(
                endPoints.deleteHotlist(id),
                {
                    useAuth: true,
                    successMsg: "Hotlist Vehicle deleted successfully",
                    errorMsg: "Failed to delete hotlist vehicle",
                }
            );
            if (res !== null) {
                fetchHotlists();
            }
        },
        []
    );

    const handleToggle = useCallback(
        async (id: string, enabled: boolean) => {
            if (!id) return;
            try {
                setToggleLoadingId(id);

                const res = await patchApi(
                    endPoints.togleAlertHotlist(id),
                    { alert_enabled: enabled },
                    {
                        useAuth: true,
                        successMsg: enabled
                            ? "Hotlist vehicle alert enabled successfully"
                            : "Hotlist vehicle alert disabled successfully",
                        errorMsg: "Failed to update hotlist vehicle alert",
                    }
                );

                if (res !== null) {
                    fetchHotlists();
                }
            } finally {
                setToggleLoadingId(null);
            }
        },
        [fetchHotlists]
    );


    // Call it like this:
    const handleToggleFromRow = (id: string, enabled: boolean) => {
        handleToggle(id, enabled);
    };

    const handleExport = useCallback(
        async (reportType: "excel" | "csv" | "pdf") => {
            setExportingLoading(true); // ✅ start loader

            try {
                const response = await axios.get(
                    `${BaseUrl}${endPoints.exportHotlist(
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
                let fileName = `hotlist_vehicles_report.${reportType === "excel" ? "xlsx" : reportType}`;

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

                showToast("Hotlist Vehicles exported successfully", "success");
                fetchHotlists();
            } catch (error) {
                showToast("Failed to export hotlist vehicle", "error");
            } finally {
                setExportingLoading(false);
            }
        },
        []
    );


    const start = page * rowsPerPage + 1;
    const end = Math.min(start + hotlistData?.length - 1, total);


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
                            sx={{ borderRadius: '5px', fontSize: "13px", boxShadow: "none" }}
                        >
                            Add New Vehicle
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
                        filteredCount={hotlistData?.length}
                        totalCount={hotlistData?.length}
                    />

                    {/* Table */}
                    {loading ?
                        <CameraTableSkeleton rows={rowsPerPage} header={9} />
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
                                            "Vehicle",
                                            "Vehicle Type",
                                            "Last seen",
                                            "Last seen Location",
                                            "Reason",
                                            "Added Date",
                                            "Status",
                                            "Detections",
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
                                    {hotlistData.length > 0 ? (
                                        hotlistData.map((vehicle, index) => (
                                            <HotlistTableRow
                                                key={vehicle.id}
                                                index={index}
                                                page={page}
                                                rowsPerPage={rowsPerPage}
                                                vehicle={vehicle}
                                                toggleLoadingId={toggleLoadingId ?? ''}
                                                onViewDetails={handleViewDetails}
                                                onEditVehicle={handleEditVehicle}
                                                onDelete={handleDelete}
                                                onToggle={handleToggleFromRow}
                                            />
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell
                                                colSpan={10}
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
                                Showing {hotlistData?.length === 0 ? 0 : start}–{end} of {total} vehicles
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
            <AddEditHotlistVehicleModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveVehicle}
                vehicle={selectedVehicle}
                isEdit={isEditing}
                loading={isEditing ? Editloading : addloading}
            />

            <HotlistDetailsModal
                open={vehicleDetailsOpen}
                onClose={() => setVehicleDetailsOpen(false)}
                vehicle={selectedVehicle}
            />

            <HotlistFiltersModal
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
            {/* Notification Snackbar */}
        </DashboardLayout>
    );
};

export default HotlistManagement;