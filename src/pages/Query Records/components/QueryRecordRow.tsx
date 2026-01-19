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

interface QueryRecordRowProps {
    record: QueryRecord;
    index: number;
    page: number;
    rowsPerPage: number;
    onViewDetails: (record: QueryRecord) => void;
}

const getVehicleIcon = (type: string) => {
    switch (type) {
        case '4-Wheeler': return <DirectionsCar fontSize="small" />;
        case 'Heavy Vehicle': return <LocalShipping fontSize="small" />;
        case '2-Wheeler': return <TwoWheeler fontSize="small" />;
        case '3-Wheeler': return <ElectricRickshawIcon fontSize="small" />;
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
            <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                {page * rowsPerPage + index + 1}
            </TableCell>
            <TableCell
                sx={{
                    whiteSpace: "nowrap",
                    p: 1.5,
                    cursor: 'pointer',
                    ":hover": { textDecoration: 'underline' },
                }}
                onClick={() => onViewDetails(record)}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar
                        sx={{
                            bgcolor: `#0077ff15`,
                            color: "#0077ff",
                            width: 40,
                            height: 40,
                        }}
                    >
                        {getVehicleIcon(record.vehicle_type)}
                    </Avatar>
                    <Typography variant="body2" fontWeight={700}
                        sx={{
                            color: "#1a237e",
                            letterSpacing: 0.5
                        }}>
                        {record.registration_number}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ p: 1.5, display:'flex', alignItems:"center", justifyContent:"center"}}>
                <Box
                    sx={{
                        width: '210px',
                        height: { xs: 36, sm: 50 },
                        borderRadius: 0,
                        overflow: "hidden",
                        position: "relative",
                        border: '1px solid rgba(0, 119, 255, 0.2)',
                    }}
                >
                    <Box
                        component="img"
                        src={`http://192.168.5.101:8001/${record.license_plate_image}`}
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
                        src={`http://192.168.5.101:8001/${record.vehicle_image}`}
                        alt="vehicle image"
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
                            {formatDate(record.captured_at)}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTime sx={{ fontSize: 12, mr: 0.5, color: '#666' }} />
                        <Typography variant="body2" color="text.secondary">
                            {formatTime(record.captured_at)}
                        </Typography>
                    </Box>
                </Box>
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                {record.camera.site.site_name}
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <Box sx={{ display: '-flex', alignItems: 'center' }}>
                    <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff4444' }} />
                    <Typography variant="body2">
                        {record.camera.location.location_name}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                {record.vehicle_type}
            </TableCell>
        </TableRow>
    );
};

export default React.memo(QueryRecordRow);