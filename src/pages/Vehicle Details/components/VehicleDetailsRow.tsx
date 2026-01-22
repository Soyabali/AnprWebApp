/** @format */

import React from 'react';
import {
    TableRow,
    TableCell,
    Box,
    Typography,
} from "@mui/material";
import {
    CalendarToday,
    AccessTime,
    LocationOn,
} from "@mui/icons-material";
import { formatDate, formatTime } from '../../../utils/utils';
import { VehicleDetailsRowProps } from '../types/vehicleDetailsType';



const VehicleDetailsRow: React.FC<VehicleDetailsRowProps> = ({
    record,
    index,
    page,
    rowsPerPage,
    selected,
    onSelect,
}) => {
    return (
        <TableRow
            key={record.id}
            hover
            onClick={onSelect}
            sx={{
                cursor: "pointer",
                backgroundColor: selected
                    ? "rgba(0, 119, 255, 0.12)"
                    : "transparent",
                borderLeft: selected
                    ? "4px solid #0077ff"
                    : "4px solid transparent",
                transition: "all 0.2s ease",
                "&:hover": {
                    backgroundColor: selected
                        ? "rgba(0, 119, 255, 0.18)"
                        : "rgba(0, 119, 255, 0.04)",
                },
            }}
        >
            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                {page * rowsPerPage + index + 1}
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <Typography variant="body2" fontWeight={600} color="#1a237e">
                    {record?.registration_number}
                </Typography>
            </TableCell>

            <TableCell sx={{ p: 1.5 }}>
                <Box
                    sx={{
                        width: '100%',
                        height: { xs: 36, sm: 50 },
                        borderRadius: 0,
                        overflow: "hidden",
                        position: "relative",
                        border: '1px solid rgba(0, 119, 255, 0.2)',
                    }}
                >
                    <Box
                        component="img"
                        src={`http://192.168.5.101:8001/${record?.license_plate_image}`}
                        alt="License Plate"
                        sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "fill",
                            objectPosition: "center"
                        }}
                    />
                </Box>
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 12, mr: 0.5, color: '#666' }} />
                        <Typography variant="body2" fontWeight={500}>
                            {formatDate(record?.captured_at)}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTime sx={{ fontSize: 12, mr: 0.5, color: '#666' }} />
                        <Typography variant="body2" color="text.secondary">
                            {formatTime(record?.captured_at)}
                        </Typography>
                    </Box>
                </Box>
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                {record?.camera?.site?.site_name}
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <Box sx={{ display: '-flex', alignItems: 'center' }}>
                    <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff4444' }} />
                    <Typography variant="body2">
                        {record?.camera?.location?.location_name}
                    </Typography>
                </Box>
            </TableCell>


        </TableRow>
    );
};

export default React.memo(VehicleDetailsRow);