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
import { projectdata } from '../types/ProjectType';
import { formatDateTime } from '../../../../utils/utils';
import { DeleteConfirmationModal } from '../../../../components/Modals';

interface ProjectTableRowProps {
    project: projectdata;
    index: number;
    page: number;
    rowsPerPage: number;
    onEditProject: (project: projectdata) => void;
    onDelete: (id: string) => void;
}


const ProjectTableRow: React.FC<ProjectTableRowProps> = ({
    project,
    index,
    page,
    rowsPerPage,
    onEditProject,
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
            await onDelete(project.id);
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
                title="Delete Project"
                message="Are you sure you want to delete this project?"
                itemName={`${project.name}`}
                loading={isDeleting}
            />
            <TableRow
                key={project.id}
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
                        {project.name}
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
                        {formatDateTime(project.created_at)}
                    </Typography>
                </TableCell>
                <TableCell>
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                        <Tooltip title="Edit Project">
                            <IconButton
                                size="small"
                                color="warning"
                                onClick={() => onEditProject(project)}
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

export default React.memo(ProjectTableRow);