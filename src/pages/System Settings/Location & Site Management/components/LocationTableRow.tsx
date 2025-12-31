/** @format */

import React, { useState } from 'react';
import {
    TableRow,
    TableCell,
    Stack,
    IconButton,
    Tooltip,
} from "@mui/material";
import {
    Visibility,
    Edit,
    Delete,
} from "@mui/icons-material";
import { LocationResponse } from '../types/locationType';
import { DeleteConfirmationModal } from '../../../../components/Modals';

interface LocationTableRowProps {
    location: LocationResponse;
    index: number;
    page: number;
    rowsPerPage: number;
    onEditLocation: (location: LocationResponse) => void;
    onViewDetails: (location: LocationResponse) => void;
    onDelete: (id: number) => void;
}


const LocationTableRow: React.FC<LocationTableRowProps> = ({
    location,
    index,
    page,
    rowsPerPage,
    onEditLocation,
    onViewDetails,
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
            await onDelete(location.location.location_id);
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
                title="Delete Location"
                message="Are you sure you want to delete this location?"
                itemName={`${location.location.location_id}`}
                loading={isDeleting}
            />
            <TableRow
                key={location.location.location_id}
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
                    {location.location.location_id}
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>{location.location.location_name}</TableCell>
                {/* <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>{camera.lastActive}</TableCell> */}
                <TableCell align="center" sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                        <Tooltip title="View Details">
                            <IconButton
                                size="small"
                                color="info"
                                onClick={() => onViewDetails(location)}
                            >
                                <Visibility fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit Location">
                            <IconButton
                                size="small"
                                color="warning"
                                onClick={() => onEditLocation(location)}
                            >
                                <Edit fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Location">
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

export default React.memo(LocationTableRow);