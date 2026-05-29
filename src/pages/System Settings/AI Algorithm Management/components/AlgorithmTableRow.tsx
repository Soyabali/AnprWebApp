/** @format */

import React from 'react';
import {
    TableRow,
    TableCell,
    Chip,
    Typography,
    Box,
    Switch,
} from "@mui/material";
import {
    SmartToy,
    DirectionsCar,
    CameraAlt,
    Warning,
    CheckCircle,
    Error,
    Build,
} from "@mui/icons-material";
import { AIAlgorithm, AlgorithmCategory, AlgorithmStatus } from '../types/algorithmTypes';

interface AlgorithmTableRowProps {
    algorithm: AIAlgorithm;
    index: number;
    page: number;
    rowsPerPage: number;
    onToggleStatus: (algorithm: AIAlgorithm) => void;
    onConfigure: (algorithm: AIAlgorithm) => void;
    toggleLoading: boolean;
}

const getCategoryIcon = (category: AlgorithmCategory) => {
    switch (category) {
        case "anpr":
            return <CameraAlt sx={{ fontSize: 18, color: "#0077ff" }} />;
        case "violation":
            return <Warning sx={{ fontSize: 18, color: "#ff9800" }} />;
        case "classification":
            return <DirectionsCar sx={{ fontSize: 18, color: "#4caf50" }} />;
        default:
            return <SmartToy sx={{ fontSize: 18, color: "#9c27b0" }} />;
    }
};

const getCategoryLabel = (category: AlgorithmCategory): string => {
    switch (category) {
        case "anpr":
            return "Number Plate Recognition";
        case "violation":
            return "Violation Detection";
        case "classification":
            return "Vehicle Classification";
        default:
            return category;
    }
};

const getCategoryColor = (category: AlgorithmCategory): string => {
    switch (category) {
        case "anpr":
            return "#0077ff";
        case "violation":
            return "#ff9800";
        case "classification":
            return "#4caf50";
        default:
            return "#9c27b0";
    }
};

const getStatusColor = (status: AlgorithmStatus): string => {
    switch (status) {
        case "active":
            return "#4caf50";
        case "inactive":
            return "#9e9e9e";
        case "maintenance":
            return "#ff9800";
        default:
            return "#9e9e9e";
    }
};

const getStatusIcon = (status: AlgorithmStatus) => {
    switch (status) {
        case "active":
            return <CheckCircle sx={{ fontSize: 14 }} />;
        case "inactive":
            return <Error sx={{ fontSize: 14 }} />;
        case "maintenance":
            return <Build sx={{ fontSize: 14 }} />;
        default:
            return <Error sx={{ fontSize: 14 }} />;
    }
};

const AlgorithmTableRow: React.FC<AlgorithmTableRowProps> = ({
    algorithm,
    index,
    page,
    rowsPerPage,
    onToggleStatus,
    toggleLoading,
}) => {
    return (
        <TableRow
            key={algorithm.algorithm_id}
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

            <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                        sx={{
                            width: 36,
                            height: 36,
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: `${getCategoryColor(algorithm.category)}15`,
                        }}
                    >
                        {getCategoryIcon(algorithm.category)}
                    </Box>
                    <Box>
                        <Typography
                            sx={{
                                fontSize: 13,
                                fontWeight: 600,
                                color: "text.primary",
                            }}
                        >
                            {algorithm.name}
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: 11,
                                color: "text.secondary",
                            }}
                        >
                            v{algorithm.version}
                        </Typography>
                    </Box>
                </Box>
            </TableCell>

            <TableCell>
                <Chip
                    label={getCategoryLabel(algorithm.category)}
                    size="small"
                    sx={{
                        bgcolor: `${getCategoryColor(algorithm.category)}15`,
                        color: getCategoryColor(algorithm.category),
                        fontWeight: 500,
                        fontSize: 11,
                        border: `1px solid ${getCategoryColor(algorithm.category)}30`,
                    }}
                />
            </TableCell>


            <TableCell>
                <Chip
                    label={algorithm.status}
                    size="small"
                    icon={getStatusIcon(algorithm.status)}
                    sx={{
                        bgcolor: getStatusColor(algorithm.status),
                        color: "#fff",
                        fontWeight: 500,
                        fontSize: 11,
                        textTransform: "capitalize",
                        "& .MuiChip-icon": {
                            color: "#fff",
                        },
                    }}
                />
            </TableCell>

            <TableCell align="center">
                <Switch
                    checked={algorithm.is_enabled}
                    onChange={() => onToggleStatus(algorithm)}
                    disabled={toggleLoading || algorithm.status === "maintenance"}
                    size="small"
                    sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#4caf50',
                        },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#4caf50',
                        },
                    }}
                />
            </TableCell>

        </TableRow>
    );
};

export default AlgorithmTableRow;
