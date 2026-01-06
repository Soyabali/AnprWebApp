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
    Edit,
    Delete,
} from "@mui/icons-material";
import { UserRole } from '../Types/user';
import { DeleteConfirmationModal } from '../../../../components/Modals';
import { formatDateTime } from '../../../../utils/utils';

interface UserTableRowProps {
    userRole: UserRole;
    index: number;
    page: number;
    rowsPerPage: number;
    onEditUser: (userrole: UserRole) => void;
    onDelete: (id: number) => void;
}


const UserRoleTableRow: React.FC<UserTableRowProps> = ({
    userRole,
    index,
    page,
    rowsPerPage,
    onEditUser,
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
            await onDelete(userRole.id);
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
                title="Delete User Role"
                message="Are you sure you want to delete this user Role?"
                // itemName={userRole.id}
                loading={isDeleting}
            />
            <TableRow
                key={userRole.id}
                hover
                sx={{
                    '&:hover': {
                        backgroundColor: 'rgba(0, 119, 255, 0.02)'
                    }
                }}>
                <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                    {page * rowsPerPage + index + 1}
                </TableCell>
                {/* <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>
                    role-{userRole.id}
                </TableCell> */}
                <TableCell sx={{ whiteSpace: "nowrap", p: 1.5 }}>{userRole.name}</TableCell>
                <TableCell sx={{ p: 1.5 }}>
                    <ul style={{ margin: 0, paddingLeft: 16 }}>
                        {userRole.permissions?.map((permission) => (
                            <li key={permission}>{permission}</li>
                        ))}
                    </ul>
                </TableCell>


                <TableCell align="center" sx={{ whiteSpace: "nowrap", p: 1.5 }}>
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                        {/* <Tooltip title="View Details">
                            <IconButton
                                size="small"
                                color="info"
                                onClick={() => onViewDetails(userRole)}
                            >
                                <Visibility fontSize="small" />
                            </IconButton>
                        </Tooltip> */}
                        <Tooltip title="Edit User Role">
                            <IconButton
                                size="small"
                                color="warning"
                                onClick={() => onEditUser(userRole)}
                            >
                                <Edit fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete User Role">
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

export default React.memo(UserRoleTableRow);