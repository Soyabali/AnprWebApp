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
    Paper,
    Grid,
} from "@mui/material";
import { Add } from "@mui/icons-material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

// Components
import TableHeader from "./components/TableHeader";
import CameraTableRow from "./components/CameraTableRow";
import { AddEditCameraModal, CameraDetailsModal, CameraFiltersModal, ExportCameraModal, VideoFeedModal } from "../../../components/Modals";

// Types & Data
import { Camera, CameraFilterState, CameraFormData, CameraListApiResponse } from "./types/camera";
import { INITIAL_CAMERA_FILTERS } from "./data/cameraData";
import { deleteApi, getApi, patchApi, postApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";
import { CameraStreamData, CameraStreamInfo, CameraStreamResponse } from "../../Dashboard/type/dashboard";
import CameraTableSkeleton from "../../../components/Skeleton/CameraTableSkeleton";
import axios from "axios";
import { BaseUrl, getAuthHeaders } from "../../../components/BaseURl/BaseUrl";
import { showToast } from "../../../components/common/toastService";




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
    const [streamInfo, setStreamInfo] = useState<CameraStreamInfo | null>(null);
    const [exportModalOpen, setExportModalOpen] = useState(false);


    const [cameraloading, setCameraLoading] = useState(false);
    const [cameradeleteloading, setCameraDeleteLoading] = useState(false);
    const [addcameraloading, setAddCameraLoading] = useState(false);
    const [updatecameraloading, setUpdateCameraLoading] = useState(false);
    const [exportingLoading, setExportingLoading] = useState(false);

    const [streamingonloading, setStreamingOnLoading] = useState(false);
    const [streamingoffloading, setStreamingOffLoading] = useState(false);

    const FetchCameras = useCallback(async () => {
        await getApi<CameraListApiResponse>
            (endPoints.getallCameraData(
                {
                    page: page + 1,
                    page_size: rowsPerPage,
                    location_id: appliedFilters.locationFilter,
                    site_id: appliedFilters.siteFilter,
                    ip_address: appliedFilters?.searchTerm,
                    health_status: appliedFilters.statusFilter,
                }
            ),
                {
                    setLoading: setCameraLoading,
                    useAuth: true,
                    errorMsg: "Failed to Fetch Cameras!",
                    additionalFunctions: [
                        (res) => {
                            setCameraData(res.data);
                            setTotal(res.meta.total);
                        },
                    ],
                });
    }, [page, rowsPerPage, appliedFilters]);


    useEffect(() => {
        FetchCameras();
    }, [FetchCameras]);




    const handleOpenStreming = useCallback(
        async (payload: Partial<CameraStreamData>) => {
            if (!payload.camera_id) return;

            await postApi<CameraStreamResponse>(
                endPoints.streamUrl(payload.camera_id),
                payload,
                {
                    setLoading: setStreamingOnLoading,
                    useAuth: true,
                    successMsg: "Camera streaming successfully",
                    errorMsg: "Failed to streaming camera",
                    additionalFunctions: [
                        (res) => {
                            setStreamInfo(res?.data ?? null);
                        },
                    ],
                }
            );
        },
        []
    );

    const handleCloseStreming = useCallback(
        async (payload: Partial<CameraStreamData>) => {
            try {
                if (payload?.camera_id) {

                    await postApi<CameraStreamResponse>(
                        endPoints.stopStreamUrl(payload.camera_id),
                        payload,
                        {
                            setLoading: setStreamingOffLoading,
                            useAuth: true,
                            successMsg: "Camera streaming stopped",
                            errorMsg: "Failed to stop camera streaming",
                            additionalFunctions: [
                                (res) => {
                                    setStreamInfo(res?.data ?? null);
                                },
                            ],
                        }
                    );
                }
            } finally {
                setStreamInfo(null);
                setVideoModalOpen(false);
                setSelectedCamera(null);
            }
        },
        []
    );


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


    // Event Handlers
    const handleApplyFilters = useCallback((newFilters: CameraFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, []);

    const handleViewVideo = useCallback((camera: Camera) => {
        setSelectedCamera(camera);
        setVideoModalOpen(true);
        handleOpenStreming({ camera_id: camera.camera_id })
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
                const updatedCamera = await patchApi<Camera>(
                    `${endPoints.editCamera(selectedCamera.camera_id)}`,
                    payload,
                    {
                        setLoading: setUpdateCameraLoading,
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
                const newCamera = await postApi<Camera>(
                    endPoints.createcamera,
                    payload,
                    {
                        setLoading: setAddCameraLoading,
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
                    setLoading: setCameraDeleteLoading,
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

    const handleExport = useCallback(
        async (reportType: "excel" | "csv" | "pdf") => {
            setExportingLoading(true); // ✅ start loader

            try {
                const response = await axios.get(
                    `${BaseUrl}${endPoints.exportCameras(
                        {
                            report_type: reportType,
                            location_id: appliedFilters.locationFilter,
                            site_id: appliedFilters.siteFilter,
                            ip_address: appliedFilters?.searchTerm,
                            health_status: appliedFilters.statusFilter,
                        }
                    )}`,
                    {
                        ...getAuthHeaders(),
                        responseType: "blob",
                    }
                );

                // ✅ filename from header
                const disposition = response.headers["content-disposition"];
                let fileName = `camera_report.${reportType === "excel" ? "xlsx" : reportType}`;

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

                showToast("Camera exported successfully", "success");
                FetchCameras();
            } catch (error) {
                showToast("Failed to export camera", "error");
            } finally {
                setExportingLoading(false); // ✅ stop loader ALWAYS
            }
        },
        []
    );




    const start = page * rowsPerPage + 1;
    const end = Math.min(start + cameraData?.length - 1, total);


    return (
        <DashboardLayout>
            <CameraFiltersModal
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
                                Camera Management
                            </Typography>
                        </Box>
                    </Box>
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<Add />}
                        onClick={handleAddCamera}
                        sx={{ borderRadius: '5px', fontSize: "13px", boxShadow: "none" }}
                    >
                        Add New Camera
                    </Button>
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
                        filteredCount={cameraData?.length}
                        totalCount={cameraData?.length}
                    />

                    {/* Table */}
                    {cameraloading ?
                        <CameraTableSkeleton header={7} rows={rowsPerPage} />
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
                                            "Camera ID",
                                            "Site",
                                            "Location",
                                            "IP Address",
                                            "Status",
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
                                    {cameraData?.length > 0 ? (
                                        cameraData?.map((camera, index) => (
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
                                                loading={cameradeleteloading}
                                            />
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell
                                                colSpan={7}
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
                    <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            {/* Summary */}
                            <Typography variant="caption" color="text.secondary">
                                Showing {cameraData?.length === 0 ? 0 : start}–{end} of {total} cameras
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

                {/* Modals */}
                <AddEditCameraModal
                    open={addEditModalOpen}
                    onClose={() => setAddEditModalOpen(false)}
                    onSave={handleSaveCamera}
                    camera={selectedCamera}
                    isEdit={isEditing}
                    loading={!isEditing ? addcameraloading : updatecameraloading}
                />

                <CameraDetailsModal
                    open={detailsModalOpen}
                    onClose={() => setDetailsModalOpen(false)}
                    camera={selectedCamera}
                    handleViewVideo={handleViewVideo}
                />

                <VideoFeedModal
                    open={videoModalOpen}
                    onClose={() =>
                        handleCloseStreming({
                            camera_id: selectedCamera?.camera_id,
                        })
                    }
                    camera={selectedCamera}
                    streamurl={streamInfo}
                    streamingonloading={streamingonloading}
                    streamingoffloading={streamingoffloading}
                />
            </Box>
        </DashboardLayout>
    );
};

export default CameraManagement;