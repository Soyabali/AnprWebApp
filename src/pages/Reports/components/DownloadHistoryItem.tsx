/** @format */

import React, { useState } from 'react';
import {
    TableRow,
    TableCell,
    Box,
    Typography,
    Chip,
    LinearProgress,
    Stack,
    IconButton,
    Tooltip
} from "@mui/material";
import {
    TableChart,
    PictureAsPdf,
    Description,
    CheckCircle,
    Pending,
    Error,
    GetApp,
    Delete
} from "@mui/icons-material";
import { DownloadHistory } from '../Types/types';
import { STATUS_CONFIG } from '../constants/constants';
import { DeleteConfirmationModal } from '../../../components/Modals';

interface DownloadHistoryItemProps {
    item: DownloadHistory;
    onDownload: (item: DownloadHistory) => void;
    onDelete: (id: string) => void;
}

const DownloadHistoryItem: React.FC<DownloadHistoryItemProps> = ({ item, onDownload, onDelete }) => {
    const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);


    const getFileTypeIcon = (type: DownloadHistory['fileType']) => {
        switch (type) {
            case 'Excel': return <TableChart fontSize="small" />;
            case 'PDF': return <PictureAsPdf fontSize="small" />;
            case 'CSV': return <Description fontSize="small" />;
        }
    };

    const getStatusIcon = (status: DownloadHistory['status']) => {
        const IconComponent = STATUS_CONFIG[status].icon === 'CheckCircle' ? CheckCircle :
            STATUS_CONFIG[status].icon === 'Error' ? Error : Pending;
        return <IconComponent fontSize="small" />;
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleDeleteClick = () => {
        setDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        setIsDeleting(true);
        try {
            await onDelete(item.id);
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
                title="Delete Download History"
                message="Are you sure you want to delete this download history?"
                itemName={item.fileName}
                loading={isDeleting}
            />
            <TableRow hover sx={{ opacity: item.status === 'Processing' ? 0.8 : 1 }}>
                <TableCell>
                    <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                            {getFileTypeIcon(item.fileType)}
                            <Typography variant="body2" fontWeight={500} noWrap>
                                {item.fileName}
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                            <Chip
                                label={item.fileType}
                                size="small"
                                variant="outlined"
                                icon={getStatusIcon(item.status)}
                            />
                            <Chip
                                label={item.status}
                                size="small"
                                color={STATUS_CONFIG[item.status].color as any}
                                variant="outlined"
                            />
                            {item.size && (
                                <Typography variant="caption" color="text.secondary">
                                    {item.size}
                                </Typography>
                            )}
                        </Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                            {formatDate(item.generatedAt)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                            {item.recordCount} records
                        </Typography>
                        {item.status === 'Processing' && item.progress !== undefined && (
                            <Box sx={{ mt: 1 }}>
                                <LinearProgress
                                    variant="determinate"
                                    value={item.progress}
                                    sx={{ height: 6, borderRadius: 3 }}
                                />
                                <Typography variant="caption" color="text.secondary">
                                    {item.progress}% complete
                                </Typography>
                            </Box>
                        )}
                    </Box>
                </TableCell>
                <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                        {item.status === 'Completed' && (
                            <Tooltip title="Download">
                                <IconButton
                                    size="small"
                                    color="primary"
                                    onClick={() => onDownload(item)}
                                    disabled={item.status !== 'Completed'}
                                >
                                    <GetApp fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        <Tooltip title="Delete">
                            <IconButton
                                size="small"
                                color="error"
                                onClick={handleDeleteClick}
                                disabled={item.status === 'Processing'}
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

export default React.memo(DownloadHistoryItem);