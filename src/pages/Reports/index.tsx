/** @format */

import { useState, useCallback } from "react";
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid, Typography, Snackbar, Alert } from "@mui/material";
import FiltersSection from './FiltersSection';
import DownloadHistorySection from './DownloadHistorySection';
import { downloadFilteredRecords, useActiveFiltersCount, useFilteredRecords } from './useFilters';
import { FilterState, DownloadHistory, NotificationState, FileFilterState } from './types';
import { SAMPLE_REPORT_RECORDS, INITIAL_DOWNLOAD_HISTORY } from './sampleData';
import { INITIAL_FILTER_STATE } from "./constants";
import { DonwloadFiltersModal } from "../../components/Modals";

const ReportsPage = () => {
    const [showExportButtons, setShowExportButtons] = useState<boolean>(false);
    const [downloadHistory, setDownloadHistory] = useState<DownloadHistory[]>(INITIAL_DOWNLOAD_HISTORY);
    
    const [filters, setFilters] = useState<FilterState>({
        searchTerm: "",
        startDate: "",
        endDate: "",
        vehicleType: "all",
        siteFilter: "all",
        cameraFilter: "all",
    });


    const [appliedFilters, setAppliedFilters] = useState<FilterState>({ ...filters });
    const [notification, setNotification] = useState<NotificationState>({
        open: false,
        message: '',
        severity: 'success'
    });

    const uniqueSites = Array.from(new Set(SAMPLE_REPORT_RECORDS.map(record => record.siteName)));
    const uniqueCameras = Array.from(new Set(SAMPLE_REPORT_RECORDS.map(record => record.cameraLocation)));

    // Use custom hooks for optimized calculations
    const filteredRecords = useFilteredRecords(SAMPLE_REPORT_RECORDS, appliedFilters);
    const activeFiltersCount = useActiveFiltersCount(appliedFilters);





    const handleFilterChange = useCallback((key: keyof FilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    }, []);

    const handleResetFilters = useCallback(() => {
        const resetFilters: FilterState = {
            searchTerm: "",
            startDate: "",
            endDate: "",
            vehicleType: "all",
            siteFilter: "all",
            cameraFilter: "all",
        };

        setFilters(resetFilters);
        setAppliedFilters(resetFilters);
        setShowExportButtons(false);
    }, []);

    const handleApplyFilters = useCallback(() => {
        setAppliedFilters(filters);
        setShowExportButtons(true);
    }, [filters]);


    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters1, setAppliedFilters1] = useState<FileFilterState>(INITIAL_FILTER_STATE);

    // Data
    const fileRecords: DownloadHistory[] = INITIAL_DOWNLOAD_HISTORY.map(record => ({
        ...record,
    }));

    // Hooks
    const filteredfileRecords = downloadFilteredRecords(fileRecords, appliedFilters1);



    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);

    const handleApplydownloadFilters = useCallback((newFilters: FileFilterState) => {
        setAppliedFilters1(newFilters);
    }, []);



    const simulateFileGeneration = useCallback((fileType: 'Excel' | 'PDF' | 'CSV') => {
        const activeFilters = Object.entries(appliedFilters)
            .filter(([key, value]) =>
                value !== "" && value !== "all" &&
                !(key === 'reportType' && value === 'detailed')
            )
            .map(([key, value]) => {
                const filterNames: Record<string, string> = {
                    searchTerm: 'Search',
                    startDate: 'Start Date',
                    endDate: 'End Date',
                    vehicleType: 'Vehicle Type',
                    siteFilter: 'Site',
                    cameraFilter: 'Camera',
                };
                return `${filterNames[key]}: ${value}`;
            });

        const newDownload: DownloadHistory = {
            id: `DL-${Date.now()}`,
            fileName: `ANPR_Report_${new Date().toISOString().slice(0, 10).replace(/-/g, '')}_${fileType}.${fileType === 'Excel' ? 'xlsx' : fileType.toLowerCase()
                }`,
            fileType,
            filtersApplied: activeFilters,
            recordCount: filteredRecords.length,
            generatedAt: new Date(),
            status: 'Processing',
            progress: 0
        };

        setDownloadHistory(prev => [newDownload, ...prev]);

        // Simulate processing
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            setDownloadHistory(prev => prev.map(item =>
                item.id === newDownload.id
                    ? {
                        ...item,
                        progress,
                        status: progress >= 100 ? 'Completed' : 'Processing'
                    }
                    : item
            ));

            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    setDownloadHistory(prev => prev.map(item =>
                        item.id === newDownload.id
                            ? {
                                ...item,
                                size: `${(filteredRecords.length * 0.002).toFixed(1)} MB`,
                                downloadUrl: '#',
                                status: 'Completed'
                            }
                            : item
                    ));
                }, 500);

                setNotification({
                    open: true,
                    message: `${fileType} report generated successfully!`,
                    severity: 'success'
                });
            }
        }, 200);
    }, [appliedFilters, filteredRecords.length]);

    const handleExportExcel = useCallback(() => simulateFileGeneration('Excel'), [simulateFileGeneration]);
    const handleExportPDF = useCallback(() => simulateFileGeneration('PDF'), [simulateFileGeneration]);
    const handleExportCSV = useCallback(() => simulateFileGeneration('CSV'), [simulateFileGeneration]);

    const handleDownload = useCallback((item: DownloadHistory) => {
        if (item.status === 'Completed' && item.downloadUrl) {
            setNotification({
                open: true,
                message: `Downloading ${item.fileName}...`,
                severity: 'info'
            });
            // In real app, trigger actual download
            alert(`Downloading: ${item.fileName}`);
        }
    }, []);

    const handleDelete = useCallback((id: string) => {
        setDownloadHistory(prev => prev.filter(item => item.id !== id));
        setNotification({
            open: true,
            message: 'Download history item deleted',
            severity: 'info'
        });
    }, []);

    const handleCloseNotification = useCallback(() => {
        setNotification(prev => ({ ...prev, open: false }));
    }, []);


    return (
        <DashboardLayout>
            <Box>
                {/* Page Header */}
                <Box sx={{ mb: 2 }}>
                    <Typography variant="h5" fontWeight={700} gutterBottom>
                        Reports
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {/* Left Column - Filters and Export */}
                    <Grid size={{ xs: 12, lg: 6 }}>
                        <FiltersSection
                            filters={filters}
                            uniqueSites={uniqueSites}
                            uniqueCameras={uniqueCameras}
                            showExportButtons={showExportButtons}
                            filteredRecordsCount={filteredRecords.length}
                            activeFiltersCount={activeFiltersCount}
                            onFilterChange={handleFilterChange}
                            onResetFilters={handleResetFilters}
                            onApplyFilters={handleApplyFilters}


                            onExportExcel={handleExportExcel}
                            onExportPDF={handleExportPDF}
                            onExportCSV={handleExportCSV}
                        />
                    </Grid>

                    {/* Right Column - Download History */}
                    <Grid size={{ xs: 12, lg: 6 }}>
                        <DownloadHistorySection
                            downloadHistory={downloadHistory}
                            onDownload={handleDownload}
                            onDelete={handleDelete}
                            onOpenFilters={handleOpenFilters}
                            appliedFilters={appliedFilters1}
                            filteredCount={filteredfileRecords.length}
                            totalCount={fileRecords.length}
                        />
                    </Grid>
                </Grid>
            </Box>

            {/* Notification Snackbar */}
            <Snackbar
                open={notification.open}
                autoHideDuration={4000}
                onClose={handleCloseNotification}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    onClose={handleCloseNotification}
                    severity={notification.severity}
                    sx={{ width: '100%' }}
                >
                    {notification.message}
                </Alert>
            </Snackbar>

            <DonwloadFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplydownloadFilters}
                initialFilters={appliedFilters1}
            // uniqueSites={uniqueValues.sites}
            // uniqueLocations={uniqueValues.locations}
            />
        </DashboardLayout>
    );
};

export default ReportsPage;