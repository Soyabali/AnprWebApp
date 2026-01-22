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
    Tooltip,
    CircularProgress
} from "@mui/material";
import {
    TableChart,
    PictureAsPdf,
    Description,
    // CheckCircle,
    // Pending,
    // Error,
    GetApp,
    Delete
} from "@mui/icons-material";
import { ReportHistoryRecord } from '../Types/types';
// import { STATUS_CONFIG } from '../constants/constants';
import { DeleteConfirmationModal } from '../../../components/Modals';

interface DownloadHistoryItemProps {
    item: ReportHistoryRecord;
    onDownload: (id: string) => void;
    onDelete: (id: string) => void;
    downloadingId: string | null;
}

const DownloadHistoryItem: React.FC<DownloadHistoryItemProps> = ({ item, onDownload, onDelete, downloadingId }) => {
    const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);


    const getFileTypeIcon = (type: ReportHistoryRecord['file_type']) => {
        switch (type) {
            case 'Excel': return <TableChart fontSize="small" />;
            case 'Pdf': return <PictureAsPdf fontSize="small" />;
            case 'Csv': return <Description fontSize="small" />;
        }
    };

    // const getStatusIcon = (status: ReportHistoryRecord['status']) => {
    //     const IconComponent = STATUS_CONFIG[status].icon === 'CheckCircle' ? CheckCircle :
    //         STATUS_CONFIG[status].icon === 'Error' ? Error : Pending;
    //     return <IconComponent fontSize="small" />;
    // };

    const formatDate = (date: Date | number | null) => {
        if (!date) return '';
        const dateObj = date instanceof Date ? date : new Date(date);
        return dateObj.toLocaleDateString('en-US', {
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
            await onDelete(item.report_id);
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
                itemName={item.file_name}
                loading={isDeleting}
            />
            <TableRow hover sx={{ opacity: item.status === 'processing' ? 0.8 : 1 }}>
                <TableCell>
                    <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                            {getFileTypeIcon(item.file_type)}
                            <Typography variant="body2" fontWeight={500} noWrap>
                                {item.file_name}
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                            <Chip
                                label={item.file_type}
                                size="small"
                                variant="outlined"
                                // icon={getStatusIcon(item?.status)}
                            />
                            <Chip
                                label={item.status}
                                size="small"
                                // color={STATUS_CONFIG[item?.status].color as any}
                                variant="outlined"
                            />
                            {item?.file_size && (
                                <Typography variant="caption" color="text.secondary">
                                    {item?.file_size}
                                </Typography>
                            )}
                        </Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                            {formatDate(item?.downloaded_at)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                            {item.record_count} records
                        </Typography>
                        {item?.status === 'processing' !== undefined && (
                            <Box sx={{ mt: 1 }}>
                                <LinearProgress
                                    variant="determinate"
                                    value={30}
                                    sx={{ height: 6, borderRadius: 3 }}
                                />
                                <Typography variant="caption" color="text.secondary">
                                    30% complete
                                </Typography>
                            </Box>
                        )}
                    </Box>
                </TableCell>
                <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                        {item?.status === 'completed' && (
                            <Tooltip title="Download">
                                <IconButton
                                    size="small"
                                    color="primary"
                                    onClick={() => onDownload(item.report_id)}
                                    disabled={
                                        item.status !== "completed" ||
                                        downloadingId === item.report_id
                                    }
                                >
                                    {downloadingId === item.report_id ? (
                                        <CircularProgress size={18} />
                                    ) : (
                                        <GetApp fontSize="small" />
                                    )}
                                </IconButton>
                            </Tooltip>
                        )}
                        <Tooltip title="Delete">
                            <IconButton
                                size="small"
                                color="error"
                                onClick={handleDeleteClick}
                                disabled={item.status === 'processing'}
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