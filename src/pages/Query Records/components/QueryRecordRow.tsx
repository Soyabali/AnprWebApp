/** @format */

import React from 'react';
import {
    TableRow,
    TableCell,
    Box,
    Typography,
    Avatar
} from "@mui/material";
import {
    CalendarToday,
    AccessTime,
    LocationOn,
    DirectionsCar,
    LocalShipping,
    TwoWheeler,
} from "@mui/icons-material";
import { QueryRecord } from '../types/queryRecords';

import ElectricRickshawIcon from '@mui/icons-material/ElectricRickshaw';
import { formatDate, formatTime } from '../../../utils/utils';
import { ImgUrl } from '../../../components/BaseURl/BaseUrl';

interface QueryRecordRowProps {
    record: QueryRecord;
    index: number;
    page: number;
    rowsPerPage: number;
    onViewDetails: (record: QueryRecord) => void;
}

const getVehicleIcon = (type: string) => {
    switch (type) {
        case 'four-wheeler': return <DirectionsCar fontSize="small" />;
        case 'heavy_vehicle': return <LocalShipping fontSize="small" />;
        case 'two-wheeler': return <TwoWheeler fontSize="small" />;
        case 'three-wheeler': return <ElectricRickshawIcon fontSize="small" />;
        default: return <DirectionsCar fontSize="small" />;
    }
};


const QueryRecordRow: React.FC<QueryRecordRowProps> = ({
    record,
    index,
    page,
    rowsPerPage,
    onViewDetails
}) => {
    return (
        <TableRow
            key={record.id}
            hover
            sx={{
                '&:hover': {
                    backgroundColor: 'rgba(0, 119, 255, 0.02)'
                }
            }}
        >
            <TableCell sx={{ fontWeight: 600 }}>
                {page * rowsPerPage + index + 1}
            </TableCell>
            <TableCell
                sx={{
                    cursor: "pointer",
                    "&:hover .reg": { textDecoration: "underline" },
                }}
                onClick={() => onViewDetails(record)}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar
                        sx={{
                            bgcolor: `#0077ff15`,
                            color: "#0077ff",
                            width: 25,
                            height: 25,
                        }}
                    >
                        {getVehicleIcon(record?.vehicle_type)}
                    </Avatar>
                    <Typography className="reg"
                        sx={{
                            fontSize: 12,
                            fontWeight: 600,
                            color: "#1a237e",
                            letterSpacing: 0.3,
                        }}>
                        {record?.registration_number || '--'}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ width: "200px" }}>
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
                        }}
                    />
                </Box>
            </TableCell>

            {/* <TableCell>
                <Box
                    sx={{
                        width: '100%',
                        height: { xs: 36, sm: 36 },
                        borderRadius: 0,
                        overflow: "hidden",
                        border: '1px solid rgba(0, 119, 255, 0.2)',
                        bgcolor: "#fafafa",
                    }}
                >
                    <Box
                        component="img"
                        src={`${ImgUrl}${record.vehicle_image}`}
                        alt="vehicle image"
                        sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "fill",
                            objectPosition: "center"
                        }}
                    />
                </Box>
            </TableCell> */}

            <TableCell>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 12, color: "text.secondary" }} />
                        <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                            {formatDate(record?.captured_at || '--')}
                        </Typography>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <AccessTime sx={{ fontSize: 11, color: "text.secondary" }} />
                        <Typography sx={{ fontSize: 11, color: "text.secondary" }}>
                            {formatTime(record?.captured_at || '--')}
                        </Typography>
                    </Box>
                </Box>
            </TableCell>
            <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocationOn sx={{ fontSize: 12, mr: 0.5, color: '#ff4444' }} />
                    <Typography variant="body2" fontWeight={500}>
                        {record?.camera?.location?.location_name || '--'}
                    </Typography>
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
                    {record?.camera?.site?.site_name || '--'}
                </Typography>
            </TableCell>
            <TableCell>
                <Typography
                    sx={{
                        fontSize: 13,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        fontWeight: 600,
                    }}
                >
                    {record?.camera?.camera_id || '--'}
                </Typography>
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap" }}>
                {record?.vehicle_type
                    ?.replace("-", " ")
                    ?.replace(/\b\w/g, char => char.toUpperCase()) || '--'}
            </TableCell>
        </TableRow>
    );
};

export default React.memo(QueryRecordRow);