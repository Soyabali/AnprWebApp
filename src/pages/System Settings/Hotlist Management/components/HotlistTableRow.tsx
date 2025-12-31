/** @format */

import {
    TableRow,
    TableCell,
    Chip,
    Box,
    IconButton,
    Tooltip,
    Typography,
} from "@mui/material";
import {
    Visibility,
    Edit,
    Delete,
    NotificationsActive,
    NotificationsOff,
} from "@mui/icons-material";
import { HotlistVehicle } from "../Types/hotlist";
import { STATUS_OPTIONS } from "../data/hotlistData";

interface HotlistTableRowProps {
    index: number;
    page: number;
    rowsPerPage: number;
    vehicle: HotlistVehicle;
    onViewDetails: (vehicle: HotlistVehicle) => void;
    onEditVehicle: (vehicle: HotlistVehicle) => void;
    onDelete: (id: number) => void;
}

const HotlistTableRow = ({
    index,
    page,
    rowsPerPage,
    vehicle,
    onViewDetails,
    onEditVehicle,
    onDelete,
}: HotlistTableRowProps) => {
    const serialNumber = page * rowsPerPage + index + 1;


    const getStatusInfo = (status: string) => {
        return STATUS_OPTIONS.find(s => s.value === status) || { label: status, color: '#9e9e9e' };
    };

    const statusInfo = getStatusInfo(vehicle.status);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return 'No expiry';
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <TableRow
            hover
            sx={{
                '&:hover': {
                    backgroundColor: 'rgba(0, 119, 255, 0.02)'
                }
            }}
        >
            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                {serialNumber}
            </TableCell>

            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                UP 80 HW 4424
            </TableCell>


            <TableCell sx={{ p: 1.5 }}>
                <Box>
                    <Typography variant="body2" noWrap>
                        {vehicle.vehicle_type}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ p: 1.5 }}>
                <Box>
                    <Typography variant="body2" noWrap>
                        {vehicle.last_seen}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ p: 1.5 }}>
                <Box>
                    <Typography variant="body2" noWrap>
                        {vehicle.last_seen_location}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ p: 1.5 }}>
                <Box>
                    <Typography variant="body2" noWrap>
                        {vehicle.reason}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ p: 1.5 }}>
                <Typography variant="body2">
                    {formatDate(vehicle.added_date)}
                </Typography>
            </TableCell>
            <TableCell sx={{ p: 1.5 }}>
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



            <TableCell sx={{ p: 1.5 }}>
                <Typography variant="body2" align="center">
                    {vehicle.detection_count}
                </Typography>
            </TableCell>

            <TableCell align="center" sx={{ p: 1.5 }}>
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

                    <Tooltip title={vehicle.is_alert_enabled ? "Alerts Enabled" : "Alerts Disabled"}>
                        <IconButton
                            size="small"
                            sx={{
                                color: vehicle.is_alert_enabled ? "#4caf50" : "#9e9e9e",
                                "&:hover": { background: "rgba(0, 0, 0, 0.04)" },
                            }}
                        >
                            {vehicle.is_alert_enabled ? (
                                <NotificationsActive fontSize="small" />
                            ) : (
                                <NotificationsOff fontSize="small" />
                            )}
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete">
                        <IconButton
                            size="small"
                            onClick={() => onDelete(vehicle.id)}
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
        </TableRow>
    );
};

export default HotlistTableRow;