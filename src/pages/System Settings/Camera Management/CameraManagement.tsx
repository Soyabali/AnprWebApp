/** @format */

import { useState, useCallback, useEffect } from "react";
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
    Alert
} from "@mui/material";
import { Add } from "@mui/icons-material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

// Components
import TableHeader from "./components/TableHeader";
import CameraTableRow from "./components/CameraTableRow";
import { AddEditCameraModal, CameraDetailsModal, CameraFiltersModal, VideoFeedModal } from "../../../components/Modals";


// Hooks
import { useFilteredCameras, useCameraStatistics, useUniqueValues } from "./hooks/useCameraFilters";

// Types & Data
import { Camera, CameraFilterState, CameraFormData } from "./types/camera";
import { INITIAL_CAMERA_FILTERS } from "./data/cameraData";
import { NotificationState } from "../../Reports/types";
import { deleteApi, getApi, patchApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";




const CameraManagement = () => {
    // State
    const navigate = useNavigate();

    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null);
    const [detailsModalOpen, setDetailsModalOpen] = useState<boolean>(false);
    const [videoModalOpen, setVideoModalOpen] = useState<boolean>(false);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [cameraData, setCameraData] = useState<Camera[]>([]);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<CameraFilterState>(INITIAL_CAMERA_FILTERS);
    const [notification, setNotification] = useState<NotificationState>({
        open: false,
        message: '',
        severity: 'success'
    });

    const [loading, setLoading] = useState(false);

    const FetchCameras = async () => {
        await getApi<{
            data: Camera[]; meta: {
                total: number;
            };
        }>(endPoints.getallCameraData(page + 1, rowsPerPage), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Cameras!",
            additionalFunctions: [
                (res) => {
                    setCameraData(res.data);
                    setTotal(res.meta.total);
                },
            ],
        });
    };


    useEffect(() => {
        FetchCameras();
    }, [page, rowsPerPage]);

    const queryRecords: Camera[] = cameraData;


    // Custom hooks for optimized calculations
    const filteredCameras = useFilteredCameras(queryRecords, appliedFilters);
    const statistics = useCameraStatistics(filteredCameras);
    // const uniqueValues = useUniqueValues(queryRecords);


    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);


    const handleChangePage = useCallback(
        (_: unknown, newPage: number) => {
            setPage(newPage);
        },
        []
    );

    // Event Handlers
    const handleApplyFilters = useCallback((newFilters: CameraFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
    }, []);

    const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    }, []);


    const handleViewVideo = useCallback((camera: Camera) => {
        setSelectedCamera(camera);
        setVideoModalOpen(true);
    }, []);

    const handleViewDetails = useCallback((camera: Camera) => {
        setSelectedCamera(camera);
        setDetailsModalOpen(true);
    }, []);

    const handleAddCamera = useCallback(() => {
        setSelectedCamera(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);

    const handleEditCamera = useCallback((camera: Camera) => {
        setSelectedCamera(camera);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);



    const handleSaveCamera = useCallback(
        async (payload: Partial<CameraFormData>) => {
            if (isEditing && selectedCamera) {
                // 🔵 EDIT Camera
                const updatedCamera = await patchApi<Camera>(
                    `${endPoints.editCamera(selectedCamera.camera_id)}`,
                    payload,
                    {
                        setLoading,
                        useAuth: true,
                        successMsg: "Camera updated successfully",
                        errorMsg: "Failed to update camera",
                    }
                );

                if (updatedCamera) {
                    setCameraData(prev =>
                        prev.map(camera =>
                            camera.camera_id === selectedCamera.camera_id ? updatedCamera : camera
                        )
                    );
                    FetchCameras();
                }
            } else {
                // 🟢 ADD Camera
                const newCamera = await postApi<Camera>(
                    endPoints.createcamera,
                    payload,
                    {
                        setLoading,
                        useAuth: true,
                        successMsg: "Camera created successfully",
                        errorMsg: "Failed to create camera",
                    }
                );

                if (newCamera) {
                    setCameraData(prev => [...prev, newCamera]);
                    FetchCameras();
                }
            }

            setAddEditModalOpen(false);
        },
        [isEditing, selectedCamera]
    );

    const handleDelete = useCallback(
        async (id: string) => {
            const res = await deleteApi(
                endPoints.deleteCamera(id),
                {
                    setLoading,
                    useAuth: true,
                    successMsg: "Camera deleted successfully",
                    errorMsg: "Failed to delete camera",
                }
            );

            if (res !== null) {
                FetchCameras();
            }
        },
        []
    );

    const handleCloseNotification = useCallback(() => {
        setNotification(prev => ({ ...prev, open: false }));
    }, []);


    const handleExport = useCallback(() => {
        alert("Export functionality would be implemented here");
    }, []);

    const start = page * rowsPerPage + 1;
    const end = Math.min(start + filteredCameras?.length - 1, total);


    return (
        <DashboardLayout>
            {/* Filters Modal */}
            <CameraFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplyFilters}
                initialFilters={appliedFilters}
            />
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
                                Camera Management
                            </Typography>
                        </Box>
                    </Box>
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<Add />}
                        onClick={handleAddCamera}
                        sx={{ borderRadius: '5px' }}
                    >
                        Add New Camera
                    </Button>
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
                        filteredCount={filteredCameras?.length}
                        totalCount={queryRecords?.length}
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
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Camera ID</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Site</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Location</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>IP Address</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Status</TableCell>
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
                                        <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                                            <Typography variant="body1">Loading cameras...</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) :
                                    filteredCameras?.length > 0 ? (
                                        filteredCameras?.map((camera, index) => (
                                            <CameraTableRow
                                                key={camera.camera_id}
                                                index={index}
                                                page={page}
                                                rowsPerPage={rowsPerPage}
                                                camera={camera}
                                                onViewDetails={handleViewDetails}
                                                onViewVideo={handleViewVideo}
                                                onEditCamera={handleEditCamera}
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
                            Showing {filteredCameras?.length === 0 ? 0 : start}–{end} of {total} cameras
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {statistics.onlineCount} online
                        </Typography>
                    </Box>
                </Card>

                {/* Modals */}
                <AddEditCameraModal
                    open={addEditModalOpen}
                    onClose={() => setAddEditModalOpen(false)}
                    onSave={handleSaveCamera}
                    camera={selectedCamera}
                    isEdit={isEditing}
                />

                <CameraDetailsModal
                    open={detailsModalOpen}
                    onClose={() => setDetailsModalOpen(false)}
                    camera={selectedCamera}
                    handleViewVideo={handleViewVideo}
                />

                <VideoFeedModal
                    open={videoModalOpen}
                    onClose={() => setVideoModalOpen(false)}
                    camera={selectedCamera}
                />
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
            </Box>
        </DashboardLayout>
    );
};

export default CameraManagement;