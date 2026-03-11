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
import { ImgUrl } from '../../../components/BaseURl/BaseUrl';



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
            <TableCell sx={{ fontWeight: 600 }}>
                {page * rowsPerPage + index + 1}
            </TableCell>

            <TableCell>
                <Typography variant="body2" fontWeight={600} color="#1a237e">
                    {record?.registration_number || "--"}
                </Typography>
            </TableCell>

            <TableCell>
                <Box
                    sx={{
                        width: "100%",
                        height: 36,
                        borderRadius: 0,
                        overflow: "hidden",
                        border: "1px solid rgba(0,0,0,0.1)",
                        bgcolor: "#fafafa",
                    }}
                >
                    <Box
                        component="img"
                        src={record?.license_plate_image ? `${ImgUrl}${record.license_plate_image}` : undefined}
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

            <TableCell>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 12, color: "text.secondary" }} />
                        <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                            {formatDate(record?.captured_at || "--")}
                        </Typography>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <AccessTime sx={{ fontSize: 11, color: "text.secondary" }} />
                        <Typography sx={{ fontSize: 11, color: "text.secondary" }}>
                            {formatTime(record?.captured_at || "--")}
                        </Typography>
                    </Box>
                </Box>
            </TableCell>

            <TableCell>
                <Typography
                    sx={{
                        fontSize: 13,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                    }}
                >
                    {record?.camera?.site?.site_name || "--"}
                </Typography>
            </TableCell>

            <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocationOn sx={{ fontSize: 12, mr: 0.5, color: '#ff4444' }} />
                    <Typography variant="body2" fontWeight={500}>
                        {record?.camera?.location?.location_name || "--"}
                    </Typography>
                </Box>
            </TableCell>
        </TableRow>
    );
};

export default React.memo(VehicleDetailsRow);