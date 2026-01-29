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
import { SiteLocationdata } from '../types/locationType';
import { DeleteConfirmationModal } from '../../../../components/Modals';
import { formatDateTime } from '../../../../utils/utils';

interface LocationTableRowProps {
    site: SiteLocationdata;
    index: number;
    page: number;
    rowsPerPage: number;
    onEditSite: (site: SiteLocationdata) => void;
    onDelete: (id: string) => void;
}


const SiteTableRow: React.FC<LocationTableRowProps> = ({
    site,
    index,
    page,
    rowsPerPage,
    onEditSite,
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
            await onDelete(site.site.site_id);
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
                title="Delete Site"
                message="Are you sure you want to delete this site?"
                itemName={`Site-${site?.site?.site_name}`}
                loading={isDeleting}
            />
            <TableRow
                key={site?.site?.site_id}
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
                    >
                        {site?.site?.site_name}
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
                        {site?.location?.location_name}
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
                        {formatDateTime(site?.created_at)}
                    </Typography>
                </TableCell>
                <TableCell>
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                        <Tooltip title="Edit Site">
                            <IconButton
                                size="small"
                                color="warning"
                                onClick={() => onEditSite(site)}
                            >
                                <Edit fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Site">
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

export default React.memo(SiteTableRow);