/** @format */

import {
    TableRow,
    TableCell,
    Chip,
    Box,
    IconButton,
    Tooltip,
    Typography,
    CircularProgress,
} from "@mui/material";
import {
    Visibility,
    Edit,
    Delete,
    NotificationsActive,
    NotificationsOff,
} from "@mui/icons-material";
import { STATUS_OPTIONS } from "../data/hotlistData";
import { HotlistVehicleRecord } from "../Types/hotlist";
import { useState } from "react";
import { DeleteConfirmationModal } from "../../../../components/Modals";

interface HotlistTableRowProps {
    index: number;
    page: number;
    rowsPerPage: number;
    vehicle: HotlistVehicleRecord;
    onViewDetails: (vehicle: HotlistVehicleRecord) => void;
    onEditVehicle: (vehicle: HotlistVehicleRecord) => void;
    onToggle: (id: string, enabled: boolean) => void;
    onDelete: (id: string) => void;
    toggleLoadingId: string
}

const HotlistTableRow = ({
    index,
    page,
    rowsPerPage,
    vehicle,
    onViewDetails,
    onEditVehicle,
    onDelete,
    onToggle,
    toggleLoadingId
}: HotlistTableRowProps) => {


    const serialNumber = page * rowsPerPage + index + 1;
    const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);


    const getStatusInfo = (status: string) => {
        return STATUS_OPTIONS.find(s => s.value === status) || { label: status, color: '#9e9e9e' };
    };

    const statusInfo = getStatusInfo(vehicle.status);


    const handleDeleteClick = () => {
        setDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        setIsDeleting(true);
        try {
            await onDelete(vehicle.id);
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
                itemName={`Hotlist Vehicle-${vehicle.registration_number}`}
                loading={isDeleting}
            />
            <TableRow
                hover
                sx={{
                    '&:hover': {
                        backgroundColor: 'rgba(0, 119, 255, 0.02)'
                    }
                }}
            >
                <TableCell sx={{ fontWeight: 600 }}>
                    {serialNumber}
                </TableCell>

                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight: "600",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}
                    >
                        {vehicle.registration_number}
                    </Typography>
                </TableCell>

                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            textTransform: "capitalize"
                        }}
                    >
                        {vehicle?.vehicle_type
                            ?.replace("-", " ")
                            ?.replace(/\b\w/g, char => char.toUpperCase())}
                    </Typography>
                </TableCell>

                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}
                    >
                        {vehicle.last_seen || '-'}
                    </Typography>
                </TableCell>

                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            textTransform: "capitalize",
                        }}
                    >
                        {vehicle.last_seen_location || '-'}
                    </Typography>
                </TableCell>

                <TableCell>
                    <Box>
                        <Typography variant="body2" noWrap>
                            {vehicle.reason}
                        </Typography>
                    </Box>
                </TableCell>

                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight: '700',
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}
                    >
                        {vehicle.added_date}
                    </Typography>
                </TableCell>

                <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Chip
                            label={statusInfo.label}
                            size="small"
                            sx={{
                                background: `${statusInfo.color}20`,
                                color: statusInfo.color,
                                fontWeight: 600,
                                border: `1px solid ${statusInfo.color}40`,
                            }}
                        />
                    </Box>
                </TableCell>

                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight: '700',
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}
                    >
                        {vehicle.detections_count}
                    </Typography>
                </TableCell>

                <TableCell>
                    <Box sx={{ display: "flex", justifyContent: "center", gap: 0.5 }}>
                        <Tooltip title="View Details">
                            <IconButton
                                size="small"
                                onClick={() => onViewDetails(vehicle)}
                                sx={{
                                    color: "#0077ff",
                                    "&:hover": { background: "rgba(0, 119, 255, 0.1)" },
                                }}
                            >
                                <Visibility fontSize="small" />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Edit Vehicle">
                            <IconButton
                                size="small"
                                onClick={() => onEditVehicle(vehicle)}
                            >
                                <Edit fontSize="small" />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title={vehicle.alert_enabled ? "Alerts Enabled" : "Alerts Disabled"}>
                            <IconButton
                                size="small"
                                disabled={toggleLoadingId === vehicle.id}
                                sx={{
                                    color: vehicle.alert_enabled ? "#4caf50" : "#9e9e9e",
                                    "&:hover": { background: "rgba(0, 0, 0, 0.04)" },
                                }}
                                onClick={() =>
                                    onToggle(vehicle.id, !vehicle.alert_enabled)
                                }
                            >
                                {toggleLoadingId === vehicle.id ? (
                                    <CircularProgress size={16} thickness={5} />
                                ) : vehicle.alert_enabled ? (
                                    <NotificationsActive fontSize="small" />
                                ) : (
                                    <NotificationsOff fontSize="small" />
                                )}
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete">
                            <IconButton
                                size="small"
                                onClick={handleDeleteClick}
                                color="error"
                                sx={{
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 68, 68, 0.1)'
                                    }
                                }}
                            >
                                <Delete fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Box>
                </TableCell>
            </TableRow >
        </>
    );
};

export default HotlistTableRow;