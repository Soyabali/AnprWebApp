import { useCallback, useEffect, useRef, useState } from "react";
import {
    Box,
    Typography,
    IconButton,
    Modal,
    Button,
    Paper,
    Chip,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    Grid,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Divider,
    DialogActions,
    Tooltip,
    FormControlLabel,
    RadioGroup,
    Radio,
    CircularProgress,
    Card,
} from "@mui/material";
import {
    Videocam,
    Wifi,
    WifiOff,
    PlayArrow,
    // Refresh,
    Close,
    Edit,
    Add,
    Cancel,
    Save,
    Wifi as WifiIcon,
    FilterList,
    Search,
    CalendarToday,
    DirectionsCar,
    LocationOn,
    CameraAlt,
    ContentCopy,
    Check,
    Download,
    Description,
    TableChart,
    ZoomIn,
    ZoomOut,
    RotateLeft,
    RotateRight,
    LocalShipping,
    TwoWheeler,
    AccessTime,
    PictureAsPdf,
    Public,
    Place,
    Apartment,
    Business,
    Domain,
    FilterAlt,
    RestartAlt,
    CheckCircle,
    NotificationsActive,
    Category,
} from "@mui/icons-material";
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import FolderSpecialIcon from '@mui/icons-material/FolderSpecial';

import ElectricRickshawIcon from '@mui/icons-material/ElectricRickshaw';

import { useTheme, useMediaQuery } from "@mui/material";
import { AddEditCameraModalProps, Camera, CameraFiltersModalProps, CameraFilterState, CameraFormData, CameraListApiResponse, ExportCameraModalProps, ReportType } from "../../pages/System Settings/Camera Management/types/camera";
import { DeleteConfirmationModalProps, VEHICLE_TYPES } from "./constants/modal";
import { Delete, Warning, } from '@mui/icons-material';
import { formatDateTime, getStatusColor } from "../../utils/utils";
import { RegistrationNumberUpdateModalProps, VehicleFiltersModalProps, VehicleFilterState, VehicleRegistrationNumber } from '../../pages/Vehicle Details/types/vehicleDetailsType';

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { DownloadFiltersModalProps, FileFilterState } from "../../pages/Reports/Types/types";
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { AddEditUserModalProps, AddEditUserRoleModalProps, CreateUserPayload, CreateUserRolePayload, UserDetailsModalProps, UserFiltersModalProps, UserFilterState, UserFormData, UserRole, UserRoleFiltersModalProps, UserRoleFilterState, UsersRoleListResponse } from '../../pages/System Settings/User Management/Types/user';
import { getApi } from "../../Repository/Api";
import endPoints from "../../Repository/apiConfig";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import SecurityIcon from "@mui/icons-material/Security";
import { AddEditHotlistVehicleModalProps, HotlistFilterState, HotlistFormData, HotlistVehicleDetailsModalProps, HotlistVehicleFiltersModalProps } from "../../pages/System Settings/Hotlist Management/Types/hotlist";
import { AddEditLocationModalProps, AddEditSiteModalProps, CreateLocationPayload, CreateSitePayload, LocationFiltersModalProps, LocationFilterState, locationdata, SiteFiltersModalProps, SiteFilterState, SiteLocationdata, locationResponse, SiteResponse } from "../../pages/System Settings/Location & Site Management/types/locationType";
import { showToast } from "../common/toastService";
import { LiveMonitorFilterState, LiveMonitoringFiltersModalProps } from "../../pages/Live Monitoring/Types/livemontoringtype";
import { VehicleClassifiedFiltersModalProps, VehicleClassifiedFilterState, VehicleImagePreviewModalProps } from '../../pages/Vehicle Classfication/types/vehicleclassficationType';
import { QueryRecordFiltersModalProps, QueryRecordFilterState } from "../../pages/Query Records/types/queryRecords";
import { CameraDetailsModalProps, VideoFeedModalProps } from "../../pages/Dashboard/type/dashboard";
import { CAMERA_STATUS_OPTIONS } from "../../pages/System Settings/Camera Management/data/cameraData";
import { AddEditProjectModalProps, CreateProjectPayload, projectdata, ProjectFiltersModalProps, ProjectFilterState, projectResponse } from "../../pages/System Settings/Project Management/types/ProjectType";
import { ImgUrl } from "../BaseURl/BaseUrl";
import { AIAlgorithmFiltersModalProps, ALGORITHM_CATEGORIES, AlgorithmFilterState } from "../../pages/System Settings/AI Algorithm Management/types/algorithmTypes";




const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <Box>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            {title}
        </Typography>
        <Paper variant="outlined" sx={{ p: 2, borderRadius: "5px" }}>
            <Stack spacing={1}>{children}</Stack>
        </Paper>
    </Box>
);

const Detail = ({
    label,
    value,
}: {
    label: string;
    value: React.ReactNode;
}) => (
    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        <Typography variant="body2" color="text.secondary">
            {label}
        </Typography>
        <Typography variant="body2" fontWeight={500} textAlign="right">
            {value}
        </Typography>
    </Box>
);


// Camera Details Modal Component
export const CameraDetailsModal = ({ open, onClose, camera, handleViewVideo }: CameraDetailsModalProps) => {
    if (!camera) return null;

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const [copiedUrl, setCopiedUrl] = useState(false);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedUrl(true);
        setTimeout(() => setCopiedUrl(false), 2000);
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 }
            }}
        >
            <Box sx={{
                width: {
                    xs: '95vw',
                    sm: '90vw',
                    md: 500,
                    lg: 550
                },
                maxWidth: 550,
                maxHeight: {
                    xs: '50vh', // Limit height on mobile
                    sm: '85vh',
                    md: '80vh'
                },
                bgcolor: 'background.paper',
                borderRadius: '5px',
                boxShadow: 24,
                p: { xs: 1, sm: 1, md: 1 },
                overflow: 'auto', // Add scroll if content is too long
                display: 'flex',
                flexDirection: 'column',
            }}>
                {/* Header */}
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: { xs: 2, sm: 1 },
                    position: 'sticky',
                    top: 0,
                    bgcolor: 'background.paper',
                    zIndex: 1,
                    pb: 1,
                }}>
                    <Typography variant="h6" fontWeight={600} sx={{ fontSize: { xs: '1rem', sm: '1.2rem' } }}>
                        <Videocam sx={{ mr: 1, verticalAlign: 'middle', fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
                        Camera {camera.camera_id}
                    </Typography>
                    <IconButton
                        onClick={onClose}
                        size="small"
                        sx={{ ml: 1 }}
                    >
                        <Close sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
                    </IconButton>
                </Box>

                {/* Scrollable Content */}
                <Box sx={{
                    overflowY: 'auto',
                    flex: 1,
                    pr: { xs: 0.5, sm: 0 } // Small padding for scrollbar
                }}>
                    <Stack spacing={{ xs: 1.5, sm: 1 }}>
                        {/* Camera Information */}
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ fontSize: { xs: '0.875rem', sm: '0.9rem' } }}>
                                Camera Information
                            </Typography>
                            <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2, borderRadius: '5px', } }}>
                                <Stack spacing={1.5}>
                                    {[
                                        { label: "Camera ID:", value: camera.camera_id },
                                        { label: "Site:", value: camera.site.site_name },
                                        { label: "Location:", value: camera.location.location_name },
                                        {
                                            label: "Latitude:",
                                            value: camera.latitude != null ? camera.latitude.toFixed(6) : "—",
                                        },
                                        {
                                            label: "Longitude:",
                                            value: camera.longitude != null ? camera.longitude.toFixed(6) : "—",
                                        },
                                        { label: "Created at:", value: formatDateTime(camera.created_at) }
                                    ].map((item, index) => (
                                        <Box key={index} sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: { xs: 0.5, sm: 0 } }}>
                                            <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                                                {item.label}
                                            </Typography>
                                            <Typography variant="body2" fontWeight={500} sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' }, textAlign: { xs: 'right', sm: 'left' } }}>
                                                {item.value}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                        </Box>

                        {/* Technical Specifications */}
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ fontSize: { xs: '0.875rem', sm: '0.9rem' } }}>
                                Technical Specifications
                            </Typography>
                            <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2, borderRadius: '5px', } }}>
                                <Stack spacing={1.5}>
                                    {[
                                        { label: "FPS:", value: camera.fps },
                                        { label: "Model:", value: `${camera.model}` }
                                    ].map((item, index) => (
                                        <Box key={index} sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: { xs: 0.5, sm: 0 } }}>
                                            <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                                                {item.label}
                                            </Typography>
                                            <Box sx={{
                                                width: { xs: '100%', sm: '60%' },
                                                textAlign: { xs: 'right', sm: 'right' }

                                            }}>
                                                <Typography variant="body2" fontWeight={500} sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                                                    {item.value}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                        </Box>

                        {/* Connection Status */}
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ fontSize: { xs: '0.875rem', sm: '0.9rem', } }}>
                                Connection Status
                            </Typography>
                            <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2, borderRadius: '5px', } }}>
                                <Stack spacing={1.5}>
                                    {[
                                        {
                                            label: "Status:",
                                            value: camera.status,
                                            isChip: true
                                        },
                                        { label: "IP Address:", value: `${camera.ip_address}` },
                                        { label: "Port:", value: `${camera.port}` },
                                        { label: "UserName:", value: `${camera.username}` },
                                        { label: "Protocol:", value: `${camera.protocol}` },
                                        { label: "Channel:", value: `${camera.channel}` },
                                        { label: "Subtype:", value: `${camera.subtype}` },
                                        { label: "Stream Url:", value: camera.stream_url, isStreamUrl: true },
                                    ].map((item, index) => (
                                        <Box key={index} sx={{
                                            display: 'flex',
                                            flexDirection: { xs: 'column', sm: 'row' },
                                            justifyContent: 'space-between',
                                            alignItems: { xs: 'flex-start', sm: 'center' },
                                            gap: { xs: 0.5, sm: 0 }
                                        }}>
                                            <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                                                {item.label}
                                            </Typography>
                                            <Box sx={{
                                                textAlign: { xs: 'right', sm: 'left' },
                                                mt: { xs: item.isChip ? 0 : 0, sm: 0 }
                                            }}>
                                                {item.isChip ? (
                                                    <Chip
                                                        label={camera.health_status}
                                                        size="small"
                                                        sx={{
                                                            bgcolor: getStatusColor(camera.health_status),
                                                            color: "#fff",
                                                            fontWeight: 500,

                                                            "& .MuiChip-icon": {
                                                                color: "#fff",
                                                            },
                                                            fontSize: { xs: '0.7rem', sm: '0.75rem' },
                                                            height: { xs: 24, sm: 28 }
                                                        }}
                                                        icon={camera.health_status === "online" ? <Wifi /> : <WifiOff />}
                                                    />

                                                ) : item.isStreamUrl ? (
                                                    <Box
                                                        sx={{
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 1,
                                                            maxWidth: { xs: "100%", sm: 360 },
                                                            p: 1,
                                                            borderRadius: "5px",
                                                            backgroundColor: "#f5f7fa",
                                                            border: "1px solid #e0e0e0",
                                                            overflowX: "auto",
                                                        }}
                                                    >
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                fontFamily: "monospace",
                                                                fontSize: "0.75rem",
                                                                whiteSpace: "pre-wrap",
                                                                wordBreak: "break-all",
                                                                flexGrow: 1,
                                                            }}
                                                        >
                                                            {item.value}
                                                        </Typography>

                                                        {/* Copy Button */}
                                                        <Tooltip title={copiedUrl ? "Copied!" : "Copy Stream URL"}>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() => handleCopy(item.value)}
                                                                sx={{ color: copiedUrl ? '#4caf50' : 'inherit' }}
                                                            >
                                                                {copiedUrl ? <Check fontSize="inherit" /> : <ContentCopy fontSize="inherit" />}
                                                            </IconButton>
                                                        </Tooltip>
                                                    </Box>
                                                ) : (
                                                    <Typography variant="body2" fontWeight={500} sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                                                        {item.value}
                                                    </Typography>
                                                )}
                                            </Box>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                        </Box>
                    </Stack>
                </Box>

                {/* Footer Buttons */}
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: { xs: 1, sm: 1.5 },
                    mt: { xs: 2, sm: 3 },
                    pt: 2,
                    position: 'sticky',
                    bottom: 0,
                    bgcolor: 'background.paper',
                    zIndex: 1,
                    borderTop: '1px solid',
                    borderColor: 'divider'
                }}>

                    <Button
                        variant="contained"
                        startIcon={<PlayArrow sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }} />}
                        onClick={() => camera && handleViewVideo(camera)}
                        disabled={!camera || camera.health_status !== "online"}
                        size={isMobile ? "small" : "medium"}
                        sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', borderRadius: '5px', boxShadow: "none" } }}
                    >
                        Live View
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

// Video Feed Modal Component
export const VideoFeedModal = ({ open, onClose, camera, streamurl, streamingonloading, streamingoffloading }: VideoFeedModalProps) => {
    if (!camera) return null;
    const imgRef = useRef<HTMLImageElement>(null);
    const wsRef = useRef<WebSocket | null>(null);
    const currentUrlRef = useRef<string | null>(null);


    useEffect(() => {
        if (!open || !camera || !streamurl) return;

        const wsUrl = `${streamurl.ws_url}`;
        const ws = new WebSocket(wsUrl);
        ws.binaryType = "blob";
        wsRef.current = ws;

        ws.onmessage = (event) => {
            if (imgRef.current) {
                // Revoke the previous URL to prevent memory leak
                if (currentUrlRef.current) {
                    URL.revokeObjectURL(currentUrlRef.current);
                }
                const url = URL.createObjectURL(event.data);
                currentUrlRef.current = url;
                imgRef.current.src = url;
            }
        };

        ws.onerror = (err) => {
            console.error("WebSocket error:", err);
        };

        ws.onclose = () => {
            console.log("WebSocket closed");
        };

        return () => {
            ws.close();
            wsRef.current = null;
            // Revoke the last URL on cleanup
            if (currentUrlRef.current) {
                URL.revokeObjectURL(currentUrlRef.current);
                currentUrlRef.current = null;
            }
        };
    }, [open, camera, streamurl]);


    return (
        <Modal open={open} onClose={onClose}>
            <Box sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: {
                    xs: '95vw',
                    sm: '90vw',
                    md: 800,
                    lg: 800
                },
                maxWidth: 800,
                bgcolor: 'background.paper',
                borderRadius: '5px',
                boxShadow: 24,
                overflow: 'hidden',
            }}>
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    bgcolor: '#1a1a2e',
                    p: 1,
                    borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <Typography variant="h6" fontWeight={600} color="white">
                        <PlayArrow sx={{ mr: 1.5, verticalAlign: 'middle' }} />
                        Live Feed
                    </Typography>
                    <IconButton onClick={onClose} sx={{ color: 'white' }}>
                        {streamingoffloading ? <CircularProgress /> : <Close />}
                    </IconButton>
                </Box>

                {/* Video Feed Placeholder */}
                {streamingonloading ?
                    <Box
                        sx={{
                            height: 450,
                            bgcolor: '#000',
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "1rem"
                        }}
                    >
                        <CircularProgress />
                        <Typography variant="body1" color="white">Loading...</Typography>
                    </Box>
                    :
                    <Box sx={{
                        height: 450,
                        bgcolor: '#000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative'
                    }}>
                        <img
                            ref={imgRef}
                            alt="Live Camera Feed"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain",
                                backgroundColor: "#000",
                                color: "white",
                                textAlign: "center"
                            }}
                        />

                        <Box sx={{
                            position: 'absolute',
                            bottom: 20,
                            right: 20,
                            bgcolor: 'rgba(0, 255, 136, 0.2)',
                            border: '1px solid rgba(0, 255, 136, 0.5)',
                            borderRadius: 0,
                            p: 1,
                            backdropFilter: 'blur(10px)',
                        }}>
                            <Typography variant="caption" fontWeight={600} color="#00ff88">
                                📹 LIVE
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block' }}>
                                {camera.fps} FPS
                            </Typography>
                        </Box>
                    </Box>
                }

                {/* Controls */}
                <Box sx={{
                    p: 2,
                    bgcolor: '#f5f5f5',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Typography variant="body2" color="text.secondary">
                        Status: <Chip label={camera.health_status} size="small" color={camera.health_status === "online" ? "success" : "error"} />
                    </Typography>
                    <Stack direction="row" spacing={1}>
                        <Button
                            variant="outlined"
                            size="small"
                            sx={{ borderRadius: '5px', minWidth: 80 }}
                            onClick={onClose}
                            disabled={streamingoffloading}
                        >
                            {streamingoffloading ? (
                                <CircularProgress size={18} />
                            ) : (
                                "Close"
                            )}
                        </Button>

                    </Stack>
                </Box>
            </Box>
        </Modal>
    );
};


export const AddEditCameraModal = ({ open, onClose, onSave, camera, isEdit, loading }: AddEditCameraModalProps) => {

    const [formData, setFormData] = useState<CameraFormData>({
        camera_id: camera?.camera_id ?? '',
        site_id: camera?.site.site_id ?? '',
        location_id: camera?.location.location_id ?? '',
        stream_url: camera?.stream_url ?? "",
        health_status: camera?.health_status ?? "online",
        latitude: camera?.latitude ?? null,
        longitude: camera?.longitude ?? null,
    });

    const [locationData, setLocationData] = useState<locationdata[]>([]);
    const [siteData, setSiteData] = useState<SiteLocationdata[]>([]);
    const [locationloading, setLocationLoading] = useState(false);
    const [siteloading, setSiteLoading] = useState(false);
    const [hasFetchedLocations, setHasFetchedLocations] = useState(false);


    const resetForm = () => {
        setFormData({
            camera_id: '',
            site_id: '',
            location_id: '',
            stream_url: "",
            health_status: "online",
            latitude: null,
            longitude: null,
        });
    };

    useEffect(() => {
        if (open && camera) {
            setFormData({
                camera_id: camera.camera_id ?? '',
                location_id: camera.location?.location_id ?? '',
                site_id: camera.site?.site_id ?? '',
                stream_url: camera.stream_url ?? "",
                health_status: camera.health_status ?? "online",
                latitude: camera.latitude ?? null,
                longitude: camera.longitude ?? null,
            });
        } else if (!open) {
            setHasFetchedLocations(false);
            setLocationData([]);
            setSiteData([]);
            resetForm();
        }
    }, [open, camera]);

    useEffect(() => {
        if (!formData.location_id) {
            setSiteData([]);
            setFormData(prev => ({ ...prev, site_id: '' }));
            return;
        }

        FetchSites();
    }, [formData.location_id]);



    const FetchLocations = async () => {
        await getApi<locationResponse>(endPoints.getallLocationsData(
            {
                page: 1,
                page_size: 100,
            }
        ), {
            setLoading: setLocationLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Location!",
            additionalFunctions: [
                (res) => {
                    setLocationData(res.data);
                },
            ],
        });
    };

    const FetchSites = async () => {
        await getApi<SiteResponse>(endPoints.getallSitesData(
            {
                page: 1,
                page_size: 100,
                location_id: formData.location_id ?? ''
            }
        ), {
            setLoading: setSiteLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch site!",
            additionalFunctions: [
                (res) => {
                    setSiteData(res.data);
                },
            ],
        });
    };

    useEffect(() => {
        if (open && !hasFetchedLocations) {
            FetchLocations();
            setHasFetchedLocations(true);
        }
    }, [open, hasFetchedLocations]);


    const handleChange = <K extends keyof CameraFormData>(
        field: K,
        value: CameraFormData[K]
    ) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };


    const validateForm = (data: CameraFormData): string | null => {
        if (data.site_id === null) return "Site is required";
        if (data.location_id === null) return "Location is required";
        if (data.latitude === null || isNaN(data.latitude))
            return "Latitude is required";
        if (data.longitude === null || isNaN(data.longitude))
            return "Longitude is required";
        return null;
    };

    const handleSubmit = () => {
        const error = validateForm(formData);

        if (error) {
            showToast(error, "error");
            return;
        }
        const payload: CameraFormData | Partial<CameraFormData> = {
            site_id: formData.site_id,
            stream_url: formData.stream_url,
            health_status: "online",
            latitude: formData.latitude,
            longitude: formData.longitude,
        };
        onSave(payload);
        resetForm();
        setLocationData([]);
        setSiteData([]);
        onClose();
    };

    const handleClose = () => {
        resetForm();
        onClose();
        setLocationData([]);
        setSiteData([]);
    };

    const isFormValid = !validateForm(formData);

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
                }
            }}
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                fontSize: "1.2rem"
            }}>
                {isEdit ? <Edit /> : <Add />}
                {isEdit ? "Edit Camera" : "Add New Camera"}
            </DialogTitle>

            <DialogContent sx={{ p: 1, mt: 1 }}>
                <Grid container spacing={1}>
                    {/* Basic Information */}
                    <Grid size={{ xs: 12 }}>
                        <Typography variant="subtitle1" fontWeight={600} color="#0077ff" >
                            Basic Information
                        </Typography>
                    </Grid>

                    {isEdit ?
                        <Grid size={{ xs: 12, md: 12 }}>
                            <TextField
                                fullWidth
                                label="Camera ID"
                                value={formData.camera_id}
                                size="small"
                                required
                                sx={{ mb: 1 }}
                                InputProps={{
                                    readOnly: true,
                                    sx: {
                                        height: 45,
                                        borderRadius: '5px',
                                    },
                                }}
                                helperText="Auto-generated camera ID (cannot be edited)"
                            />
                        </Grid>
                        : null}

                    <Grid size={{ xs: 12, md: 6 }}>
                        <FormControl fullWidth size="small" sx={{ mb: 1 }}>
                            <InputLabel>Select Location</InputLabel>
                            <Select
                                value={formData.location_id ?? null}
                                label="Select Location"
                                disabled={locationloading}
                                onChange={(e) =>
                                    handleChange("location_id", e.target.value)
                                }
                                sx={{ height: 45, borderRadius: "5px" }}
                            >
                                {locationloading ? (
                                    <MenuItem value="" disabled>
                                        Loading locations...
                                    </MenuItem>
                                ) : (
                                    <MenuItem value="" disabled>
                                        Select Location
                                    </MenuItem>
                                )}


                                {locationData.map(location => (
                                    <MenuItem key={location.id} value={location.id}>
                                        {location.name}
                                    </MenuItem>
                                ))}
                            </Select>


                        </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <FormControl
                            fullWidth
                            size="small"
                            sx={{ mb: 1 }}
                        // disabled={!formData.location_id || siteloading}
                        >
                            <InputLabel>Select Site</InputLabel>
                            <Select
                                value={formData.site_id ?? ""}
                                label="Select Site"
                                onChange={(e) =>
                                    handleChange("site_id", e.target.value)
                                }
                                sx={{ height: 45, borderRadius: "5px" }}
                            >
                                {!formData.location_id ? (
                                    <MenuItem value="" disabled>
                                        Select location first
                                    </MenuItem>
                                ) : siteloading ? (
                                    <MenuItem value="" disabled>
                                        Loading sites...
                                    </MenuItem>
                                ) : (
                                    <MenuItem value="" disabled>
                                        Select Site
                                    </MenuItem>
                                )}

                                {siteData.map(site => (
                                    <MenuItem
                                        key={site.site.site_id}
                                        value={site.site.site_id}
                                    >
                                        {site.site.site_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    {/* Location Coordinates */}
                    <Grid size={{ xs: 12 }}>
                        <Divider sx={{ my: 1 }} />
                        <Typography variant="subtitle1" fontWeight={600} color="#0077ff">
                            📍 Location Coordinates
                        </Typography>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label="Latitude"
                            type="number"
                            value={formData.latitude ?? ""}
                            onChange={(e) =>
                                handleChange("latitude", parseFloat(e.target.value))
                            }
                            size="small"
                            required
                            InputProps={{
                                sx: { height: 45, borderRadius: '5px' },
                            }}
                            helperText="Example: 28.6139"
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label="Longitude"
                            type="number"
                            value={formData.longitude ?? ""}
                            onChange={(e) =>
                                handleChange("longitude", parseFloat(e.target.value))
                            }
                            size="small"
                            required
                            InputProps={{
                                sx: { height: 45, borderRadius: '5px' },
                            }}
                            helperText="Example: 77.2090"
                        />
                    </Grid>

                    {/* Network Configuration */}
                    <Grid size={{ xs: 12 }}>
                        <Divider sx={{ my: 1 }} />
                        <Typography variant="subtitle1" fontWeight={600} color="#0077ff" gutterBottom>
                            <WifiIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                            Network Configuration
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Stream URL"
                            value={formData.stream_url}
                            onChange={(e) => handleChange("stream_url", e.target.value)}
                            size="small"
                            sx={{ mb: 1 }}
                            placeholder="rtsp://192.168.1.100:554/stream"
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, pt: 0 }}>
                <Button
                    onClick={handleClose}
                    startIcon={<Cancel />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    disabled={!isFormValid || loading}
                    startIcon={!loading ? <Save /> : undefined}
                    sx={{ borderRadius: "5px", minWidth: 160, boxShadow: "none" }}
                >
                    {loading ? (
                        <CircularProgress size={20} sx={{ color: "white" }} />
                    ) : isEdit ? (
                        "Update Camera"
                    ) : (
                        "Add Camera"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const AddEditUserModal = ({ open, onClose, onSave, user, isEdit, loading }: AddEditUserModalProps) => {

    const [formData, setFormData] = useState<UserFormData>({
        username: user?.username ?? "",
        password: "",
        role_id: user?.role_id ?? '',
    });



    const [userRoleData, setUserRoleData] = useState<UserRole[]>([]);
    const [roleloading, setRoleLoading] = useState(false);

    const isFormValid =
        Boolean(formData.username.trim()) &&
        Boolean(formData.role_id) &&
        (isEdit || Boolean(formData.password.trim()));


    const resetForm = () => {
        setFormData({
            username: user?.username ?? "",
            password: "",
            role_id: user?.role_id ?? '',
        });
    };

    useEffect(() => {
        if (open) {
            setFormData({
                username: user?.username ?? "",
                password: "",
                role_id: user?.role_id ?? '',
            });
        }
    }, [open, user]);




    const handleChange = <K extends keyof UserFormData>(
        field: K,
        value: UserFormData[K]
    ) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };


    const handleSubmit = () => {
        if (!formData.username || !formData.role_id) {
            return;
        }

        const payload: CreateUserPayload | Partial<CreateUserPayload> = {
            username: formData.username,
            role_id: formData.role_id,
        };

        // ✅ Only include password if user typed it
        if (!isEdit || formData.password.trim()) {
            payload.password = formData.password;
        }

        onSave(payload);
        resetForm();
        onClose();
    };


    const handleClose = () => {
        resetForm();
        onClose();
    };

    const FetchRoles = async () => {
        await getApi<UsersRoleListResponse>(endPoints.getallUserRoleData(
            {
                page: 1,
                page_size: 100,
            }
        ), {
            setLoading: setRoleLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch roles!",
            additionalFunctions: [
                (res) => {
                    const filteredRole = res.data.filter(
                        roles => roles.name != 'superadmin'
                    );
                    setUserRoleData(filteredRole);
                },
            ],
        });
    };

    useEffect(() => {
        FetchRoles();
    }, []);


    const userRoleRecords: UserRole[] = userRoleData;

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
                }
            }}
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                fontSize: "1.2rem"
            }}>
                {isEdit ? <Edit /> : <Add />}
                {isEdit ? "Edit User" : "Add New User"}
            </DialogTitle>

            <DialogContent sx={{ p: 1, pt: "8px !important", mt: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="username"
                            value={formData.username}
                            onChange={(e) => handleChange("username", e.target.value)}
                            size="small"
                            required
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="password"
                            value={formData.password}
                            size="small"
                            required={!isEdit}
                            helperText={isEdit ? "Leave blank to keep current password" : ""}
                            onChange={(e) => handleChange("password", e.target.value)}
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <FormControl fullWidth size="small" sx={{ mb: 1 }}>
                            <InputLabel>Select Role</InputLabel>
                            <Select
                                value={formData.role_id ?? null}
                                label="Select Role"
                                disabled={roleloading}
                                onChange={(e) =>
                                    handleChange("role_id", e.target.value)
                                }
                                sx={{ height: 45, borderRadius: "5px" }}
                            >
                                {roleloading ? (
                                    <MenuItem value="" disabled>
                                        Loading roles...
                                    </MenuItem>
                                ) : (
                                    <MenuItem value="" disabled>
                                        Select Role
                                    </MenuItem>
                                )}
                                {userRoleRecords.map(roleItem => (
                                    <MenuItem key={roleItem.id} value={roleItem.id}>
                                        {roleItem.name}
                                    </MenuItem>
                                ))}
                            </Select>


                        </FormControl>
                    </Grid>

                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, pt: 0 }}>
                <Button
                    onClick={handleClose}
                    startIcon={<Cancel />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    startIcon={<Save />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                    disabled={!isFormValid}
                >
                    {loading
                        ? isEdit
                            ? "Updating..."
                            : "Saving..."
                        : isEdit
                            ? "Update User"
                            : "Add User"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const UserDetailsModal = ({ open, onClose, user, }: UserDetailsModalProps) => {
    if (!user) return null;

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: { xs: 1, sm: 1 },
            }}
        >
            <Box
                sx={{
                    width: {
                        xs: "95vw",
                        sm: "90vw",
                        md: 520,
                        lg: 580,
                    },
                    maxHeight: "85vh",
                    bgcolor: "background.paper",
                    borderRadius: "5px",
                    boxShadow: 24,
                    p: { xs: 1.5, sm: 1 },
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                }}
            >
                {/* 🔹 Header */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        position: "sticky",
                        top: 0,
                        bgcolor: "background.paper",
                        zIndex: 1,
                        pb: 1,
                    }}
                >
                    <Typography variant="h6" fontWeight={600} sx={{ fontSize: { xs: '1rem', sm: '1.2rem' } }}>
                        <PersonIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                        User Details
                    </Typography>

                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>

                {/* 🔹 Scrollable Content */}
                <Box sx={{ overflowY: "auto", flex: 1, pr: 0.5 }}>
                    <Stack spacing={1}>
                        {/* 🧑 User Information */}
                        <Box>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                                gutterBottom
                            >
                                User Information
                            </Typography>

                            <Paper variant="outlined" sx={{ p: 2, borderRadius: "5px" }}>
                                <Stack spacing={1.2}>
                                    {[
                                        { label: "Username", value: user.username },
                                        {
                                            label: "Created At",
                                            value: formatDateTime(user.created_at),
                                        },
                                    ].map((item, index) => (
                                        <Box
                                            key={index}
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                gap: 1,
                                            }}
                                        >
                                            <Typography variant="body2">
                                                {item.label}
                                            </Typography>
                                            <Typography variant="body2" fontWeight={500}>
                                                {item.value}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                        </Box>

                        {/* 🔐 Role Information */}
                        <Box>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                                gutterBottom
                            >
                                Role Information
                            </Typography>

                            <Paper variant="outlined" sx={{ p: 2, borderRadius: "5px" }}>
                                <Stack spacing={1.2}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <Typography variant="body2">Role Name</Typography>
                                        <Chip
                                            icon={<SecurityIcon />}
                                            label={user.role.name}
                                            size="small"
                                            color="primary"
                                        />
                                    </Box>
                                </Stack>
                            </Paper>
                        </Box>

                        {/* 🛡 Permissions */}
                        <Box>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                                gutterBottom
                            >
                                Permissions
                            </Typography>

                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 2,
                                    borderRadius: "5px",
                                    maxHeight: 220,
                                    overflowY: "auto",
                                }}
                            >
                                <Box component="ul" sx={{ m: 0, pl: 0, listStyle: "none" }}>
                                    {user.role.permissions.map((permission) => (
                                        <Box
                                            component="li"
                                            key={permission}
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1,
                                                py: 0.5,
                                                fontSize: "1rem",
                                                fontWeight: '600'
                                            }}
                                        >
                                            <SecurityIcon fontSize="small" color="primary" />
                                            {permission}
                                        </Box>
                                    ))}
                                </Box>
                            </Paper>


                        </Box>
                    </Stack>
                </Box>

                {/* 🔹 Footer */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        mt: 2,
                        pt: 2,
                        borderTop: "1px solid",
                        borderColor: "divider",
                    }}
                >
                    <Button
                        onClick={onClose}
                        variant="contained"
                        size={isMobile ? "small" : "medium"}
                        sx={{ borderRadius: "5px", boxShadow: "none" }}
                    >
                        Close
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

export const AddEditUserRoleModal = ({ open, onClose, onSave, userrole, isEdit, loading }: AddEditUserRoleModalProps) => {
    const [formData, setFormData] = useState<CreateUserRolePayload>({
        name: userrole?.name ?? "",
        permissions: userrole?.permissions ?? [],
    });



    const isFormValid =
        Boolean(formData.name.trim()) &&
        formData.permissions.length > 0;



    const resetForm = () => {
        setFormData({
            name: userrole?.name ?? "",
            permissions: userrole?.permissions ?? [],
        });
    };

    useEffect(() => {
        if (open) {
            setFormData({
                name: userrole?.name ?? "",
                permissions: userrole?.permissions ?? [],
            });
        }
    }, [open, userrole]);

    const handleChange = <K extends keyof CreateUserRolePayload>(
        field: K,
        value: CreateUserRolePayload[K]
    ) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };


    const handleSubmit = () => {
        if (!formData.name || formData.permissions.length === 0) {
            return;
        }

        const payload: CreateUserRolePayload = {
            name: formData.name,
            permissions: formData.permissions,
        };

        onSave(payload);
        resetForm();
        onClose();
    };


    const handleClose = () => {
        resetForm();
        onClose();
    };

    const permissions = [
        "dashboard:read",
        "livemontoring:read",
        "vehicleclassification:read",
        "queryrecords:read",
        "report:read",
        "report:write",
        "report:delete",
        "report:export",
        "users:read",
        "users:write",
        "users:delete",
        "roles:read",
        "roles:write",
        "roles:delete",
        "cameras:read",
        "cameras:write",
        "cameras:delete",
        "location:read",
        "location:write",
        "location:delete",
        "site:read",
        "site:write",
        "site:delete",
        "hotlists:read",
        "hotlists:write",
        "hotlists:delete",
        "map:read",
        "map:write",
        "server:read",
        "test",
        "approve_tasks",
        "export_data",
        "abcdrfgh"
    ]


    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
                }
            }}
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                fontSize: "1.2rem"
            }}>
                {isEdit ? <Edit /> : <Add />}
                {isEdit ? "Edit Role" : "Add New Role"}
            </DialogTitle>

            <DialogContent sx={{ p: 1, pt: "6px !important", mt: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Role Name"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            size="small"
                            required
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <FormControl fullWidth size="small" sx={{ mb: 1 }} >
                            <InputLabel>Select Permissions</InputLabel>
                            <Select
                                multiple
                                value={formData.permissions}
                                label="Select Permissions"
                                onChange={(e) =>
                                    handleChange("permissions", e.target.value as string[])
                                }
                                sx={{ height: "auto", borderRadius: "5px" }}
                                renderValue={(selected) => (
                                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                        {(selected as string[]).map((permission) => (
                                            <Chip
                                                key={permission}
                                                label={permission}
                                                size="small"
                                            />
                                        ))}
                                    </Box>
                                )}
                            >

                                <MenuItem value="" disabled>
                                    Select Permissions
                                </MenuItem>
                                {permissions.map(permission => (
                                    <MenuItem key={permission} value={permission}>
                                        {permission}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, pt: 0 }}>
                <Button
                    onClick={handleClose}
                    startIcon={<Cancel />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    startIcon={<Save />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                    disabled={!isFormValid}
                >

                    {loading
                        ? isEdit
                            ? "Updating..."
                            : "Saving..."
                        : isEdit
                            ? "Update Role"
                            : "Add Role"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const AddEditHotlistVehicleModal = ({ open, onClose, onSave, vehicle, isEdit, loading }: AddEditHotlistVehicleModalProps) => {

    const [formData, setFormData] = useState<HotlistFormData>({
        registration_number: vehicle?.registration_number ?? "",
        vehicle_make: vehicle?.vehicle_make ?? "",
        vehicle_model: vehicle?.vehicle_model ?? "",
        vehicle_color: vehicle?.vehicle_color ?? "",
        vehicle_type: vehicle?.vehicle_type ?? "all",
        reason: vehicle?.reason ?? "",
        alert_enabled: vehicle?.alert_enabled ?? null,
        vehicle_image: vehicle?.vehicle_image ?? '',
        notes: vehicle?.notes ?? "",
    });




    const resetForm = () => {
        setFormData({
            registration_number: "",
            vehicle_make: "",
            vehicle_model: "",
            vehicle_color: "",
            vehicle_type: "",
            reason: "",
            alert_enabled: null,
            vehicle_image: '',
            notes: "",
        });
    };

    useEffect(() => {
        if (open) {
            setFormData({
                registration_number: vehicle?.registration_number ?? "",
                vehicle_make: vehicle?.vehicle_make ?? "",
                vehicle_model: vehicle?.vehicle_model ?? "",
                vehicle_color: vehicle?.vehicle_color ?? "",
                vehicle_type: vehicle?.vehicle_type ?? "all",
                reason: vehicle?.reason ?? "",
                alert_enabled: vehicle?.alert_enabled ?? null,
                vehicle_image: vehicle?.vehicle_image ?? '',
                notes: vehicle?.notes ?? "",
            });
        }
    }, [open, vehicle]);




    const handleChange = <K extends keyof HotlistFormData>(
        field: K,
        value: HotlistFormData[K]
    ) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };
    const validateForm = (data: HotlistFormData): string | null => {
        if (!data.registration_number?.trim())
            return "Vehicle registration number is required";

        if (!data.vehicle_make)
            return "Vehicle make is required";

        if (!data.vehicle_model)
            return "Vehicle model is required";

        if (!data.vehicle_color)
            return "Vehicle color is required";

        if (!data.vehicle_type)
            return "Vehicle type is required";

        if (!data.reason?.trim())
            return "Reason is required";
        if (typeof data.alert_enabled !== "boolean")
            return "Alert status is required";

        return null;
    };

    const handleSubmit = () => {
        const error = validateForm(formData);

        if (error) {
            showToast(error, "error");
            return;
        }

        const payload: HotlistFormData | Partial<HotlistFormData> = {
            registration_number: formData.registration_number,
            vehicle_make: formData.vehicle_make,
            vehicle_model: formData.vehicle_model,
            vehicle_color: formData.vehicle_color,
            vehicle_type: formData.vehicle_type,
            reason: formData.reason,
            notes: formData.notes,
            alert_enabled: formData.alert_enabled,
            vehicle_image: formData.vehicle_image,
        };

        onSave(payload);
        resetForm();
        onClose();
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };


    const isFormValid = !validateForm(formData);


    const imagePreview =
        formData.vehicle_image instanceof File
            ? URL.createObjectURL(formData.vehicle_image)
            : typeof formData.vehicle_image === "string" && formData.vehicle_image
                ? formData.vehicle_image
                : null;


    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
                }
            }}
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                fontSize: "1.2rem"
            }}>
                {isEdit ? <Edit /> : <Add />}
                {isEdit ? "Edit Hotlist Vehicle" : "Add New Hotlist Vehcile"}
            </DialogTitle>

            <DialogContent sx={{ p: 1, pt: "6px !important", mt: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="License plate"
                            value={formData.registration_number}
                            onChange={(e) =>
                                handleChange("registration_number", e.target.value.toUpperCase())
                            }
                            size="small"
                            required
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                    textTransform: "uppercase",
                                }
                            }}

                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Vehicle Make"
                            value={formData.vehicle_make}
                            onChange={(e) => handleChange("vehicle_make", e.target.value)}
                            size="small"
                            required
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Vehicle Model"
                            value={formData.vehicle_model}
                            onChange={(e) => handleChange("vehicle_model", e.target.value)}
                            size="small"
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Vehicle Color"
                            value={formData.vehicle_color}
                            onChange={(e) => handleChange("vehicle_color", e.target.value)}
                            size="small"
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Select Vehicle Type</InputLabel>
                            <Select
                                value={formData.vehicle_type}
                                label="Select Vehicle Type"
                                onChange={(e) => handleChange('vehicle_type', e.target.value)}
                                startAdornment={<DirectionsCar sx={{ mr: 1, fontSize: 16 }} />}
                                sx={{ height: 45, borderRadius: "5px" }}
                            >
                                {VEHICLE_TYPES.map(type => (
                                    <MenuItem key={type.value} value={type.value}>
                                        {type.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                        <FormControl>
                            <Typography variant="subtitle2" sx={{ mb: 1 }}>
                                Alert Status
                            </Typography>

                            <RadioGroup
                                row
                                value={formData.alert_enabled}
                                onChange={(e) =>
                                    handleChange("alert_enabled", e.target.value === "true")
                                }
                            >
                                <FormControlLabel
                                    value="true"
                                    control={<Radio size="small" />}
                                    label="Enabled"
                                />
                                <FormControlLabel
                                    value="false"
                                    control={<Radio size="small" />}
                                    label="Disabled"
                                />
                            </RadioGroup>
                        </FormControl>
                    </Grid>


                    <Grid size={{ xs: 12 }}>
                        <TextField
                            fullWidth
                            label="Reason"
                            value={formData.reason}
                            onChange={(e) => handleChange("reason", e.target.value)}
                            size="small"
                            multiline
                            rows={3}
                            InputProps={{
                                sx: {
                                    // height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <TextField
                            fullWidth
                            label="Notes"
                            value={formData.notes}
                            onChange={(e) => handleChange("notes", e.target.value)}
                            size="small"
                            multiline
                            rows={3}
                            InputProps={{
                                sx: {
                                    // height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            <Button
                                component="label"
                                variant="outlined"
                                fullWidth
                                sx={{ height: 45, borderRadius: "5px" }}
                            >
                                Upload Vehicle Image
                                <input
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    onChange={(e) =>
                                        handleChange("vehicle_image", e.target.files?.[0] ?? null)
                                    }
                                />
                            </Button>

                            {imagePreview && (
                                <Box
                                    sx={{
                                        position: "relative",
                                        width: 140,
                                        height: 100,
                                        borderRadius: 1,
                                        border: "1px solid #e0e0e0",
                                        overflow: "hidden",
                                    }}
                                >
                                    <img
                                        src={imagePreview}
                                        alt="Vehicle preview"
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                        }}
                                    />

                                    <IconButton
                                        size="small"
                                        onClick={() => handleChange("vehicle_image", null)}
                                        sx={{
                                            position: "absolute",
                                            top: 4,
                                            right: 4,
                                            bgcolor: "rgba(0,0,0,0.6)",
                                            color: "white",
                                            "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                                        }}
                                    >
                                        <Close fontSize="small" />
                                    </IconButton>
                                </Box>
                            )}
                        </Box>
                    </Grid>

                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, pt: 0 }}>
                <Button
                    onClick={handleClose}
                    startIcon={<Cancel />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    startIcon={<Save />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                    disabled={!isFormValid}
                >
                    {loading
                        ? isEdit
                            ? "Updating..."
                            : "Saving..."
                        : isEdit
                            ? "Update Vehicle"
                            : "Add Vehicle"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const HotlistDetailsModal = ({
    open,
    onClose,
    vehicle,
}: HotlistVehicleDetailsModalProps) => {
    if (!vehicle) return null;

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const formatDate = (date?: string | null) =>
        date ? new Date(date).toLocaleString() : "-";

    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{ display: "flex", alignItems: "center", justifyContent: "center", p: 1 }}
        >
            <Box
                sx={{
                    width: { xs: "95vw", sm: 480, md: 520 },
                    maxHeight: "85vh",
                    bgcolor: "background.paper",
                    borderRadius: "5px",
                    boxShadow: 24,
                    p: 1,
                    overflowY: "auto",
                }}
            >
                {/* Header */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 1,
                    }}
                >
                    <Typography variant="h6" fontWeight={600}>
                        🚨 Hotlist Vehicle Details
                    </Typography>
                    <IconButton onClick={onClose}>
                        <Close />
                    </IconButton>
                </Box>

                <Stack spacing={1}>
                    {/* Vehicle Image */}
                    {vehicle.vehicle_image && (
                        <Box
                            component="img"
                            src={vehicle.vehicle_image}
                            alt={vehicle.registration_number}
                            sx={{
                                width: "100%",
                                maxHeight: 200,
                                objectFit: "contain",
                                borderRadius: "5px",
                                border: "1px solid",
                                borderColor: "divider",
                            }}
                        />
                    )}

                    {/* Vehicle Information */}
                    <Section title="Vehicle Information">
                        <Detail label="License Plate" value={vehicle.registration_number} />
                        <Detail label="Type" value={vehicle.vehicle_type} />
                        <Detail label="Make" value={vehicle.vehicle_make} />
                        <Detail label="Model" value={vehicle.vehicle_model} />
                        <Detail label="Color" value={vehicle.vehicle_color} />
                    </Section>

                    {/* Hotlist Details */}
                    <Section title="Hotlist Details">
                        <Detail
                            label="Status"
                            value={
                                <Chip
                                    label={vehicle.status}
                                    size="small"
                                    color={
                                        vehicle.status === "active"
                                            ? "success"
                                            : vehicle.status === "inactive"
                                                ? "warning"
                                                : "default"
                                    }
                                />
                            }
                        />
                        <Detail
                            label="Alert Enabled"
                            value={
                                <Chip
                                    label={vehicle.alert_enabled ? "Yes" : "No"}
                                    size="small"
                                    color={vehicle.alert_enabled ? "default" : "error"}
                                />
                            }
                        />
                        <Detail label="Reason" value={vehicle.reason || "-"} />
                        <Detail label="Notes" value={vehicle.notes || "-"} />
                    </Section>

                    {/* Detection Info */}
                    <Section title="Detection Information">
                        <Detail label="Detection Count" value={vehicle.detections_count} />
                        <Detail label="Last Seen" value={formatDate(vehicle.last_seen)} />
                        <Detail
                            label="Last Seen Location"
                            value={vehicle.last_seen_location || "-"}
                        />
                        <Detail label="Added Date" value={vehicle.added_date} />
                    </Section>
                </Stack>

                {/* Footer */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        mt: 3,
                        pt: 2,
                        borderTop: "1px solid",
                        borderColor: "divider",
                    }}
                >
                    <Button
                        onClick={onClose}
                        size={isMobile ? "small" : "medium"}
                        variant="outlined"
                        sx={{ borderRadius: "5px", boxShadow: "none" }}
                    >
                        Close
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

export const AddEditProjectModal = ({ open, onClose, onSave, project, isEdit, loading }: AddEditProjectModalProps) => {

    const [formData, setFormData] = useState<CreateProjectPayload>({
        name: project?.name ?? "",
    });

    const isFormValid = Boolean(formData.name.trim());



    useEffect(() => {
        if (open) {
            setFormData({
                name: project?.name ?? "",
            });
        }
    }, [open, project]);

    const resetForm = () => {
        setFormData({
            name: project?.name ?? "",
        });
    };


    const handleChange = <K extends keyof CreateProjectPayload>(
        field: K,
        value: CreateProjectPayload[K]
    ) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };


    const handleSubmit = () => {
        if (!formData.name) {
            return;
        }

        const payload: CreateProjectPayload | Partial<CreateProjectPayload> = {
            name: formData.name,
        };

        onSave(payload);
        resetForm();
        onClose();
    };


    const handleClose = () => {
        resetForm();
        onClose();
    };


    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
                }
            }}
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                fontSize: "1.2rem"
            }}>
                {isEdit ? <Edit /> : <Add />}
                {isEdit ? "Edit Project" : "Add New Project"}
            </DialogTitle>

            <DialogContent sx={{ p: 1, pt: "6px !important", mt: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Project Name"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            size="small"
                            required
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>
                </Grid>

            </DialogContent>

            <DialogActions sx={{ p: 2, pt: 0 }}>
                <Button
                    onClick={handleClose}
                    startIcon={<Cancel />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    startIcon={<Save />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                    disabled={!isFormValid}
                >
                    {loading
                        ? isEdit
                            ? "Updating..."
                            : "Saving..."
                        : isEdit
                            ? "Update Project"
                            : "Add Project"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const AddEditLocationModal = ({ open, onClose, onSave, location, isEdit, loading }: AddEditLocationModalProps) => {

    const [formData, setFormData] = useState<CreateLocationPayload>({
        name: location?.name ?? "",
        project_id: location?.project_id ?? '',
    });

    const [projectloading, setProjectLoading] = useState(false);
    const [projectData, setProjectData] = useState<projectdata[]>([]);

    const isFormValid =
        Boolean(formData.name.trim()) &&
        Boolean(formData.project_id);


    useEffect(() => {
        if (open) {
            setFormData({
                name: location?.name ?? "",
                project_id: location?.project_id ?? '',
            });
        }
    }, [open, location]);


    const resetForm = () => {
        setFormData({
            name: location?.name ?? "",
            project_id: location?.project_id ?? '',
        });
    };


    const handleChange = <K extends keyof CreateLocationPayload>(
        field: K,
        value: CreateLocationPayload[K]
    ) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };


    const handleSubmit = () => {
        if (!formData.name && !formData.project_id) {
            return;
        }

        const payload: CreateLocationPayload | Partial<CreateLocationPayload> = {
            name: formData.name,
            project_id: formData.project_id,
        };

        onSave(payload);
        resetForm();
        onClose();
    };


    const handleClose = () => {
        resetForm();
        onClose();
    };


    const FetchProjects = async () => {
        await getApi<projectResponse>(endPoints.getallProjectData(
            {
                page: 1,
                page_size: 100,
            }
        ), {
            setLoading: setProjectLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Projects!",
            additionalFunctions: [
                (res) => {
                    setProjectData(res.data);
                },
            ],
        });
    };

    useEffect(() => {
        FetchProjects();
    }, []);

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
                }
            }}
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                fontSize: "1.2rem"
            }}>
                {isEdit ? <Edit /> : <Add />}
                {isEdit ? "Edit Location" : "Add New Location"}
            </DialogTitle>

            <DialogContent sx={{ p: 1, pt: "6px !important", mt: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Location Name"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            size="small"
                            required
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <FormControl fullWidth size="small" sx={{ mb: 1 }}>
                            <InputLabel>Select Project</InputLabel>
                            <Select
                                value={formData.project_id ?? null}
                                label="Select Project"
                                disabled={projectloading}
                                onChange={(e) =>
                                    handleChange("project_id", e.target.value)
                                }
                                sx={{ height: 45, borderRadius: "5px" }}
                            >
                                {projectloading ? (
                                    <MenuItem value="" disabled>
                                        Loading projects...
                                    </MenuItem>
                                ) : (
                                    <MenuItem value="" disabled>
                                        Select Project
                                    </MenuItem>
                                )}


                                {projectData.map(projectItem => (
                                    <MenuItem key={projectItem.id} value={projectItem.id}>
                                        {projectItem.name}
                                    </MenuItem>
                                ))}
                            </Select>


                        </FormControl>
                    </Grid>
                </Grid>

            </DialogContent>

            <DialogActions sx={{ p: 2, pt: 0 }}>
                <Button
                    onClick={handleClose}
                    startIcon={<Cancel />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    startIcon={<Save />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                    disabled={!isFormValid}
                >
                    {loading
                        ? isEdit
                            ? "Updating..."
                            : "Saving..."
                        : isEdit
                            ? "Update Location"
                            : "Add Location"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const AddEditSiteModal = ({ open, onClose, onSave, site, isEdit, loading }: AddEditSiteModalProps) => {

    const [formData, setFormData] = useState<CreateSitePayload>({
        name: site?.site.site_name ?? "",
        location_id: site?.location.location_id ?? '',
    });

    const [locationloading, setLocationLoading] = useState(false);
    const [locationData, setLocationData] = useState<locationdata[]>([]);

    const isFormValid =
        Boolean(formData.name.trim()) &&
        Boolean(formData.location_id)


    useEffect(() => {
        if (open) {
            setFormData({
                name: site?.site.site_name ?? "",
                location_id: site?.location.location_id ?? '',
            });
        }
    }, [open, site]);


    const resetForm = () => {
        setFormData({
            name: site?.site.site_name ?? "",
            location_id: site?.location.location_id ?? '',
        });
    };


    const handleChange = <K extends keyof CreateSitePayload>(
        field: K,
        value: CreateSitePayload[K]
    ) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };


    const handleSubmit = () => {
        if (!formData.name && !formData.location_id) {
            return;
        }

        const payload: CreateSitePayload | Partial<CreateSitePayload> = {
            name: formData.name,
            location_id: formData.location_id,
        };

        onSave(payload);
        resetForm();
        onClose();
    };


    const handleClose = () => {
        resetForm();
        onClose();
    };

    const FetchLocations = async () => {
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
    };

    useEffect(() => {
        FetchLocations();
    }, []);


    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
                }
            }}
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                fontSize: "1.2rem"
            }}>
                {isEdit ? <Edit /> : <Add />}
                {isEdit ? "Edit Site" : "Add New Site"}
            </DialogTitle>

            <DialogContent sx={{ p: 1, pt: "6px !important", mt: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Site Name"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            size="small"
                            required
                            InputProps={{
                                sx: {
                                    height: 45,
                                    borderRadius: '5px',
                                },
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <FormControl fullWidth size="small" sx={{ mb: 1 }}>
                            <InputLabel>Select Location</InputLabel>
                            <Select
                                value={formData.location_id ?? null}
                                label="Select Location"
                                disabled={locationloading}
                                onChange={(e) =>
                                    handleChange("location_id", e.target.value)
                                }
                                sx={{ height: 45, borderRadius: "5px" }}
                            >
                                {locationloading ? (
                                    <MenuItem value="" disabled>
                                        Loading locations...
                                    </MenuItem>
                                ) : (
                                    <MenuItem value="" disabled>
                                        Select Location
                                    </MenuItem>
                                )}

                                {locationData.map(location => (
                                    <MenuItem key={location.id} value={location.id}>
                                        {location.name}
                                    </MenuItem>
                                ))}
                            </Select>


                        </FormControl>
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, pt: 0 }}>
                <Button
                    onClick={handleClose}
                    startIcon={<Cancel />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    startIcon={<Save />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                    disabled={!isFormValid}
                >
                    {loading
                        ? isEdit
                            ? "Updating..."
                            : "Saving..."
                        : isEdit
                            ? "Update Site"
                            : "Add Site"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const RegistrationNumberUpdate = ({ open, onClose, onSave, vehicle, editloading }: RegistrationNumberUpdateModalProps) => {

    const [formData, setFormData] = useState<VehicleRegistrationNumber>({
        registration_number: vehicle?.registration_number ?? '',
    });

    useEffect(() => {
        if (open && vehicle) {
            setFormData({
                registration_number: vehicle.registration_number ?? "",
            });
        }
    }, [open, vehicle]);

    const handleChange = (
        value: string
    ) => {
        setFormData({ registration_number: value });
    };


    const resetForm = () => {
        setFormData({
            registration_number: vehicle?.registration_number ?? "",
        });
    };




    const handleSubmit = () => {

        if (!formData.registration_number.trim()) {
            showToast("Registration number is required", "error");
            return;
        }

        onSave({
            new_plate_text: formData.registration_number,
        });
        resetForm();
        onClose();
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };




    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            disableRestoreFocus
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                py: 1,
                fontSize: "1.2rem"
            }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Edit />
                    <Typography variant="h6" color="white">Edit Number Plate</Typography>
                </Box>
            </DialogTitle>
            <DialogContent sx={{ pt: 2 }}>
                <Box sx={{ mb: 2, mt: 1 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        Current Detected Plate
                    </Typography>
                    <Typography variant="h6" color="primary" fontWeight={600}>
                        {vehicle?.registration_number || "--"}
                    </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        Enter Correct Plate Number
                    </Typography>
                    <TextField
                        autoFocus
                        fullWidth
                        variant="outlined"
                        value={formData.registration_number}
                        onChange={(e) =>
                            handleChange(
                                e.target.value
                                    ?.toUpperCase()
                                    ?.replace(/\s+/g, "") // optional: remove spaces
                            )
                        }
                        placeholder="Enter correct plate number"
                        inputProps={{
                            style: {
                                fontSize: '1.1rem',
                                fontWeight: 800,
                                textAlign: 'center',
                                letterSpacing: '10px',
                                textTransform: "uppercase",
                            }
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: "5px"
                            }
                        }}
                    />
                </Box>

                <Paper elevation={0} sx={{ p: 2, bgcolor: 'rgba(0, 119, 255, 0.05)', borderRadius: '5px' }}>
                    <Typography variant="caption" color="text.secondary" fontWeight={700}>
                        💡 Tip: Ensure the plate number follows the correct format and is clearly visible in the image.
                    </Typography>
                </Paper>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
                <Button onClick={handleClose} variant="outlined" sx={{ borderRadius: '5px', boxShadow: "none" }}>
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    startIcon={<Check />}
                    sx={{
                        borderRadius: '5px',
                        boxShadow: "none",
                    }}
                >
                    {editloading ? "Saving" : "Save & Verify"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const LiveMontoringFiltersModal: React.FC<LiveMonitoringFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<LiveMonitorFilterState>(initialFilters);
    const [locationData, setLocationData] = useState<locationdata[]>([]);
    const [siteData, setSiteData] = useState<SiteLocationdata[]>([]);
    const [cameraData, setCameraData] = useState<Camera[]>([]);
    const [loading, setLoading] = useState(false);
    const hasFetchedRef = useRef(false);

    const handleFilterChange = (
        key: keyof LiveMonitorFilterState,
        value: string
    ) => {
        setFilters(prev => {
            const updated = { ...prev, [key]: value };

            if (key === "locationFilter") {
                updated.siteFilter = "all";
                updated.cameraFilter = "all";
            }

            if (key === "siteFilter") {
                updated.cameraFilter = "all";
            }

            return updated;
        });
    };

    const handleReset = () => {
        const resetFilters = {
            siteFilter: "all",
            locationFilter: "all",
            cameraFilter: "all",
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.siteFilter !== "all") count++;
        if (filters.locationFilter !== "all") count++;
        if (filters.cameraFilter !== "all") count++;
        return count;
    };

    const FetchLocations = useCallback(async () => {
        await getApi<locationResponse>(endPoints.getallLocationsData({
            page: 1,
            page_size: 100,
        }), {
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

    const FetchSites = useCallback(async (locationId?: string) => {
        await getApi<SiteResponse>(endPoints.getallSitesData({
            page: 1,
            page_size: 100,
            ...(locationId && { location_id: locationId }),
        }), {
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

    const FetchCameras = useCallback(async (siteId?: string, locationId?: string) => {
        await getApi<CameraListApiResponse>(endPoints.getallCameraData({
            page: 1,
            page_size: 100,
            ...(siteId && { site_id: siteId }),
            ...(locationId && { location_id: locationId }),
        }), {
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
        if (filters.locationFilter === "all") {
            FetchSites();
        } else {
            FetchSites(filters.locationFilter);
        }
    }, [filters.locationFilter, FetchSites]);

    useEffect(() => {
        if (filters.siteFilter === "all" && filters.locationFilter === "all") {
            FetchCameras();
        } else {
            FetchCameras(filters.siteFilter, filters.locationFilter);
        }
    }, [filters.siteFilter, filters.locationFilter, FetchCameras]);

    useEffect(() => {
        if (!open || hasFetchedRef.current) return;

        FetchLocations();
        FetchSites();
        FetchCameras();

        hasFetchedRef.current = true;
    }, [open, FetchLocations, FetchSites, FetchCameras]);

    const getLocationName = (id: string) => {
        if (id === "all") return "All Locations";
        return locationData.find(loc => loc.id === id)?.name || id;
    };

    const getSiteName = (id: string) => {
        if (id === "all") return "All Sites";
        return siteData.find(site => site.site.site_id === id)?.site?.site_name || id;
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Live Monitoring Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine surveillance data by location, site, and camera
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/* Location Filter */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <LocationOn sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Surveillance Location
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.locationFilter}
                                    onChange={(e) => handleFilterChange('locationFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Public sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Surveillance Locations
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading locations...
                                        </MenuItem>
                                    ) : locationData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No locations available
                                        </MenuItem>
                                    ) : (
                                        locationData.map((loc, index) => (
                                            <MenuItem key={index} value={loc.id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Place sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {loc.name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Site Filter */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Apartment sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Site / Installation Point
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.siteFilter}
                                    onChange={(e) => handleFilterChange('siteFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Domain sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Installation Sites
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading sites...
                                        </MenuItem>
                                    ) : siteData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No sites available for selected location
                                        </MenuItem>
                                    ) : (
                                        siteData.map(site => (
                                            <MenuItem key={site?.site?.site_id} value={site?.site?.site_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Business sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {site?.site?.site_name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Camera Filter */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Videocam sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    ANPR Camera Unit
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.cameraFilter}
                                    onChange={(e) => handleFilterChange('cameraFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Videocam sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All ANPR Cameras
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading cameras...
                                        </MenuItem>
                                    ) : cameraData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No cameras available for selected filters
                                        </MenuItem>
                                    ) : (
                                        cameraData.map(camera => (
                                            <MenuItem key={camera.camera_id} value={camera.camera_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Videocam sx={{ fontSize: 18, mr: 1, color: camera.status === 'active' ? '#4caf50' : '#f44336' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {camera.camera_id}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {'ANPR Camera'} • Status:
                                                            <Box component="span" sx={{
                                                                ml: 0.5,
                                                                color: camera.status === 'active' ? '#4caf50' : '#f44336',
                                                                fontWeight: 500,
                                                            }}>
                                                                {camera.status || 'Unknown'}
                                                            </Box>
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.locationFilter !== "all" && (
                                    <Chip
                                        icon={<Place sx={{ fontSize: 16 }} />}
                                        label={`Location: ${getLocationName(filters.locationFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('locationFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',
                                            color: '#0d47a1',
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.siteFilter !== "all" && (
                                    <Chip
                                        icon={<Business sx={{ fontSize: 16 }} />}
                                        label={`Site: ${getSiteName(filters.siteFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('siteFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',
                                            color: '#0d47a1',
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.cameraFilter !== "all" && (
                                    <Chip
                                        icon={<Videocam sx={{ fontSize: 16 }} />}
                                        label={`Camera: ${filters.cameraFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('cameraFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',
                                            color: '#0d47a1',
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};

export const VehicleclassifiedFiltersModal: React.FC<VehicleClassifiedFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<VehicleClassifiedFilterState>(initialFilters);
    const [locationData, setLocationData] = useState<locationdata[]>([]);
    const [siteData, setSiteData] = useState<SiteLocationdata[]>([]);
    const [cameraData, setCameraData] = useState<Camera[]>([]);
    const [loading, setLoading] = useState(false);
    const hasFetchedRef = useRef(false);

    const handleFilterChange = (
        key: keyof VehicleClassifiedFilterState,
        value: string
    ) => {
        setFilters(prev => {
            const updated = { ...prev, [key]: value };

            if (key === "locationFilter") {
                updated.siteFilter = "all";
                updated.cameraFilter = "all";
            }

            if (key === "siteFilter") {
                updated.cameraFilter = "all";
            }

            return updated;
        });
    };

    const handleReset = () => {
        const resetFilters = {
            siteFilter: "all",
            locationFilter: "all",
            cameraFilter: "all",
            vehicleTypeFilter: "all",
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.siteFilter !== "all") count++;
        if (filters.locationFilter !== "all") count++;
        if (filters.cameraFilter !== "all") count++;
        if (filters.vehicleTypeFilter !== "all") count++;
        return count;
    };

    const FetchLocations = useCallback(async () => {
        await getApi<locationResponse>(endPoints.getallLocationsData({
            page: 1,
            page_size: 100,
        }), {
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

    const FetchSites = useCallback(async (locationId?: string) => {
        await getApi<SiteResponse>(endPoints.getallSitesData({
            page: 1,
            page_size: 100,
            ...(locationId && { location_id: locationId }),
        }), {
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

    const FetchCameras = useCallback(async (siteId?: string, locationId?: string) => {
        await getApi<CameraListApiResponse>(endPoints.getallCameraData({
            page: 1,
            page_size: 100,
            ...(siteId && { site_id: siteId }),
            ...(locationId && { location_id: locationId }),
        }), {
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
        if (filters.locationFilter === "all") {
            FetchSites();
        } else {
            FetchSites(filters.locationFilter);
        }
    }, [filters.locationFilter, FetchSites]);

    useEffect(() => {
        if (filters.siteFilter === "all" && filters.locationFilter === "all") {
            FetchCameras();
        } else {
            FetchCameras(filters.siteFilter, filters.locationFilter);
        }
    }, [filters.siteFilter, filters.locationFilter, FetchCameras]);

    useEffect(() => {
        if (!open || hasFetchedRef.current) return;

        FetchLocations();
        FetchSites();
        FetchCameras();

        hasFetchedRef.current = true;
    }, [open, FetchLocations, FetchSites, FetchCameras]);

    const getLocationName = (id: string) => {
        if (id === "all") return "All Locations";
        return locationData.find(loc => loc.id === id)?.name || id;
    };

    const getSiteName = (id: string) => {
        if (id === "all") return "All Sites";
        return siteData.find(site => site.site.site_id === id)?.site?.site_name || id;
    };

    const getVehicleLabel = (id: string) => {
        if (id === "all") return "All Vehicle Types";
        return VEHICLE_TYPES.find(vehicle => vehicle.value === id)?.label || id;
    };


    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Vehicle Classification Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine surveillance data by vehicle type, location, site, and camera
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/* Vehicle type Filter */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <DirectionsCar sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Vehicle Type
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.vehicleTypeFilter}
                                    onChange={(e) => handleFilterChange('vehicleTypeFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <DirectionsCar sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Vehicle Types
                                    </MenuItem>
                                    {VEHICLE_TYPES.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No vehicle types available
                                        </MenuItem>
                                    ) : (
                                        VEHICLE_TYPES.map((vehicle, index) => (
                                            <MenuItem key={index} value={vehicle.value} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <DirectionsCar sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {vehicle.label}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Location Filter */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <LocationOn sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Surveillance Location
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.locationFilter}
                                    onChange={(e) => handleFilterChange('locationFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Public sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Surveillance Locations
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading locations...
                                        </MenuItem>
                                    ) : locationData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No locations available
                                        </MenuItem>
                                    ) : (
                                        locationData.map((loc, index) => (
                                            <MenuItem key={index} value={loc.id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Place sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {loc.name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Site Filter */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Apartment sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Site / Installation Point
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.siteFilter}
                                    onChange={(e) => handleFilterChange('siteFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Domain sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Installation Sites
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading sites...
                                        </MenuItem>
                                    ) : siteData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No sites available for selected location
                                        </MenuItem>
                                    ) : (
                                        siteData.map(site => (
                                            <MenuItem key={site?.site?.site_id} value={site?.site?.site_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Business sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {site?.site?.site_name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Camera Filter */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Videocam sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    ANPR Camera Unit
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.cameraFilter}
                                    onChange={(e) => handleFilterChange('cameraFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Videocam sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All ANPR Cameras
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading cameras...
                                        </MenuItem>
                                    ) : cameraData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No cameras available for selected filters
                                        </MenuItem>
                                    ) : (
                                        cameraData.map(camera => (
                                            <MenuItem key={camera.camera_id} value={camera.camera_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Videocam sx={{ fontSize: 18, mr: 1, color: camera.status === 'active' ? '#4caf50' : '#f44336' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {camera.camera_id}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {'ANPR Camera'} • Status:
                                                            <Box component="span" sx={{
                                                                ml: 0.5,
                                                                color: camera.status === 'active' ? '#4caf50' : '#f44336',
                                                                fontWeight: 500,
                                                            }}>
                                                                {camera.status || 'Unknown'}
                                                            </Box>
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.vehicleTypeFilter !== "all" && (
                                    <Chip
                                        icon={<DirectionsCar sx={{ fontSize: 16 }} />}
                                        label={`Vehicle Type: ${getVehicleLabel(filters.vehicleTypeFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('vehicleTypeFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.locationFilter !== "all" && (
                                    <Chip
                                        icon={<Place sx={{ fontSize: 16 }} />}
                                        label={`Location: ${getLocationName(filters.locationFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('locationFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',
                                            color: '#0d47a1',
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.siteFilter !== "all" && (
                                    <Chip
                                        icon={<Business sx={{ fontSize: 16 }} />}
                                        label={`Site: ${getSiteName(filters.siteFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('siteFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',
                                            color: '#0d47a1',
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.cameraFilter !== "all" && (
                                    <Chip
                                        icon={<Videocam sx={{ fontSize: 16 }} />}
                                        label={`Camera: ${filters.cameraFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('cameraFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',
                                            color: '#0d47a1',
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                                textTransform: 'capitalize'
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};


export const QueryRecodFiltersModal: React.FC<QueryRecordFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<QueryRecordFilterState>(initialFilters);
    const [locationData, setLocationData] = useState<locationdata[]>([]);
    const [siteData, setSiteData] = useState<SiteLocationdata[]>([]);
    const [cameraData, setCameraData] = useState<Camera[]>([]);
    const [loading, setLoading] = useState(false);
    const hasFetchedRef = useRef(false);

    const handleFilterChange = (
        key: keyof QueryRecordFilterState,
        value: string
    ) => {
        setFilters(prev => {
            const updated = { ...prev, [key]: value };

            if (key === "locationFilter") {
                updated.siteFilter = "all";
                updated.cameraFilter = "all";
            }

            if (key === "siteFilter") {
                updated.cameraFilter = "all";
            }

            return updated;
        });
    };

    const handleReset = () => {
        const resetFilters = {
            searchFilter: "",
            fromDateFilter: null,
            toDateFilter: null,
            vehicleTypeFilter: "all",
            siteFilter: "all",
            locationFilter: "all",
            cameraFilter: "all"
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    // Format datetime to ISO 8601 format with Z suffix
    const formatDateTimeToISO = (dateTimeValue: string | null): string | null => {
        if (!dateTimeValue) return null;
        // datetime-local gives "2026-01-30T13:00", convert to "2026-01-30T13:00:00Z"
        const date = new Date(dateTimeValue);
        return date.toISOString();
    };

    const handleApply = () => {
        const formattedFilters = {
            ...filters,
            fromDateFilter: formatDateTimeToISO(filters.fromDateFilter),
            toDateFilter: formatDateTimeToISO(filters.toDateFilter),
        };
        onApplyFilters(formattedFilters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchFilter) count++;
        if (filters.fromDateFilter || filters.toDateFilter) count++;
        if (filters.vehicleTypeFilter !== "all") count++;
        if (filters.siteFilter !== "all") count++;
        if (filters.locationFilter !== "all") count++;
        if (filters.cameraFilter !== "all") count++;
        return count;
    };

    const FetchLocations = useCallback(async () => {
        await getApi<locationResponse>(endPoints.getallLocationsData({
            page: 1,
            page_size: 100,
        }), {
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

    const FetchSites = useCallback(async (locationId?: string) => {
        await getApi<SiteResponse>(endPoints.getallSitesData({
            page: 1,
            page_size: 100,
            ...(locationId && { location_id: locationId }),
        }), {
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

    const FetchCameras = useCallback(async (siteId?: string, locationId?: string) => {
        await getApi<CameraListApiResponse>(endPoints.getallCameraData({
            page: 1,
            page_size: 100,
            ...(siteId && { site_id: siteId }),
            ...(locationId && { location_id: locationId }),
        }), {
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
        if (filters.locationFilter === "all") {
            FetchSites();
        } else {
            FetchSites(filters.locationFilter);
        }
    }, [filters.locationFilter, FetchSites]);

    useEffect(() => {
        if (filters.siteFilter === "all" && filters.locationFilter === "all") {
            FetchCameras();
        } else {
            FetchCameras(filters.siteFilter, filters.locationFilter);
        }
    }, [filters.siteFilter, filters.locationFilter, FetchCameras]);

    useEffect(() => {
        if (!open || hasFetchedRef.current) return;

        FetchLocations();
        FetchSites();
        FetchCameras();

        hasFetchedRef.current = true;
    }, [open, FetchLocations, FetchSites, FetchCameras]);

    const getLocationName = (id: string) => {
        if (id === "all") return "All Locations";
        return locationData.find(loc => loc.id === id)?.name || id;
    };

    const getSiteName = (id: string) => {
        if (id === "all") return "All Sites";
        return siteData.find(site => site.site.site_id === id)?.site?.site_name || id;
    };

    const getVehicleLabel = (id: string) => {
        if (id === "all") return "All Vehicle Types";
        return VEHICLE_TYPES.find(vehicle => vehicle.value === id)?.label || id;
    };


    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Query Records Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine surveillance data by search, dates, vehicle type, location, site, and camera
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchFilter}
                                    placeholder="Search by Registration Number..."
                                    onChange={(e) => handleFilterChange('searchFilter', e.target.value.toUpperCase())}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                            textTransform: 'uppercase',
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/*From Date & Time Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <CalendarToday sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    From Date & Time
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    type="datetime-local"
                                    value={filters.fromDateFilter || ""}
                                    onChange={(e) => handleFilterChange('fromDateFilter', e.target.value)}
                                    sx={{
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,

                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/*To Date & Time Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <CalendarToday sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    To Date & Time
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    type="datetime-local"
                                    value={filters.toDateFilter || ""}
                                    onChange={(e) => handleFilterChange('toDateFilter', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>


                        {/* Vehicle type Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <DirectionsCar sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Vehicle Type
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.vehicleTypeFilter}
                                    onChange={(e) => handleFilterChange('vehicleTypeFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <DirectionsCar sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Vehicle Types
                                    </MenuItem>
                                    {VEHICLE_TYPES.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No vehicle types available
                                        </MenuItem>
                                    ) : (
                                        VEHICLE_TYPES.map((vehicle, index) => (
                                            <MenuItem key={index} value={vehicle.value} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <DirectionsCar sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {vehicle.label}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Location Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <LocationOn sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Surveillance Location
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.locationFilter}
                                    onChange={(e) => handleFilterChange('locationFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Public sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Surveillance Locations
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading locations...
                                        </MenuItem>
                                    ) : locationData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No locations available
                                        </MenuItem>
                                    ) : (
                                        locationData.map((loc, index) => (
                                            <MenuItem key={index} value={loc.id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Place sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {loc.name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Site Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Apartment sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Site / Installation Point
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.siteFilter}
                                    onChange={(e) => handleFilterChange('siteFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Domain sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Installation Sites
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading sites...
                                        </MenuItem>
                                    ) : siteData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No sites available for selected location
                                        </MenuItem>
                                    ) : (
                                        siteData.map(site => (
                                            <MenuItem key={site?.site?.site_id} value={site?.site?.site_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Business sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {site?.site?.site_name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Camera Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Videocam sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    ANPR Camera Unit
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.cameraFilter}
                                    onChange={(e) => handleFilterChange('cameraFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Videocam sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All ANPR Cameras
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading cameras...
                                        </MenuItem>
                                    ) : cameraData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No cameras available for selected filters
                                        </MenuItem>
                                    ) : (
                                        cameraData.map(camera => (
                                            <MenuItem key={camera.camera_id} value={camera.camera_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Videocam sx={{ fontSize: 18, mr: 1, color: camera.status === 'active' ? '#4caf50' : '#f44336' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {camera.camera_id}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {'ANPR Camera'} • Status:
                                                            <Box component="span" sx={{
                                                                ml: 0.5,
                                                                color: camera.status === 'active' ? '#4caf50' : '#f44336',
                                                                fontWeight: 500,
                                                            }}>
                                                                {camera.status || 'Unknown'}
                                                            </Box>
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchFilter && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchFilter', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {(filters.fromDateFilter || filters.toDateFilter) && (
                                    <Chip
                                        icon={<CalendarToday sx={{ fontSize: 16 }} />}
                                        label={`Date: ${filters.fromDateFilter
                                            ? new Date(filters.fromDateFilter).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })
                                            : "Any"
                                            } → ${filters.toDateFilter
                                                ? new Date(filters.toDateFilter).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })
                                                : "Any"
                                            }`}
                                        size="small"
                                        onDelete={() =>
                                            setFilters(prev => ({ ...prev, fromDateFilter: null, toDateFilter: null }))
                                        }
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.vehicleTypeFilter !== "all" && (
                                    <Chip
                                        icon={<DirectionsCar sx={{ fontSize: 16 }} />}
                                        label={`Vehicle Type: ${getVehicleLabel(filters.vehicleTypeFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('vehicleTypeFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.locationFilter !== "all" && (
                                    <Chip
                                        icon={<Place sx={{ fontSize: 16 }} />}
                                        label={`Location: ${getLocationName(filters.locationFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('locationFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.siteFilter !== "all" && (
                                    <Chip
                                        icon={<Business sx={{ fontSize: 16 }} />}
                                        label={`Site: ${getSiteName(filters.siteFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('siteFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.cameraFilter !== "all" && (
                                    <Chip
                                        icon={<Videocam sx={{ fontSize: 16 }} />}
                                        label={`Camera: ${filters.cameraFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('cameraFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};




export const CameraFiltersModal: React.FC<CameraFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<CameraFilterState>(initialFilters);
    const [locationData, setLocationData] = useState<locationdata[]>([]);
    const [siteData, setSiteData] = useState<SiteLocationdata[]>([]);
    const [loading, setLoading] = useState(false);
    const hasFetchedRef = useRef(false);

    const handleFilterChange = (
        key: keyof CameraFilterState,
        value: string
    ) => {
        setFilters(prev => {
            const updated = { ...prev, [key]: value };

            if (key === "locationFilter") {
                updated.siteFilter = "all";
            }
            return updated;
        });
    };

    const handleReset = () => {
        const resetFilters: CameraFilterState = {
            searchTerm: "",
            statusFilter: "all",
            siteFilter: "all",
            locationFilter: "all"
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchTerm) count++;
        if (filters.statusFilter !== "all") count++;
        if (filters.siteFilter !== "all") count++;
        if (filters.locationFilter !== "all") count++;
        return count;
    };

    const FetchLocations = useCallback(async () => {
        await getApi<locationResponse>(endPoints.getallLocationsData({
            page: 1,
            page_size: 100,
        }), {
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

    const FetchSites = useCallback(async (locationId?: string) => {
        await getApi<SiteResponse>(endPoints.getallSitesData({
            page: 1,
            page_size: 100,
            ...(locationId && { location_id: locationId }),
        }), {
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


    useEffect(() => {
        if (filters.locationFilter === "all") {
            FetchSites();
        } else {
            FetchSites(filters.locationFilter);
        }
    }, [filters.locationFilter, FetchSites]);


    useEffect(() => {
        if (!open || hasFetchedRef.current) return;

        FetchLocations();
        FetchSites();

        hasFetchedRef.current = true;
    }, [open, FetchLocations, FetchSites]);

    const getLocationName = (id: string) => {
        if (id === "all") return "All Locations";
        return locationData.find(loc => loc.id === id)?.name || id;
    };

    const getSiteName = (id: string) => {
        if (id === "all") return "All Sites";
        return siteData.find(site => site.site.site_id === id)?.site?.site_name || id;
    };



    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Camera Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine camera data by search, status, location, and site
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchTerm}
                                    placeholder="Search by IP address"
                                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/* Status Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <WifiIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Status
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.statusFilter}
                                    onChange={(e) => handleFilterChange('statusFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <WifiIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Status
                                    </MenuItem>
                                    {CAMERA_STATUS_OPTIONS.length === 0 ? (
                                        <MenuItem value="" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No status available
                                        </MenuItem>
                                    ) : (
                                        CAMERA_STATUS_OPTIONS.map((status, index) => (
                                            <MenuItem key={index} value={status.value} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <WifiIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {status.label}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Location Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <LocationOn sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Surveillance Location
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.locationFilter}
                                    onChange={(e) => handleFilterChange('locationFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Public sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Surveillance Locations
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading locations...
                                        </MenuItem>
                                    ) : locationData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No locations available
                                        </MenuItem>
                                    ) : (
                                        locationData.map((loc, index) => (
                                            <MenuItem key={index} value={loc.id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Place sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {loc.name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Site Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Apartment sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Site / Installation Point
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.siteFilter}
                                    onChange={(e) => handleFilterChange('siteFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Domain sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Installation Sites
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading sites...
                                        </MenuItem>
                                    ) : siteData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No sites available for selected location
                                        </MenuItem>
                                    ) : (
                                        siteData.map(site => (
                                            <MenuItem key={site?.site?.site_id} value={site?.site?.site_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Business sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {site?.site?.site_name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchTerm && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchTerm}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchTerm', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.statusFilter !== "all" && (
                                    <Chip
                                        icon={<WifiIcon sx={{ fontSize: 16 }} />}
                                        label={`Status: ${filters.statusFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('statusFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                                textTransform: "c"
                                            }
                                        }}

                                    />
                                )}
                                {filters.locationFilter !== "all" && (
                                    <Chip
                                        icon={<Place sx={{ fontSize: 16 }} />}
                                        label={`Location: ${getLocationName(filters.locationFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('locationFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.siteFilter !== "all" && (
                                    <Chip
                                        icon={<Business sx={{ fontSize: 16 }} />}
                                        label={`Site: ${getSiteName(filters.siteFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('siteFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};


export const VehicleFiltersModal: React.FC<VehicleFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<VehicleFilterState>(initialFilters);
    const [locationData, setLocationData] = useState<locationdata[]>([]);
    const [siteData, setSiteData] = useState<SiteLocationdata[]>([]);
    const [cameraData, setCameraData] = useState<Camera[]>([]);
    const [loading, setLoading] = useState(false);
    const hasFetchedRef = useRef(false);

    const handleFilterChange = (
        key: keyof VehicleFilterState,
        value: string
    ) => {
        setFilters(prev => {
            const updated = { ...prev, [key]: value };

            if (key === "locationFilter") {
                updated.siteFilter = "all";
                updated.cameraFilter = "all";
            }

            if (key === "siteFilter") {
                updated.cameraFilter = "all";
            }

            return updated;
        });
    };

    const handleReset = () => {
        const resetFilters = {
            fromDateFilter: null,
            toDateFilter: null,
            durationFilter: 'all',
            locationFilter: "all",
            siteFilter: "all",
            cameraFilter: "all"
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    // Format datetime to ISO 8601 format with Z suffix
    const formatDateTimeToISO = (dateTimeValue: string | null): string | null => {
        if (!dateTimeValue) return null;
        // datetime-local gives "2026-01-30T13:00", convert to "2026-01-30T13:00:00Z"
        const date = new Date(dateTimeValue);
        return date.toISOString();
    };

    const handleApply = () => {
        const formattedFilters = {
            ...filters,
            fromDateFilter: formatDateTimeToISO(filters.fromDateFilter),
            toDateFilter: formatDateTimeToISO(filters.toDateFilter),
        };
        onApplyFilters(formattedFilters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.fromDateFilter || filters.toDateFilter) count++;
        if (filters.durationFilter !== "all") count++;
        if (filters.siteFilter !== "all") count++;
        if (filters.locationFilter !== "all") count++;
        if (filters.cameraFilter !== "all") count++;
        return count;
    };

    const FetchLocations = useCallback(async () => {
        await getApi<locationResponse>(endPoints.getallLocationsData({
            page: 1,
            page_size: 100,
        }), {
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

    const FetchSites = useCallback(async (locationId?: string) => {
        await getApi<SiteResponse>(endPoints.getallSitesData({
            page: 1,
            page_size: 100,
            ...(locationId && { location_id: locationId }),
        }), {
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

    const FetchCameras = useCallback(async (siteId?: string, locationId?: string) => {
        await getApi<CameraListApiResponse>(endPoints.getallCameraData({
            page: 1,
            page_size: 100,
            ...(siteId && { site_id: siteId }),
            ...(locationId && { location_id: locationId }),
        }), {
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
        if (filters.locationFilter === "all") {
            FetchSites();
        } else {
            FetchSites(filters.locationFilter);
        }
    }, [filters.locationFilter, FetchSites]);

    useEffect(() => {
        if (filters.siteFilter === "all" && filters.locationFilter === "all") {
            FetchCameras();
        } else {
            FetchCameras(filters.siteFilter, filters.locationFilter);
        }
    }, [filters.siteFilter, filters.locationFilter, FetchCameras]);

    useEffect(() => {
        if (!open || hasFetchedRef.current) return;

        FetchLocations();
        FetchSites();
        FetchCameras();

        hasFetchedRef.current = true;
    }, [open, FetchLocations, FetchSites, FetchCameras]);

    const getLocationName = (id: string) => {
        if (id === "all") return "All Locations";
        return locationData.find(loc => loc.id === id)?.name || id;
    };

    const getSiteName = (id: string) => {
        if (id === "all") return "All Sites";
        return siteData.find(site => site.site.site_id === id)?.site?.site_name || id;
    };


    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Vehicle Details Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine surveillance data by dates, duration, location, site, and camera
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*From Date & Time Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <CalendarToday sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    From Date & Time
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    type="datetime-local"
                                    value={filters.fromDateFilter || ""}
                                    onChange={(e) => handleFilterChange('fromDateFilter', e.target.value)}
                                    sx={{
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,

                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/*To Date & Time Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <CalendarToday sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    To Date & Time
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    type="datetime-local"
                                    value={filters.toDateFilter || ""}
                                    onChange={(e) => handleFilterChange('toDateFilter', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/* duration Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <AccessTimeIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Duration Period
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.durationFilter}
                                    onChange={(e) => handleFilterChange('durationFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <AccessTimeIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Vehicle Types
                                    </MenuItem>

                                    <MenuItem value="all" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AccessTimeIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    All
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="today" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AccessTimeIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Today
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="week" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AccessTimeIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    This Week
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="month" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AccessTimeIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    This Month
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="year" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AccessTimeIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    This Year
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Location Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <LocationOn sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Surveillance Location
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.locationFilter}
                                    onChange={(e) => handleFilterChange('locationFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Public sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Surveillance Locations
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading locations...
                                        </MenuItem>
                                    ) : locationData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No locations available
                                        </MenuItem>
                                    ) : (
                                        locationData.map((loc, index) => (
                                            <MenuItem key={index} value={loc.id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Place sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {loc.name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Site Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Apartment sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Site / Installation Point
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.siteFilter}
                                    onChange={(e) => handleFilterChange('siteFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Domain sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Installation Sites
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading sites...
                                        </MenuItem>
                                    ) : siteData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No sites available for selected location
                                        </MenuItem>
                                    ) : (
                                        siteData.map(site => (
                                            <MenuItem key={site?.site?.site_id} value={site?.site?.site_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Business sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {site?.site?.site_name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Camera Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Videocam sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    ANPR Camera Unit
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.cameraFilter}
                                    onChange={(e) => handleFilterChange('cameraFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Videocam sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All ANPR Cameras
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading cameras...
                                        </MenuItem>
                                    ) : cameraData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No cameras available for selected filters
                                        </MenuItem>
                                    ) : (
                                        cameraData.map(camera => (
                                            <MenuItem key={camera.camera_id} value={camera.camera_id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Videocam sx={{ fontSize: 18, mr: 1, color: camera.status === 'active' ? '#4caf50' : '#f44336' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {camera.camera_id}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {'ANPR Camera'} • Status:
                                                            <Box component="span" sx={{
                                                                ml: 0.5,
                                                                color: camera.status === 'active' ? '#4caf50' : '#f44336',
                                                                fontWeight: 500,
                                                            }}>
                                                                {camera.status || 'Unknown'}
                                                            </Box>
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {(filters.fromDateFilter || filters.toDateFilter) && (
                                    <Chip
                                        icon={<CalendarToday sx={{ fontSize: 16 }} />}
                                        label={`Date: ${filters.fromDateFilter
                                            ? new Date(filters.fromDateFilter).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })
                                            : "Any"
                                            } → ${filters.toDateFilter
                                                ? new Date(filters.toDateFilter).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })
                                                : "Any"
                                            }`}
                                        size="small"
                                        onDelete={() =>
                                            setFilters(prev => ({ ...prev, fromDateFilter: '', toDateFilter: '' }))
                                        }
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.durationFilter !== "all" && (
                                    <Chip
                                        icon={<AccessTimeIcon sx={{ fontSize: 16 }} />}
                                        label={`Duration: ${filters.durationFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('durationFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                                textTransform: "capitalize"
                                            }
                                        }}

                                    />
                                )}
                                {filters.locationFilter !== "all" && (
                                    <Chip
                                        icon={<Place sx={{ fontSize: 16 }} />}
                                        label={`Location: ${getLocationName(filters.locationFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('locationFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.siteFilter !== "all" && (
                                    <Chip
                                        icon={<Business sx={{ fontSize: 16 }} />}
                                        label={`Site: ${getSiteName(filters.siteFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('siteFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.cameraFilter !== "all" && (
                                    <Chip
                                        icon={<Videocam sx={{ fontSize: 16 }} />}
                                        label={`Camera: ${filters.cameraFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('cameraFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};

export const DonwloadFiltersModal: React.FC<DownloadFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<FileFilterState>(initialFilters);


    const handleFilterChange = (key: keyof FileFilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleReset = () => {
        const resetFilters = {
            searchTerm: "",
            fromDateFilter: null,
            toDateFilter: null,
            fileTypeFilter: "all",
            statusFilter: "all"
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchTerm) count++;
        if (filters.fromDateFilter || filters.toDateFilter) count++;
        if (filters.fileTypeFilter !== "all") count++;
        if (filters.statusFilter !== "all") count++;
        return count;
    };


    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Download History Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine download history data by search file name, dates, and status
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchTerm}
                                    placeholder="Search by File Name"
                                    onChange={(e) => handleFilterChange('searchTerm', e.target.value.toUpperCase())}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                            textTransform: 'uppercase',
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>
                        {/*From Date Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <CalendarToday sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    From Date
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    type="date"
                                    value={filters.fromDateFilter || ""}
                                    onChange={(e) => handleFilterChange('fromDateFilter', e.target.value)}
                                    sx={{
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,

                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/*To Date Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <CalendarToday sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    To Date
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    type="date"
                                    value={filters.toDateFilter || ""}
                                    onChange={(e) => handleFilterChange('toDateFilter', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/* file type Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <AttachFileIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    File Type
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.fileTypeFilter}
                                    onChange={(e) => handleFilterChange('fileTypeFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <AttachFileIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All File Type
                                    </MenuItem>

                                    <MenuItem value="Pdf" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AttachFileIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    PDF
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="today" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AttachFileIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Today
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="Excel" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AttachFileIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Excel
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="Csv" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <AttachFileIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    CSV
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* status Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <RadioButtonCheckedIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Status
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.statusFilter}
                                    onChange={(e) => handleFilterChange('statusFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Status
                                    </MenuItem>

                                    <MenuItem value="Completed" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Completed
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="Pending" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Pending
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="Processing" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Processing
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="Failed" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Failed
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {(filters.fromDateFilter || filters.toDateFilter) && (
                                    <Chip
                                        icon={<CalendarToday sx={{ fontSize: 16 }} />}
                                        label={`Date: ${filters.fromDateFilter
                                            ? new Date(filters.fromDateFilter).toDateString()
                                            : "Any"
                                            } → ${filters.toDateFilter
                                                ? new Date(filters.toDateFilter).toDateString()
                                                : "Any"
                                            }`}
                                        size="small"
                                        onDelete={() =>
                                            setFilters(prev => ({ ...prev, fromDateFilter: null, toDateFilter: null }))
                                        }
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.searchTerm && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchTerm}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchTerm', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.fileTypeFilter !== "all" && (
                                    <Chip
                                        icon={<AttachFileIcon sx={{ fontSize: 16 }} />}
                                        label={`File Type: ${filters.fileTypeFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('fileTypeFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                                textTransform: 'capitalize',
                                            }
                                        }}
                                    />
                                )}
                                {filters.statusFilter !== "all" && (
                                    <Chip
                                        icon={<RadioButtonCheckedIcon sx={{ fontSize: 16 }} />}
                                        label={`Status: ${filters.statusFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('statusFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                                textTransform: "capitalize"
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};



export const UserFiltersModal: React.FC<UserFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<UserFilterState>(initialFilters);
    const [loading, setLoading] = useState(false);
    const [userRoleData, setUserRoleData] = useState<UserRole[]>([]);

    const handleFilterChange = (key: keyof UserFilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleReset = () => {
        const resetFilters = {
            searchTerm: "",
            roleFilter: "all",
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchTerm) count++;
        if (filters.roleFilter !== "all") count++;
        return count;
    };
    const FetchRoles = async () => {
        await getApi<UsersRoleListResponse>(endPoints.getallUserRoleData(
            {
                page: 1,
                page_size: 100,
            }
        ), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch roles!",
            additionalFunctions: [
                (res) => {
                    setUserRoleData(res.data);
                },
            ],
        });
    };

    useEffect(() => {
        FetchRoles();
    }, []);

    const getRoleName = (id: string) => {
        if (id === "all") return "All Roles";
        return userRoleData.find(role => role.id === id)?.name || id;
    };


    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                User Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine user data by search, and user roles
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchTerm}
                                    placeholder="Search by username"
                                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/* Role Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <AdminPanelSettingsIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    User Roles
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.roleFilter}
                                    onChange={(e) => handleFilterChange('roleFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <AdminPanelSettingsIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Roles
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading roles...
                                        </MenuItem>
                                    ) : userRoleData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No roles available
                                        </MenuItem>
                                    ) : (
                                        userRoleData.map((role, index) => (
                                            <MenuItem key={index} value={role.id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <AdminPanelSettingsIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500} sx={{ textTransform: "capitalize" }}>
                                                            {role.name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchTerm && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchTerm}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchTerm', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.roleFilter !== "all" && (
                                    <Chip
                                        icon={<AdminPanelSettingsIcon sx={{ fontSize: 16 }} />}
                                        label={`Role: ${getRoleName(filters.roleFilter).charAt(0).toUpperCase() + getRoleName(filters.roleFilter).slice(1)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('roleFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};


export const UserRoleFiltersModal: React.FC<UserRoleFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<UserRoleFilterState>(initialFilters);

    const handleFilterChange = (key: keyof UserRoleFilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleReset = () => {
        const resetFilters = {
            searchTerm: "",
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchTerm) count++;
        return count;
    };


    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                User Role Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine user role data by search
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchTerm}
                                    placeholder="Search by role name"
                                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchTerm && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchTerm}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchTerm', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};

export const ProjectFiltersModal: React.FC<ProjectFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<ProjectFilterState>(initialFilters);

    const handleFilterChange = (key: keyof ProjectFilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleReset = () => {
        const resetFilters = {
            searchTerm: "",
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchTerm) count++;
        return count;
    };


    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Project Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine Project data by search
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchTerm}
                                    placeholder="Search by project name"
                                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchTerm && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchTerm}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchTerm', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};



export const LocationFiltersModal: React.FC<LocationFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<LocationFilterState>(initialFilters);
    const [loading, setLoading] = useState(false);
    const [projectData, setProjectData] = useState<projectdata[]>([]);


    const handleFilterChange = (key: keyof LocationFilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleReset = () => {
        const resetFilters = {
            searchTerm: "",
            projectIdFilter: "all",
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchTerm) count++;
        if (filters.projectIdFilter !== "all") count++;
        return count;
    };


    const FetchProjects = async () => {
        await getApi<projectResponse>(endPoints.getallProjectData(
            {
                page: 1,
                page_size: 100,
            }
        ), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Projects!",
            additionalFunctions: [
                (res) => {
                    setProjectData(res.data);
                },
            ],
        });
    };


    useEffect(() => {
        FetchProjects();
    }, []);

    const getProjectName = (id: string) => {
        if (id === "all") return "All Projects";
        return projectData.find(pro => pro.id === id)?.name || id;
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Location Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine location data by search, and project filters
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchTerm}
                                    placeholder="Search by location name"
                                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/* Role Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <FolderSpecialIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Projects
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.projectIdFilter ?? null}
                                    onChange={(e) => handleFilterChange('projectIdFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <FolderSpecialIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Projects
                                    </MenuItem>
                                    {loading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading projects...
                                        </MenuItem>
                                    ) : projectData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No Project found
                                        </MenuItem>
                                    ) : (
                                        projectData.map((projectItem, index) => (
                                            <MenuItem key={index} value={projectItem.id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <FolderSpecialIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500} sx={{ textTransform: "capitalize" }}>
                                                            {projectItem.name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchTerm && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchTerm}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchTerm', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.projectIdFilter !== "all" && (
                                    <Chip
                                        icon={<FolderSpecialIcon sx={{ fontSize: 16 }} />}
                                        label={`Project: ${getProjectName(filters.projectIdFilter).charAt(0).toUpperCase() + getProjectName(filters.projectIdFilter).slice(1)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('projectIdFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};



export const SiteFiltersModal: React.FC<SiteFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<SiteFilterState>(initialFilters);
    const [locationloading, setLocationLoading] = useState(false);
    const [locationData, setLocationData] = useState<locationdata[]>([]);

    const handleFilterChange = (key: keyof SiteFilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleReset = () => {
        const resetFilters = {
            searchTerm: "",
            locationidFilter: "all",
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchTerm) count++;
        if (filters.locationidFilter !== "all") count++;
        return count;
    };


    const FetchLocations = async () => {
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
    };


    useEffect(() => {
        FetchLocations();
    }, []);


    const getLocationName = (id: string) => {
        if (id === "all") return "All Locations";
        return locationData.find(loc => loc.id === id)?.name || id;
    };


    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Site Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine site data by search, and location filters
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchTerm}
                                    placeholder="Search by site name"
                                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/* Role Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Place sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Locations
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.locationidFilter}
                                    onChange={(e) => handleFilterChange('locationidFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <Place sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Locations
                                    </MenuItem>
                                    {locationloading ? (
                                        <MenuItem value="" disabled>
                                            <CircularProgress size={16} sx={{ mr: 1 }} />
                                            Loading locations...
                                        </MenuItem>
                                    ) : locationData.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No Location found
                                        </MenuItem>
                                    ) : (
                                        locationData.map((loc, index) => (
                                            <MenuItem key={index} value={loc.id} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Place sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500} sx={{ textTransform: "capitalize" }}>
                                                            {loc.name}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchTerm && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchTerm}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchTerm', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.locationidFilter !== "all" && (
                                    <Chip
                                        icon={<Place sx={{ fontSize: 16 }} />}
                                        label={`Location: ${getLocationName(filters.locationidFilter).charAt(0).toUpperCase() + getLocationName(filters.locationidFilter).slice(1)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('locationidFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};


export const HotlistFiltersModal: React.FC<HotlistVehicleFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<HotlistFilterState>(initialFilters);


    const handleFilterChange = (
        key: keyof HotlistFilterState,
        value: string
    ) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleReset = () => {
        const resetFilters: HotlistFilterState = {
            searchFilter: "",
            fromDateFilter: null,
            toDateFilter: null,
            vehicleTypeFilter: "all",
            alertFilter: '',
            statusFilter: 'all',
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchFilter) count++;
        if (filters.fromDateFilter || filters.toDateFilter) count++;
        if (filters.vehicleTypeFilter !== "all") count++;
        if (filters.statusFilter !== "all") count++;
        if (filters.alertFilter !== '') count++;
        return count;
    };

    const getVehicleLabel = (id: string) => {
        if (id === "all") return "All Vehicle Types";
        return VEHICLE_TYPES.find(vehicle => vehicle.value === id)?.label || id;
    };




    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                Hotlist Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine hotlist data by search, dates, vehicle type, status, and alert
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchFilter}
                                    placeholder="Search by Registration Number..."
                                    onChange={(e) => handleFilterChange('searchFilter', e.target.value.toUpperCase())}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                            textTransform: 'uppercase',
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/*From Date Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <CalendarToday sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    From Date
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    type="date"
                                    value={filters.fromDateFilter || ""}
                                    onChange={(e) => handleFilterChange('fromDateFilter', e.target.value)}
                                    sx={{
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,

                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/*To Date Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <CalendarToday sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    To Date
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    type="date"
                                    value={filters.toDateFilter || ""}
                                    onChange={(e) => handleFilterChange('toDateFilter', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/* Vehicle type Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <DirectionsCar sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Vehicle Type
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.vehicleTypeFilter}
                                    onChange={(e) => handleFilterChange('vehicleTypeFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <DirectionsCar sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Vehicle Types
                                    </MenuItem>
                                    {VEHICLE_TYPES.length === 0 ? (
                                        <MenuItem value="all" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No vehicle types available
                                        </MenuItem>
                                    ) : (
                                        VEHICLE_TYPES.map((vehicle, index) => (
                                            <MenuItem key={index} value={vehicle.value} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <DirectionsCar sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {vehicle.label}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Status Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <RadioButtonCheckedIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Status
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.statusFilter}
                                    onChange={(e) => handleFilterChange('statusFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Status
                                    </MenuItem>
                                    <MenuItem value="active" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Active
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                    <MenuItem value="inactive" sx={{ py: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    Expired
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Alert Filter */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <NotificationsActive sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Alert
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <RadioGroup
                                    value={filters.alertFilter}
                                    onChange={(e) => handleFilterChange('alertFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                    }}
                                >
                                    <FormControlLabel
                                        value="true"
                                        control={<Radio size="small" />}
                                        label="Enabled"
                                    />
                                    <FormControlLabel
                                        value="false"
                                        control={<Radio size="small" />}
                                        label="Disabled"
                                    />
                                </RadioGroup>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchFilter && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchFilter', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {(filters.fromDateFilter || filters.toDateFilter) && (
                                    <Chip
                                        icon={<CalendarToday sx={{ fontSize: 16 }} />}
                                        label={`Date: ${filters.fromDateFilter
                                            ? new Date(filters.fromDateFilter).toDateString()
                                            : "Any"
                                            } → ${filters.toDateFilter
                                                ? new Date(filters.toDateFilter).toDateString()
                                                : "Any"
                                            }`}
                                        size="small"
                                        onDelete={() =>
                                            setFilters(prev => ({ ...prev, fromDateFilter: null, toDateFilter: null }))
                                        }
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                                {filters.vehicleTypeFilter !== "all" && (
                                    <Chip
                                        icon={<DirectionsCar sx={{ fontSize: 16 }} />}
                                        label={`Vehicle Type: ${getVehicleLabel(filters.vehicleTypeFilter)}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('vehicleTypeFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.statusFilter !== "all" && (
                                    <Chip
                                        icon={<RadioButtonCheckedIcon sx={{ fontSize: 16 }} />}
                                        label={`Status: ${filters.statusFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('statusFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                                textTransform: "capitalize"
                                            }
                                        }}

                                    />
                                )}
                                {filters.alertFilter !== '' && (
                                    <Chip
                                        icon={<NotificationsActive sx={{ fontSize: 16 }} />}
                                        label={`Alert: ${filters.alertFilter ? "Enabled" : "Disabled"}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('alertFilter', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};

export const AIAlgorithmFiltersModal: React.FC<AIAlgorithmFiltersModalProps> = ({
    open,
    onClose,
    onApplyFilters,
    initialFilters,
}) => {
    const [filters, setFilters] = useState<AlgorithmFilterState>(initialFilters);


    const handleFilterChange = (
        key: keyof AlgorithmFilterState,
        value: string
    ) => {
        setFilters(prev => {
            const updated = { ...prev, [key]: value };
            return updated;
        });
    };

    const handleReset = () => {
        const resetFilters: AlgorithmFilterState = {
            searchTerm: "",
            categoryFilter: "all",
            statusFilter: "all"
        };

        setFilters(resetFilters);
        onApplyFilters(resetFilters);
        onClose();
    };

    const handleApply = () => {
        onApplyFilters(filters);
        onClose();
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (filters.searchTerm) count++;
        if (filters.statusFilter !== "all") count++;
        if (filters.categoryFilter !== "all") count++;
        return count;
    };




    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 1, sm: 2 },
                backdropFilter: 'blur(4px)',
            }}
        >
            <Paper sx={{
                width: {
                    xs: '95vw',
                    sm: 500,
                    md: 800,
                },
                maxHeight: '85vh',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                p: 0,
                position: 'relative',
            }}>
                {/* Government/ANPR Header Banner */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
                    p: 1,
                    borderBottom: '3px solid #ffd600',
                    position: 'relative',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '6px',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <FilterList sx={{ color: '#fff', fontSize: 22 }} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={600} color="white" sx={{ lineHeight: 1.2 }}>
                                AI Algorithm Filters
                            </Typography>
                            <Typography variant="caption" color="rgba(255, 255, 255, 0.8)" sx={{ display: 'block', mt: 0.5 }}>
                                Refine algorithm data by search, status, and category
                            </Typography>
                        </Box>
                    </Box>

                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            position: 'absolute',
                            top: 12,
                            right: 80,
                            background: '#ffd600',
                            color: '#0d47a1',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}>
                            {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
                        </Box>
                    )}
                </Box>

                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.2)',
                        },
                        zIndex: 10,
                    }}
                    size="small"
                >
                    <Close />
                </IconButton>

                {/* Filters Content */}
                <Box sx={{
                    p: 1,
                    overflow: 'auto',
                    maxHeight: 'calc(85vh - 150px)',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f1f1',
                        borderRadius: '3px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#c1c1c1',
                        borderRadius: '3px',
                    },
                }}>
                    <Box sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="#0d47a1" gutterBottom>
                            FILTER CRITERIA
                        </Typography>
                        <Divider sx={{ mb: 1 }} />
                    </Box>

                    <Grid container spacing={1.5}>
                        {/*Search Bar Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Search sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Search
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <TextField
                                    fullWidth
                                    value={filters.searchTerm}
                                    placeholder="Search by IP address"
                                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                                    sx={{

                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '6px',
                                            fontSize: '0.95rem',
                                            height: 44,
                                        }
                                    }}
                                />
                            </FormControl>
                        </Grid>
                        {/* category Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <Category sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Category
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.categoryFilter}
                                    onChange={(e) => handleFilterChange('categoryFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <WifiIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Categories
                                    </MenuItem>
                                    {ALGORITHM_CATEGORIES.length === 0 ? (
                                        <MenuItem value="" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No categories available
                                        </MenuItem>
                                    ) : (
                                        ALGORITHM_CATEGORIES.map((category, index) => (
                                            <MenuItem key={index} value={category.value} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <Category sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {category.label}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Status Filter */}
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Box sx={{ mb: 1 }}>
                                <Typography variant="body2" fontWeight={500} color="#333" gutterBottom>
                                    <RadioButtonCheckedIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1, color: '#0d47a1' }} />
                                    Status
                                </Typography>
                            </Box>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={filters.statusFilter}
                                    onChange={(e) => handleFilterChange('statusFilter', e.target.value)}
                                    sx={{
                                        borderRadius: '6px',
                                        height: 44,
                                        fontSize: '0.95rem',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#e0e0e0',
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#90caf9',
                                        },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#0d47a1',
                                            borderWidth: 2,
                                        },
                                        '& .MuiSelect-select': {
                                            display: 'flex',
                                            alignItems: 'center',
                                        }
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: '6px',
                                                mt: 0.5,
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                                maxHeight: 300,
                                            }
                                        }
                                    }}
                                >
                                    <MenuItem value="all" sx={{
                                        background: '#f8f9fa',
                                        fontWeight: 500,
                                        color: '#0d47a1',
                                    }}>
                                        <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                        All Status
                                    </MenuItem>
                                    {CAMERA_STATUS_OPTIONS.length === 0 ? (
                                        <MenuItem value="" disabled>
                                            <Warning sx={{ fontSize: 18, mr: 1, color: '#ff9800' }} />
                                            No status available
                                        </MenuItem>
                                    ) : (
                                        CAMERA_STATUS_OPTIONS.map((status, index) => (
                                            <MenuItem key={index} value={status.value} sx={{ py: 1.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                    <RadioButtonCheckedIcon sx={{ fontSize: 18, mr: 1, color: '#757575' }} />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography variant="body2" fontWeight={500}>
                                                            {status.label}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </MenuItem>
                                        ))
                                    )}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    {/* Active Filters Display */}
                    {getActiveFilterCount() > 0 && (
                        <Box sx={{
                            mt: 2,
                            pt: 2,
                            borderTop: '1px solid #e0e0e0',
                            background: '#f8f9fa',
                            borderRadius: '6px',
                            p: 1,
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <FilterAlt sx={{ fontSize: 18, mr: 1, color: '#0d47a1' }} />
                                <Typography variant="subtitle2" fontWeight={600} color="#0d47a1">
                                    ACTIVE FILTERS
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {filters.searchTerm && (
                                    <Chip
                                        icon={<Search sx={{ fontSize: 16 }} />}
                                        label={`Search: ${filters.searchTerm}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('searchTerm', '')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}

                                    />
                                )}
                                {filters.statusFilter !== "all" && (
                                    <Chip
                                        icon={<RadioButtonCheckedIcon sx={{ fontSize: 16 }} />}
                                        label={`Status: ${filters.statusFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('statusFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                                textTransform: "c"
                                            }
                                        }}

                                    />
                                )}
                                {filters.categoryFilter !== "all" && (
                                    <Chip
                                        icon={<Category sx={{ fontSize: 16 }} />}
                                        label={`Category: ${filters.categoryFilter}`}
                                        size="small"
                                        onDelete={() => handleFilterChange('categoryFilter', 'all')}
                                        sx={{
                                            borderRadius: '4px',
                                            height: 28,
                                            background: '#e3f2fd',   // light amber
                                            color: '#0d47a1',        // amber text
                                            fontWeight: 500,
                                            '& .MuiChip-deleteIcon': {
                                                color: '#0d47a1',
                                                fontSize: 16,
                                            }
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Action Buttons */}
                <Box sx={{
                    p: 1,
                    borderTop: '1px solid #e0e0e0',
                    background: '#fafafa',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <Button
                        variant="outlined"
                        onClick={handleReset}
                        size="medium"
                        startIcon={<RestartAlt />}
                        sx={{
                            borderRadius: '5px',
                            textTransform: 'none',
                            fontWeight: 500,
                            borderColor: '#0d47a1',
                            color: '#0d47a1',
                            '&:hover': {
                                borderColor: '#0d47a1',
                                background: '#0d47a1',
                                color: '#fff',
                            }
                        }}
                    >
                        Reset All Filters
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            size="medium"
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 500,
                                borderColor: '#0d47a1',
                                color: '#0d47a1',
                                minWidth: 100,
                                '&:hover': {
                                    borderColor: '#0d47a1',
                                    background: '#0d47a1',
                                    color: '#fff',
                                }
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleApply}
                            size="medium"
                            startIcon={<CheckCircle />}
                            sx={{
                                borderRadius: '5px',
                                textTransform: 'none',
                                fontWeight: 600,
                                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
                                boxShadow: '0 2px 8px rgba(13, 71, 161, 0.3)',
                                minWidth: 140,
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #0b3d91 0%, #1565c0 100%)',
                                    boxShadow: '0 4px 12px rgba(13, 71, 161, 0.4)',
                                }
                            }}
                        >
                            Apply Filters
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Modal>
    );
};

export const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
    open,
    onClose,
    onConfirm,
    title = "Confirm Delete",
    message = "Are you sure you want to delete this item? This action cannot be undone.",
    itemName,
    loading
}) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    border: '1px solid rgba(255, 68, 68, 0.2)'
                }
            }}
        >
            <DialogTitle sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                bgcolor: 'rgba(255, 68, 68, 0.05)',
                borderBottom: '1px solid rgba(255, 68, 68, 0.1)'
            }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Warning sx={{ color: '#ff4444' }} />
                    <Typography variant="h6" fontWeight={600}>
                        {title}
                    </Typography>
                </Box>
                <IconButton onClick={onClose} size="small">
                    <Close />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ p: 2 }}>
                <Box sx={{ textAlign: 'center', py: 2 }}>
                    <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        bgcolor: 'rgba(255, 68, 68, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2
                    }}>
                        <Delete sx={{ fontSize: 32, color: '#ff4444' }} />
                    </Box>

                    <Typography variant="body1" paragraph>
                        {message}
                    </Typography>

                    {itemName && (
                        <Box sx={{
                            display: 'inline-flex',
                            p: 1.5,
                            bgcolor: 'rgba(0, 0, 0, 0.04)',
                            borderRadius: 1,
                            mb: 2
                        }}>
                            <Typography variant="body2" fontWeight={600} color="error">
                                {itemName}
                            </Typography>
                        </Box>
                    )}

                    <Typography variant="body2" color="text.secondary">
                        This action will permanently remove the item from your records.
                    </Typography>
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 0 }}>
                <Button
                    onClick={onClose}
                    variant="outlined"
                    disabled={loading}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={onConfirm}
                    variant="contained"
                    color="error"
                    startIcon={<Delete />}
                    disabled={loading}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    {loading ? 'Deleting...' : 'Delete'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const ExportCameraModal: React.FC<ExportCameraModalProps> = ({
    open,
    onClose,
    onDownload,
    loading,
}) => {
    const [reportType, setReportType] = useState<ReportType>("excel");
    const [hoveredType, setHoveredType] = useState<ReportType | null>(null);

    const formatConfigs = {
        excel: {
            icon: <Description sx={{ color: "#217346" }} />,
            color: "#217346",
            gradient: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)"
        },
        csv: {
            icon: <TableChart sx={{ color: "#0d8e72" }} />,
            color: "#0d8e72",
            gradient: "linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)"
        },
        pdf: {
            icon: <PictureAsPdf sx={{ color: "#f44336" }} />,
            color: "#f44336",
            gradient: "linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)"
        }
    };

    const handleCardClick = (type: ReportType) => {
        setReportType(type);
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
                }
            }}
        >

            {/* Header with animated gradient */}
            <Box sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                fontSize: "1.2rem"
            }}>
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        right: 10,
                        top: 10,
                        color: 'white',
                        background: 'rgba(255,255,255,0.2)',
                        '&:hover': { background: 'rgba(255,255,255,0.3)' }
                    }}
                >
                    <Close />
                </IconButton>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{
                        background: 'rgba(255,255,255,0.2)',
                        borderRadius: '12px',
                        p: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Download sx={{ fontSize: 28 }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" fontWeight="600" fontSize={15}>
                            Export Report
                        </Typography>
                        <Typography variant="body2" fontSize={12} sx={{ opacity: 0.9, mt: 0.5 }}>
                            Choose your preferred format
                        </Typography>
                    </Box>
                </Box>
            </Box>

            {/* Format Selection Cards */}
            <DialogContent sx={{ p: 1 }}>
                <Typography variant="subtitle2" fontWeight="600" mb={2} color="black">
                    Select Format
                </Typography>

                <Box sx={{ display: 'grid', gap: 2 }}>
                    {Object.entries(formatConfigs).map(([type, config]) => (
                        <Card
                            key={type}
                            onClick={() => handleCardClick(type as ReportType)}
                            onMouseEnter={() => setHoveredType(type as ReportType)}
                            onMouseLeave={() => setHoveredType(null)}
                            sx={{
                                cursor: 'pointer',
                                border: reportType === type
                                    ? `2px solid ${config.color}`
                                    : '2px solid transparent',
                                background: hoveredType === type
                                    ? config.gradient
                                    : reportType === type
                                        ? config.gradient
                                        : 'white',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                borderRadius: '12px',
                                p: 1.2,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                position: 'relative',
                                overflow: 'hidden',
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: `0 8px 24px rgba(${config.color}, 0.15)`
                                },
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    height: '3px',
                                    background: config.color,
                                    transform: reportType === type ? 'scaleX(1)' : 'scaleX(0)',
                                    transition: 'transform 0.3s ease'
                                }
                            }}
                        >
                            <Box sx={{
                                background: 'rgba(255,255,255,0.8)',
                                borderRadius: '10px',
                                p: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {config.icon}
                            </Box>

                            <Box sx={{ flex: 1 }}>
                                <Typography variant="subtitle1" fontWeight="600">
                                    {type.toUpperCase()}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {type === 'excel' && 'Spreadsheet with formatting & formulas'}
                                    {type === 'csv' && 'Comma-separated values, lightweight'}
                                    {type === 'pdf' && 'Portable Document Format, printable'}
                                </Typography>
                            </Box>

                            <Radio
                                checked={reportType === type}
                                sx={{
                                    color: config.color,
                                    '&.Mui-checked': {
                                        color: config.color,
                                    }
                                }}
                            />
                        </Card>
                    ))}
                </Box>
            </DialogContent>

            {/* Actions */}
            <DialogActions sx={{ p: 2, pt: 1 }}>
                <Button
                    onClick={onClose}
                    startIcon={<Cancel />}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    color="primary"
                    disabled={loading}
                    startIcon={
                        loading ? <CircularProgress size={16} sx={{ color: "white" }} /> : <Download />
                    }
                    onClick={() => onDownload(reportType)}
                    sx={{ borderRadius: '5px', boxShadow: "none" }}
                >
                    {loading ? "Exporting..." : "Download"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const VehicleImagePreviewModal: React.FC<VehicleImagePreviewModalProps> = ({
    open,
    onClose,
    vehicleData
}) => {
    const [zoom, setZoom] = useState<number>(1);
    const [rotation, setRotation] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [imageError, setImageError] = useState<boolean>(false);

    const getVehicleIcon = (type: string) => {
        switch (type) {
            case '4-Wheeler': return <DirectionsCar fontSize="medium" />;
            case 'Heavy Vehicle': return <LocalShipping fontSize="medium" />;
            case '2-Wheeler': return <TwoWheeler fontSize="medium" />;
            case '3-Wheeler': return <ElectricRickshawIcon fontSize="medium" />;
            default: return <DirectionsCar fontSize="medium" />;
        }
    };


    const handleZoomIn = () => {
        setZoom(prev => Math.min(prev + 0.25, 3));
    };

    const handleZoomOut = () => {
        setZoom(prev => Math.max(prev - 0.25, 0.5));
    };

    const handleRotateLeft = () => {
        setRotation(prev => prev - 90);
    };

    const handleRotateRight = () => {
        setRotation(prev => prev + 90);
    };


    const handleDownload = () => {
        if (!vehicleData) return;

        const link = document.createElement('a');
        const imageUrl = `${ImgUrl}${vehicleData.vehicle_image}`;

        link.href = imageUrl;
        link.download = `vehicle_${vehicleData.id}_${new Date(vehicleData.captured_at).toISOString().split('T')[0]}.jpg`;
        link.target = '_blank';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };



    const handleImageLoad = () => {
        setLoading(false);
        setImageError(false);
    };

    const handleImageError = () => {
        setLoading(false);
        setImageError(true);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatTime = (dateString: string) => {
        return new Date(dateString).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    };

    useEffect(() => {
        if (open) {
            setZoom(1);
            setRotation(0);
            setLoading(true);
            setImageError(false);
        }
    }, [open]);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="lg"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '5px',
                    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    maxHeight: '90vh'
                }
            }}
        >
            <DialogTitle sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                color: "white",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 1.5,
                fontSize: "1.2rem"
            }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {vehicleData && getVehicleIcon(vehicleData.vehicle_type)}
                    Vehicle Image Preview
                </Box>
                <IconButton
                    onClick={onClose}
                    size="small"
                    sx={{ color: 'white' }}
                >
                    <Close />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ p: 0 }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, height: '100%' }}>
                    {/* Left side - Image Preview */}
                    <Box sx={{
                        flex: 1,
                        p: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: 400,
                        borderRight: { md: '1px solid rgba(0,0,0,0.08)' },
                    }}>
                        <Box sx={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'start',
                            justifyContent: 'center',
                            position: 'relative'
                        }}>
                            <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5, color: '#0077ff', fontSize: "18px" }}>
                                Frame Image
                            </Typography>
                            {vehicleData && (
                                <>
                                    {/* Image Container */}

                                    <Box sx={{
                                        width: '100%',
                                        maxWidth: 700,
                                        height: 400,
                                        position: 'relative',
                                        overflow: 'hidden',
                                        border: '1px solid rgba(0, 119, 255, 0.2)',
                                        borderRadius: '5px',
                                        backgroundColor: '#f5f5f5',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {loading && (
                                            <CircularProgress
                                                sx={{
                                                    position: 'absolute',
                                                    color: '#0077ff'
                                                }}
                                            />
                                        )}

                                        {imageError ? (
                                            <Box sx={{
                                                textAlign: 'center',
                                                color: 'text.secondary'
                                            }}>
                                                <CameraAlt sx={{ fontSize: 48, opacity: 0.3 }} />
                                                <Typography variant="body2" sx={{ mt: 1 }}>
                                                    Failed to load image
                                                </Typography>
                                            </Box>
                                        ) : (
                                            <Box
                                                component="img"
                                                src={vehicleData?.vehicle_image ? `${ImgUrl}${vehicleData.vehicle_image}` : undefined}
                                                alt="Vehicle Preview"
                                                onLoad={handleImageLoad}
                                                onError={handleImageError}
                                                sx={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'fill',
                                                    transform: `scale(${zoom}) rotate(${rotation}deg)`,
                                                    transition: 'transform 0.3s ease',
                                                    // display: loading ? 'none' : 'block'
                                                }}
                                            />
                                        )}
                                    </Box>

                                    {/* Image Controls */}
                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        sx={{
                                            mt: 2,
                                            flexWrap: 'wrap',
                                            justifyContent: 'center',
                                            gap: 1
                                        }}
                                    >
                                        <Tooltip title="Zoom In">
                                            <IconButton
                                                size="small"
                                                onClick={handleZoomIn}
                                                disabled={zoom >= 3}
                                                sx={{
                                                    border: '1px solid rgba(0, 119, 255, 0.2)',
                                                    borderRadius: '5px'
                                                }}
                                            >
                                                <ZoomIn />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Zoom Out">
                                            <IconButton
                                                size="small"
                                                onClick={handleZoomOut}
                                                disabled={zoom <= 0.5}
                                                sx={{
                                                    border: '1px solid rgba(0, 119, 255, 0.2)',
                                                    borderRadius: '5px'
                                                }}
                                            >
                                                <ZoomOut />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Rotate Left">
                                            <IconButton
                                                size="small"
                                                onClick={handleRotateLeft}
                                                sx={{
                                                    border: '1px solid rgba(0, 119, 255, 0.2)',
                                                    borderRadius: '5px'
                                                }}
                                            >
                                                <RotateLeft />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Rotate Right">
                                            <IconButton
                                                size="small"
                                                onClick={handleRotateRight}
                                                sx={{
                                                    border: '1px solid rgba(0, 119, 255, 0.2)',
                                                    borderRadius: '5px'
                                                }}
                                            >
                                                <RotateRight />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Download Image">
                                            <IconButton
                                                size="small"
                                                onClick={handleDownload}
                                                sx={{
                                                    border: '1px solid rgba(0, 119, 255, 0.2)',
                                                    borderRadius: '5px',
                                                    color: '#0077ff'
                                                }}
                                            >
                                                <Download />
                                            </IconButton>
                                        </Tooltip>
                                    </Stack>

                                    {/* Zoom/Rotation Info */}
                                    {/* <Box sx={{
                                        display: 'flex',
                                        gap: 2,
                                        mt: 1,
                                        fontSize: '0.8rem',
                                        color: 'text.secondary'
                                    }}>
                                        <Typography variant="caption">
                                            Zoom: {zoom.toFixed(2)}x
                                        </Typography>
                                        <Typography variant="caption">
                                            Rotation: {rotation % 360}°
                                        </Typography>
                                    </Box> */}
                                </>
                            )}
                        </Box>
                    </Box>

                    {/* Right side - Vehicle Details */}
                    <Box sx={{
                        flex: 1,
                        p: 1,
                        minWidth: { md: 400 }
                    }}>
                        <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5, color: '#0077ff', fontSize: "18px" }}>
                            Detection Details
                        </Typography>

                        {vehicleData ? (
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 1,
                                    borderRadius: "5px",
                                    bgcolor: "#fff",
                                    height: 400,
                                    border: "2px solid rgba(0,0,0,0.08)",
                                }}
                            >
                                <Box sx={{ flex: 1 }}>
                                    <Box sx={{ mt: 0 }}>
                                        {/* Vehicle Type */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                minHeight: 48,
                                                mb: 1,
                                                p: 1,
                                                background: "rgba(0, 119, 255, 0.05)",
                                                borderRadius: '5px'
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontWeight: 700,
                                                    color: "#0077ff",
                                                    mr: 1,
                                                    fontSize: 16
                                                }}
                                            >
                                                {getVehicleIcon(vehicleData?.vehicle_type)}
                                            </Typography>
                                            <Box
                                                sx={{ flex: 1 }}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontSize: 13,
                                                        fontWeight: '700',
                                                        mb: '2px'
                                                    }} color="text.secondary"
                                                >
                                                    Vehicle Type
                                                </Typography>
                                                {/* <Typography variant="body1" fontWeight={600} fontSize={15}>{currentDetection.vehicle_make} •  {currentDetection.vehicle_model}</Typography> */}
                                                <Typography variant="body1" fontWeight={700} fontSize={13}>
                                                    {vehicleData?.vehicle_type || '--'}
                                                </Typography>
                                            </Box>
                                            {/* <Chip label={currentDetection.vehicle_type} size="small" color="primary" variant="outlined" /> */}
                                        </Box>

                                        {/* Camera Id */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                minHeight: 48,
                                                mb: 1,
                                                p: 1,
                                                background: "rgba(0, 119, 255, 0.05)",
                                                borderRadius: '5px'
                                            }}>
                                            <CameraAlt
                                                sx={{
                                                    color: "#9c27b0",
                                                    mr: 1,
                                                    fontSize: 16
                                                }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontSize: 13,
                                                        fontWeight: '700',
                                                        mb: '2px',
                                                    }} color="text.secondary"
                                                >
                                                    Camera Id
                                                </Typography>
                                                <Typography
                                                    variant="body1"
                                                    fontWeight={700}
                                                    fontSize={13} sx={{ textTransform: "capitalize", }}>
                                                    {vehicleData?.camera?.camera_id || '--'}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        {/* Location */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                minHeight: 48,
                                                mb: 1,
                                                p: 1,
                                                background: "rgba(0, 119, 255, 0.05)",
                                                borderRadius: '5px'
                                            }}
                                        >
                                            <LocationOn
                                                sx={{
                                                    color: "#ff4444",
                                                    mr: 1,
                                                    fontSize: 16
                                                }}
                                            />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontSize: 13,
                                                        fontWeight: '700',
                                                        mb: '2px',
                                                    }} color="text.secondary">
                                                    Camera Location
                                                </Typography>
                                                <Typography variant="body1" fontWeight={700} fontSize={13} sx={{ textTransform: "capitalize", }}> {vehicleData?.camera?.location?.location_name || '--'}</Typography>
                                            </Box>
                                        </Box>
                                        {/* Site */}
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                minHeight: 48,
                                                mb: 1,
                                                p: 1,
                                                background: "rgba(0, 119, 255, 0.05)",
                                                borderRadius: '5px'
                                            }}>
                                            <LocationOn sx={{ color: "#ff4444", mr: 1, fontSize: 16 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontSize: 13,
                                                        fontWeight: '700',
                                                        mb: '2px'
                                                    }} color="text.secondary"
                                                >Camera Site</Typography>
                                                <Typography variant="body1" fontWeight={700} fontSize={13} sx={{ textTransform: "capitalize", }}> {vehicleData?.camera?.site?.site_name || '--'}</Typography>
                                            </Box>
                                        </Box>

                                        {/* Date & Time */}
                                        <Grid container spacing={1}>
                                            <Grid size={{ xs: 12 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        minHeight: 48,
                                                        p: 1,
                                                        background: "rgba(0, 119, 255, 0.05)",
                                                        borderRadius: '5px',
                                                        height: "100%"
                                                    }}>
                                                    <CalendarToday sx={{ color: "#00c853", mr: 1, fontSize: 16 }} />
                                                    <Box>
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                fontSize: 13,
                                                                fontWeight: '700',
                                                                mb: '2px'
                                                            }} color="text.secondary">
                                                            Date
                                                        </Typography>
                                                        <Typography variant="body1" fontWeight={700} fontSize={13}> {formatDate(vehicleData?.captured_at)}</Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                            <Grid size={{ xs: 12 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        minHeight: 48,
                                                        p: 1,
                                                        background: "rgba(0, 119, 255, 0.05)",
                                                        borderRadius: '5px',
                                                        height: "100%"
                                                    }}>
                                                    <AccessTime sx={{ color: "#9c27b0", mr: 1, fontSize: 16 }} />
                                                    <Box>
                                                        <Typography variant="body2" sx={{
                                                            fontSize: 13,
                                                            fontWeight: '700',
                                                            mb: '2px'
                                                        }} color="text.secondary">Time</Typography>
                                                        <Typography variant="body1" fontWeight={700} fontSize={13}> {formatTime(vehicleData?.captured_at)}</Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </Box>
                            </Paper>
                        ) : (
                            <Box sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: 200,
                                color: 'text.secondary'
                            }}>
                                <Typography>
                                    No vehicle data available
                                </Typography>
                            </Box>
                        )}
                    </Box>
                </Box>
            </DialogContent>

            {/* <DialogActions sx={{ p: 2, borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                <Button
                    onClick={onClose}
                    startIcon={<Close />}
                    sx={{ borderRadius: '5px' }}
                >
                    Close
                </Button>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleDownload}
                    startIcon={<Download />}
                    disabled={!vehicleData || imageError}
                    sx={{ borderRadius: '5px', minWidth: 140, boxShadow: 'none' }}
                >
                    Download
                </Button>
            </DialogActions> */}
        </Dialog>
    );
};

