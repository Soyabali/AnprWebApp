/** @format */

import { useState, useCallback, useEffect } from "react";
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid, Typography } from "@mui/material";
import FiltersSection from './components/FiltersSection';
import DownloadHistorySection from './components/DownloadHistorySection';
import { FilterState, FileFilterState, ReportFormData, FilterPreviewResponse, Filter, ReportHistoryResponse, ReportHistoryRecord, GenerateReportPayload } from './Types/types';
import { DonwloadFiltersModal } from "../../components/Modals";
import { INITIAL_FILTER_STATE, INITIAL_FILTER_STATE_1 } from "./constants/constants";
import { deleteApi, getApi, postApi } from "../../Repository/Api";
import endPoints from "../../Repository/apiConfig";
import { showToast } from "../../components/common/toastService";
import { BaseUrl, getAuthHeaders } from "../../components/BaseURl/BaseUrl";
import axios from "axios";

const ReportsPage = () => {
    const [showExportButtons, setShowExportButtons] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<FilterState>(INITIAL_FILTER_STATE);
    const [data, setData] = useState<FilterPreviewResponse>()
    const [loading, setLoading] = useState(false);
    const [generatloading, setGeneratLoading] = useState(false);
    const [filters, setFilters] = useState<FilterState>(appliedFilters);

    const removeEmpty = <T extends Record<string, any>>(obj: T): Partial<T> => {
        return Object.fromEntries(
            Object.entries(obj).filter(
                ([_, value]) =>
                    value !== undefined &&
                    value !== null &&
                    value !== "" &&
                    value !== "all"
            )
        ) as Partial<T>;
    };

    const formatDateTimeToISO = (dateTimeValue: string | null): string | null => {
        if (!dateTimeValue) return null;
        // datetime-local gives "2026-01-30T13:00", convert to "2026-01-30T13:00:00Z"
        const date = new Date(dateTimeValue);
        return date.toISOString();
    };

    const buildReportPayload = (filters: FilterState): ReportFormData => {
        const appliedFilters: Filter = removeEmpty({
            vehicle_type: filters.vehicleTypeFilter,
            location_id: filters.locationFilter,
            site_id: filters.siteFilter,
            camera_id: filters.cameraFilter,
            from_date: formatDateTimeToISO(filters.fromDateFilter),
            to_date: formatDateTimeToISO(filters.toDateFilter),
            registration_number: filters.searchTerm,
        }) as Filter;

        return {
            report_type: filters.reportTypeFilter || 'vehicle_summary',
            filters: Object.keys(appliedFilters).length ? appliedFilters : null,
        };
    };

    const handleAppliedFilter = useCallback(
        async (payload: ReportFormData) => {
            await postApi<FilterPreviewResponse>(
                endPoints.reportPreview,
                payload,
                {
                    setLoading,
                    useAuth: true,
                    successMsg: "Filters applied successfully",
                    errorMsg: "Failed to apply filters",
                    additionalFunctions: [
                        (res: FilterPreviewResponse) => {
                            if (res.status === "success") {
                                setData(res);
                            }
                        },
                    ],
                }
            );
        },
        [setLoading, setData]
    );

    const handleFilterChange = (
        key: keyof FilterState,
        value: string | null
    ) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleApplyFilters = useCallback(async () => {
        const payload = buildReportPayload(filters);

        await handleAppliedFilter(payload);

        const formattedFilters = {
            ...filters,
            fromDateFilter: formatDateTimeToISO(filters.fromDateFilter),
            toDateFilter: formatDateTimeToISO(filters.toDateFilter),
        };

        setAppliedFilters(formattedFilters);
        setShowExportButtons(true);
    }, [filters, handleAppliedFilter]);

    const handleResetFilters = () => {
        setFilters(INITIAL_FILTER_STATE);
        setAppliedFilters(INITIAL_FILTER_STATE);
        setShowExportButtons(false);
    };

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


    const handleGenerateReport = useCallback(
        async (fileType: "csv" | "pdf" | "excel") => {
            if (!data?.preview_id) {
                console.error("Preview ID not available");
                return;
            }

            const payload: GenerateReportPayload = {
                report_format: fileType === "pdf" ? "pdf" : fileType,
                preview_id: data.preview_id,
            };

            await postApi(
                endPoints.generateReport,
                payload,
                {
                    setLoading: setGeneratLoading,
                    useAuth: true,
                    successMsg: `${fileType} report generation started`,
                    errorMsg: "Failed to generate report",
                }
            );

            // Refresh download history after request
            FetchDownloadHistroy();
        },
        [data?.preview_id]
    );


    // download history 

    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);
    const [total, setTotal] = useState<number>(0);
    const [downloadloading, setDownloadLoading] = useState(false);
    const [downloadingId, setDownloadingId] = useState<string | null>(null);

    const [downloadHistory, setDownloadHistory] = useState<ReportHistoryRecord[]>([]);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters1, setAppliedFilters1] = useState<FileFilterState>(INITIAL_FILTER_STATE_1);



    const FetchDownloadHistroy = useCallback(async () => {
        await getApi<ReportHistoryResponse>
            (endPoints.getallDonwloadhistoryData(
                {
                    page: page + 1,
                    page_size: rowsPerPage,
                    from_date: appliedFilters1.fromDateFilter ?? undefined,
                    to_date: appliedFilters1.toDateFilter ?? undefined,
                    file_type: appliedFilters1.fileTypeFilter,
                    search: appliedFilters1.searchTerm,
                    status: appliedFilters1.statusFilter,
                }
            ),
                {
                    setLoading: setDownloadLoading,
                    useAuth: true,
                    // errorMsg: "Failed to Fetch download history!",
                    additionalFunctions: [
                        (res) => {
                            setDownloadHistory(res.history);
                            setTotal(res.total);
                        },
                    ],
                });
    }, [page, rowsPerPage, appliedFilters1]);


    useEffect(() => {
        FetchDownloadHistroy();
    }, [FetchDownloadHistroy]);


    const handleChangePage = useCallback(
        (_: unknown, newPage: number) => {
            setPage(newPage);
        },
        []
    );

    const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    }, []);

    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);

    // Event Handlers
    const handledownloadApplyFilters = useCallback((newFilters: FileFilterState) => {
        setAppliedFilters1(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, []);


    // const handleDownload = useCallback(
    //     async (id: string) => {
    //         try {
    //             setDownloadingId(id);
    //             await getApi(
    //                 endPoints.donwloadfile(id),
    //                 {
    //                     useAuth: true,
    //                     successMsg: "report downloaded successfully",
    //                     errorMsg: "Failed to download report!",
    //                 }
    //             );
    //         } finally {
    //             setDownloadingId(null);
    //         }
    //     },
    //     []
    // );


    const handleDownload = useCallback(
        async (reportId: string) => {
            try {
                setDownloadingId(reportId);

                const response = await axios.get(
                    `${BaseUrl}${endPoints.donwloadfile(reportId)}`,
                    {
                        ...getAuthHeaders(),
                        responseType: "blob", // 🔥 important
                    }
                );

                // ✅ extract filename from header
                const disposition = response.headers["content-disposition"];
                let fileName = "report";

                if (disposition) {
                    const match = disposition.match(/filename="?(.+)"?/);
                    if (match?.[1]) fileName = match[1];
                }

                // ✅ download
                const blob = new Blob([response.data], {
                    type: response.headers["content-type"],
                });

                const url = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();

                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);

                showToast("Report downloaded successfully", "success");
            } catch (error) {
                showToast("Failed to download report!", "error");
            } finally {
                setDownloadingId(null);
            }
        },
        []
    );



    const handleDelete = useCallback(
        async (id: string) => {
            const res = await deleteApi(
                endPoints.deleteReport(id),
                {
                    useAuth: true,
                    successMsg: "report deleted successfully",
                    errorMsg: "Failed to delete report",
                }
            );

            if (res !== null) {
                FetchDownloadHistroy();
            }

        },
        [FetchDownloadHistroy]
    );



    return (
        <DashboardLayout>
            <Box>
                {/* Page Header */}
                <Box sx={{ mb: 1 }}>
                    <Typography component="h2"
                        sx={{
                            fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                            fontWeight: 600,
                            color: "text.primary",
                            lineHeight: 1.3,
                        }}>
                        Reports
                    </Typography>
                </Box>

                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, lg: 6 }}>
                        <FiltersSection
                            filters={filters}
                            showExportButtons={showExportButtons}
                            filteredRecordsCount={data?.record_count ?? 0}
                            activeFiltersCount={activeFilterCount}
                            loadingfilter={loading}
                            generatloading={generatloading}
                            onFilterChange={handleFilterChange}
                            onResetFilters={handleResetFilters}
                            onApplyFilters={handleApplyFilters}
                            onExportExcel={() => handleGenerateReport("excel")}
                            onExportPDF={() => handleGenerateReport("pdf")}
                            onExportCSV={() => handleGenerateReport("csv")}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, lg: 6 }}>
                        <DownloadHistorySection
                            downloadHistory={downloadHistory}
                            onDownload={handleDownload}
                            onDelete={handleDelete}
                            downloadingId={downloadingId}
                            onOpenFilters={handleOpenFilters}
                            appliedFilters={appliedFilters1}
                            filteredCount={downloadHistory.length}
                            totalCount={total}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            handleChangePage={handleChangePage}
                            handleChangeRowsPerPage={handleChangeRowsPerPage}
                            downloadloading={downloadloading}
                        />
                    </Grid>
                </Grid>
            </Box>

            <DonwloadFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handledownloadApplyFilters}
                initialFilters={appliedFilters1}
            />
        </DashboardLayout>
    );
};

export default ReportsPage;