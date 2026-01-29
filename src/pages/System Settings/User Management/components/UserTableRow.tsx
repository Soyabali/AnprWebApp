/** @format */

import React, { useState } from 'react';
import {
    TableRow,
    TableCell,
    Chip,
    Stack,
    IconButton,
    Tooltip,
    Typography,
} from "@mui/material";
import {
    Visibility,
    Edit,
    Delete,
} from "@mui/icons-material";
import { User } from '../Types/user';
import { DeleteConfirmationModal } from '../../../../components/Modals';
import { formatToIST } from '../../../../utils/utils';

interface UserTableRowProps {
    user: User;
    index: number;
    page: number;
    rowsPerPage: number;
    onEditUser: (user: User) => void;
    onViewDetails: (user: User) => void;
    onDelete: (id: string) => void;
}


const UserTableRow: React.FC<UserTableRowProps> = ({
    user,
    index,
    page,
    rowsPerPage,
    onEditUser,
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
            await onDelete(user.id);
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
                title="Delete User"
                message="Are you sure you want to delete this user?"
                itemName={`user-${user.username}`}
                loading={isDeleting}
            />
            <TableRow
                key={user.id}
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
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                             textTransform: "capitalize",
                        }}
                    >{user.username}
                    </Typography>
                </TableCell>
                <TableCell>
                    <Chip
                        label={user.role.name}
                        size="small"
                        sx={{
                            bgcolor: 'rgba(22, 35, 50, 0.1)',
                            fontWeight: 600,
                            color: "#0077ff",
                             textTransform: "capitalize",

                        }}
                    />
                </TableCell>
                <TableCell>
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight:'700',
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}
                    >
                        {formatToIST(user.created_at)}
                    </Typography>
                </TableCell>
                {/* <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>{camera.lastActive}</TableCell> */}
                <TableCell>
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                        <Tooltip title="View Details">
                            <IconButton
                                size="small"
                                color="info"
                                onClick={() => onViewDetails(user)}
                            >
                                <Visibility fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit User">
                            <IconButton
                                size="small"
                                color="warning"
                                onClick={() => onEditUser(user)}
                            >
                                <Edit fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete User">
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

export default React.memo(UserTableRow);