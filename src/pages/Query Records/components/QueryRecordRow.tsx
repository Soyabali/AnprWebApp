/** @format */

import React from 'react';
import {
    TableRow,
    TableCell,
    Box,
    Typography,
    IconButton
} from "@mui/material";
import {
    Visibility,
    CalendarToday,
    AccessTime,
    LocationOn,
    CameraAlt,
    DirectionsCar
} from "@mui/icons-material";
import { QueryRecord } from '../types/queryRecords';

interface QueryRecordRowProps {
    record: QueryRecord;
    index: number;
    page: number;
    rowsPerPage: number;
    onViewDetails: (record: QueryRecord) => void;
}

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

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <Typography variant="body2" fontWeight={600} color="#1a237e">
                    {record.registrationNumber}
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
                        src={record.licensePlateImage}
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
                        src={record.vehicleImage}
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
                            {record.date}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTime sx={{ fontSize: 12, mr: 0.5, color: '#666' }} />
                        <Typography variant="body2" color="text.secondary">
                            {record.time}
                        </Typography>
                    </Box>
                </Box>
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff4444' }} />
                    <Typography variant="body2" fontWeight={500}>
                        {record.siteName}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <Box sx={{ display: '-flex', alignItems: 'center' }}>
                    <CameraAlt sx={{ fontSize: 14, mr: 0.5, color: '#9c27b0' }} />
                    <Typography variant="body2">
                        {record.cameraLocation}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <DirectionsCar sx={{ fontSize: 14, mr: 0.5, color: '#00c853' }} />
                    <Typography variant="body2">
                        {record.vehicleType}
                    </Typography>
                </Box>
            </TableCell>

            <TableCell align="center" sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                <IconButton
                    size="small"
                    color="primary"
                    title="View Details"
                    onClick={() => onViewDetails(record)}
                    sx={{
                        background: "rgba(0, 119, 255, 0.1)",
                        '&:hover': {
                            background: "rgba(0, 119, 255, 0.2)"
                        }
                    }}
                >
                    <Visibility fontSize="small" />
                </IconButton>
            </TableCell>
        </TableRow>
    );
};

export default React.memo(QueryRecordRow);