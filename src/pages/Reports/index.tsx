/** @format */

import { useState, useCallback } from "react";
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid, Typography, Snackbar, Alert } from "@mui/material";
import FiltersSection from './components/FiltersSection';
import DownloadHistorySection from './components/DownloadHistorySection';
import { downloadFilteredRecords } from './constants/useFilters';
import { FilterState, DownloadHistory, FileFilterState, ReportFormData, FilterPreviewResponse } from './Types/types';
import { INITIAL_DOWNLOAD_HISTORY } from './constants/sampleData';
import { DonwloadFiltersModal } from "../../components/Modals";
import { INITIAL_FILTER_STATE } from "./constants/constants";
import { postApi } from "../../Repository/Api";
import endPoints from "../../Repository/apiConfig";

const ReportsPage = () => {
    const [showExportButtons, setShowExportButtons] = useState<boolean>(false);
    const [downloadHistory, setDownloadHistory] = useState<DownloadHistory[]>(INITIAL_DOWNLOAD_HISTORY);
    const [appliedFilters, setAppliedFilters] = useState<FilterState>(INITIAL_FILTER_STATE);
    const [data, setData] = useState<FilterPreviewResponse>()

    const [loading, setLoading] = useState(false);
    const [filters, setFilters] = useState<FilterState>(appliedFilters);


    const handleSaveCamera = useCallback(
        async (payload: Partial<ReportFormData>) => {
            await postApi<FilterPreviewResponse>(
                endPoints.reportPreview,
                payload,
                {
                    setLoading,
                    useAuth: true,
                    successMsg: "Filters applied successfully",
                    errorMsg: "Failed to applied filters",
                    additionalFunctions: [
                        (res) => {
                            setData(res);
                        },
                    ],

                }
            );
        },
        []
    );



    const handleFilterChange = (key: keyof FilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    // const handleResetFilters = useCallback(() => {
    //     const resetFilters: FilterState = {
    //         searchTerm: "",
    //         startDate: "",
    //         endDate: "",
    //         vehicleType: "all",
    //         siteFilter: "all",
    //         cameraFilter: "all",
    //     };

    //     setFilters(resetFilters);
    //     setAppliedFilters(resetFilters);
    //     setShowExportButtons(false);
    // }, []);

    const handleApplyFilters = useCallback(() => {
        setAppliedFilters(filters);
        setShowExportButtons(true);
    }, [filters]);


    // const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    // const [appliedFilters1, setAppliedFilters1] = useState<FileFilterState>(INITIAL_FILTER_STATE);
    // const fileRecords: DownloadHistory[] = INITIAL_DOWNLOAD_HISTORY.map(record => ({
    //     ...record,
    // }));

    // const filteredfileRecords = downloadFilteredRecords(fileRecords, appliedFilters1);



    // const handleOpenFilters = useCallback(() => {
    //     setFiltersModalOpen(true);
    // }, []);

    // const handleApplydownloadFilters = useCallback((newFilters: FileFilterState) => {
    //     setAppliedFilters1(newFilters);
    // }, []);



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
            recordCount: data?.record_count ?? 0,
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
                                size: `${(data?.record_count ?? 0 * 0.002).toFixed(1)} MB`,
                                downloadUrl: '#',
                                status: 'Completed'
                            }
                            : item
                    ));
                }, 500);
            }
        }, 200);
    }, [appliedFilters, data]);

    const handleExportExcel = useCallback(() => simulateFileGeneration('Excel'), [simulateFileGeneration]);
    const handleExportPDF = useCallback(() => simulateFileGeneration('PDF'), [simulateFileGeneration]);
    const handleExportCSV = useCallback(() => simulateFileGeneration('CSV'), [simulateFileGeneration]);

    const handleDownload = useCallback((item: DownloadHistory) => {
        if (item.status === 'Completed' && item.downloadUrl) {
            // In real app, trigger actual download
            alert(`Downloading: ${item.fileName}`);
        }
    }, []);

    const handleDelete = useCallback((id: string) => {
        setDownloadHistory(prev => prev.filter(item => item.id !== id));
    }, []);


    const getActiveFilterCount = () => {
        let count = 0;
        if (appliedFilters.searchTerm) count++;
        if (appliedFilters.fromDateFilter || appliedFilters.toDateFilter) count++;
        if (appliedFilters.vehicleTypeFilter !== "all") count++;
        if (appliedFilters.siteFilter !== "all") count++;
        if (appliedFilters.locationFilter !== "all") count++;
        if (appliedFilters.cameraFilter !== "all") count++;
        if (appliedFilters.reportTypeFilter !== "all") count++;
        return count;
    };
    const activeFilterCount = getActiveFilterCount();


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
                            showExportButtons={showExportButtons}
                            filteredRecordsCount={data?.record_count ?? 0}
                            activeFiltersCount={activeFilterCount}
                            onFilterChange={handleFilterChange}
                            // onResetFilters={handleResetFilters}
                            onApplyFilters={handleApplyFilters}


                            onExportExcel={handleExportExcel}
                            onExportPDF={handleExportPDF}
                            onExportCSV={handleExportCSV}
                        />
                    </Grid>

                    {/* Right Column - Download History */}
                    {/* <Grid size={{ xs: 12, lg: 6 }}>
                        <DownloadHistorySection
                            downloadHistory={downloadHistory}
                            onDownload={handleDownload}
                            onDelete={handleDelete}
                            onOpenFilters={handleOpenFilters}
                            appliedFilters={appliedFilters1}
                            filteredCount={filteredfileRecords.length}
                            totalCount={fileRecords.length}
                        />
                    </Grid> */}
                </Grid>
            </Box>

            {/* <DonwloadFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplydownloadFilters}
                initialFilters={appliedFilters1}
            /> */}
        </DashboardLayout>
    );
};

export default ReportsPage;