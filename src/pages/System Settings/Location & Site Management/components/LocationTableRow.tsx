/** @format */

import React, { useState } from 'react';
import {
    TableRow,
    TableCell,
    Stack,
    IconButton,
    Tooltip,
    Typography,
} from "@mui/material";
import {
    Edit,
    Delete,
} from "@mui/icons-material";
import { locationdata } from '../types/locationType';
import { DeleteConfirmationModal } from '../../../../components/Modals';
import { formatDateTime } from '../../../../utils/utils';

interface LocationTableRowProps {
    location: locationdata;
    index: number;
    page: number;
    rowsPerPage: number;
    onEditLocation: (location: locationdata) => void;
    onDelete: (id: string) => void;
}


const LocationTableRow: React.FC<LocationTableRowProps> = ({
    location,
    index,
    page,
    rowsPerPage,
    onEditLocation,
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
            await onDelete(location.id);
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
                itemName={`${location.name}`}
                loading={isDeleting}
            />
            <TableRow
                key={location.id}
                hover
                sx={{
                    '&:hover': {
                        backgroundColor: 'rgba(0, 119, 255, 0.02)'
                    }
                }}>
                <TableCell sx={{ fontWeight: 600 }}>
                    {page * rowsPerPage + index + 1}
                </TableCell>
                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight: '700',
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            textTransform: "capitalize",
                        }}
                    >
                        {location.name}
                    </Typography>
                </TableCell>
                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight: '700',
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            textTransform: "capitalize",
                        }}
                    >
                        {location.project_name}
                    </Typography>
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
                        {formatDateTime(location.created_at)}
                    </Typography>
                </TableCell>
                <TableCell>
                    <Stack direction="row" spacing={0.5} justifyContent="center">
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