/** @format */

import React, { useState } from 'react';
import {
    TableRow,
    TableCell,
    Chip,
    Stack,
    IconButton,
    Tooltip,
    Typography,
    Box
} from "@mui/material";
import {
    Visibility,
    PlayArrow,
    Edit,
    Delete,
    Wifi,
    WifiOff,
    LocationOn
} from "@mui/icons-material";
import { Camera } from '../types/camera';
import { getStatusColor } from '../../../../utils/utils';
import { DeleteConfirmationModal } from '../../../../components/Modals';

interface CameraTableRowProps {
    camera: Camera;
    index: number;
    page: number;
    rowsPerPage: number;
    onViewDetails: (camera: Camera) => void;
    onViewVideo: (camera: Camera) => void;
    onEditCamera: (camera: Camera) => void;
    onDelete: (id: string) => void;
}


const CameraTableRow: React.FC<CameraTableRowProps> = ({
    camera,
    index,
    page,
    rowsPerPage,
    onViewDetails,
    onViewVideo,
    onEditCamera,
    onDelete
}) => {

    const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);

    const handleDeleteClick = () => {
        setDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        setIsDeleting(true);
        try {
            await onDelete(camera.camera_id);
        } finally {
            setIsDeleting(false);
            setDeleteModalOpen(false);
        }
    };

    const handleCloseDeleteModal = () => {
        if (!isDeleting) {
            setDeleteModalOpen(false);
        }
    };


    return (
        <>
            <DeleteConfirmationModal
                open={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                title="Delete Camera"
                message="Are you sure you want to delete this camera?"
                itemName={camera.camera_id}
                loading={isDeleting}
            />
            <TableRow
                key={camera.camera_id}
                hover
                sx={{
                    '&:hover': {
                        backgroundColor: 'rgba(0, 119, 255, 0.02)'
                    }
                }}>
                <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                    {page * rowsPerPage + index + 1}
                </TableCell>
                <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                    {camera.camera_id}
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>{camera.site.site_name}</TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff4444' }} />
                        {camera.location.location_name}
                    </Box>
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                    <Typography variant="body2" fontWeight={600} color="#1a237e">
                        {camera.ip_address}
                    </Typography>
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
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
                        }}
                        icon={camera.health_status === "online" ? <Wifi /> : <WifiOff />}
                    />
                </TableCell>
                {/* <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>{camera.lastActive}</TableCell> */}
                <TableCell align="center" sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                        <Tooltip title="View Details">
                            <IconButton
                                size="small"
                                color="info"
                                onClick={() => onViewDetails(camera)}
                            >
                                <Visibility fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Live Feed">
                            <IconButton
                                size="small"
                                color="success"
                                onClick={() => onViewVideo(camera)}
                                disabled={camera.health_status !== "online"}
                            >
                                <PlayArrow fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit Camera">
                            <IconButton
                                size="small"
                                color="warning"
                                onClick={() => onEditCamera(camera)}
                            >
                                <Edit fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Camera">
                            <IconButton
                                size="small"
                                color="error"
                                onClick={handleDeleteClick}
                                sx={{
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 68, 68, 0.1)'
                                    }
                                }}
                            >
                                <Delete fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Stack>
                </TableCell>
            </TableRow>
        </>
    );
};

export default React.memo(CameraTableRow);