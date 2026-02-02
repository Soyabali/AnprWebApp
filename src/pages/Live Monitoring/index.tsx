/** @format */

import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid } from "@mui/material";
import LiveMonitoringCount from "./components/LiveMonitoringCount";

import LiveMonitoringCamera from "./components/LiveMonitoringCamera";
import LiveMonitoringTable from "./components/LiveMonitoringTable";
import { useEffect, useState, useCallback, useRef } from 'react';
import { DetectionRecord, LiveMonitorFilterState, LiveMonitoringApiResponse, counts } from './Types/livemontoringtype';
import { getApi } from '../../Repository/Api';
import endPoints from '../../Repository/apiConfig';
import { INITIAL_FILTER_STATE } from './constants/livemonitoring';

import { StatCardItem } from '../Dashboard/type/dashboard';
import { LiveMonitoringSkelton } from '../../components/Skeleton/LiveMonitoringSkelton';
import { LiveMonitoringTableSkeleton } from '../../components/Skeleton/LiveMonitoringSkelton';
import { StatCardSkeleton } from '../../components/Skeleton/StatCardSkeleton';

// Storage keys for persisting state
const STORAGE_KEYS = {
    PAGE: 'liveMonitoring_page',
    ROWS_PER_PAGE: 'liveMonitoring_rowsPerPage',
    FILTERS: 'liveMonitoring_filters',
};

// Helper functions for state persistence
const saveToStorage = (key: string, value: any) => {
    try {
        sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Failed to save to sessionStorage:', error);
    }
};

const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
    try {
        const stored = sessionStorage.getItem(key);
        return stored ? JSON.parse(stored) : defaultValue;
    } catch (error) {
        console.error('Failed to load from sessionStorage:', error);
        return defaultValue;
    }
};

const mapCountSummaryToStats = (
    summary: counts
): StatCardItem[] => {
    return [
        {
            label: "Today",
            value: summary.today,
            gradient: "#1976d2",
            description: "Detections today",
        },
        {
            label: "This Week",
            value: summary.week,
            gradient: "#2e7d32",
            description: "Weekly total",
        },
        {
            label: "This Month",
            value: summary.month,
            gradient: "#ed6c02",
            description: "Monthly total",
        },
        {
            label: "This Year",
            value: summary.year,
            gradient: "#d32f2f",
            description: "Yearly total",
        },
        {
            label: "Total Records",
            value: summary.year,
            gradient: "#455a64",
            description: "All records",
        },
    ];
};

const LiveMonitoringPage = () => {
    // Load persisted state from sessionStorage
    const [page, setPage] = useState<number>(() => loadFromStorage(STORAGE_KEYS.PAGE, 0));
    const [rowsPerPage, setRowsPerPage] = useState<number>(() => loadFromStorage(STORAGE_KEYS.ROWS_PER_PAGE, 10));
    const [total, setTotal] = useState<number>(0);
    const [loading, setLoading] = useState(false);
    const [currentDetection, setCurrentDetection] = useState<DetectionRecord | null>(null);
    const [monitoringData, setMonitoringData] = useState<DetectionRecord[]>([]);
    const [stats, setStats] = useState<StatCardItem[]>([]);
    const [appliedFilters, setAppliedFilters] = useState<LiveMonitorFilterState>(() => 
        loadFromStorage(STORAGE_KEYS.FILTERS, INITIAL_FILTER_STATE)
    );

    const isFirstLoad = useRef(true);
    const lastDataRef = useRef({ detection: null as any, records: [] as any[] });
    const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const minLoadingTimeRef = useRef(500);

    const paramsRef = useRef({
        page,
        rowsPerPage,
        appliedFilters,
    });

    const isSameDetectionList = useCallback(
        (prev: DetectionRecord[], next: DetectionRecord[]): boolean => {
            if (prev.length !== next.length) return false;

            for (let i = 0; i < prev.length; i++) {
                if (
                    prev[i].id !== next[i].id ||
                    prev[i].captured_at !== next[i].captured_at
                ) {
                    return false;
                }
            }

            return true;
        },
        []
    );

    const fetchMonitoring = useCallback(
        async (
            silent = false,
            overrideParams?: {
                page: number;
                rowsPerPage: number;
                appliedFilters: LiveMonitorFilterState;
            }
        ) => {
            const p = overrideParams ?? paramsRef.current;
            const startTime = Date.now();

            // Clear any existing timer
            if (loadingTimerRef.current) {
                clearTimeout(loadingTimerRef.current);
                loadingTimerRef.current = null;
            }

            // Set loading state if not silent
            if (!silent) {
                setLoading(true);
            }

            await getApi<LiveMonitoringApiResponse>(
                endPoints.getliveMontoringData(
                    {
                        page: p.page + 1,
                        page_size: p.rowsPerPage,
                        location_id: p.appliedFilters.locationFilter,
                        site_id: p.appliedFilters.siteFilter,
                        camera_id: p.appliedFilters.cameraFilter,
                    }
                ),
                {
                    setLoading: undefined, // We handle loading ourselves
                    useAuth: true,
                    errorMsg: "Failed to fetch monitoring data!",
                    additionalFunctions: [
                        (res) => {
                            // Calculate remaining time to meet minimum loading time
                            const elapsedTime = Date.now() - startTime;
                            const remainingTime = Math.max(0, minLoadingTimeRef.current - elapsedTime);

                            // Only update if data actually changed
                            const nextDetection = res.data.current_detection;
                            const nextRecords = res.data.live_detections.records;

                            if (
                                !lastDataRef.current.detection ||
                                lastDataRef.current.detection.id !== nextDetection?.id ||
                                lastDataRef.current.detection.captured_at !== nextDetection?.captured_at
                            ) {
                                setCurrentDetection(nextDetection);
                                lastDataRef.current.detection = nextDetection;
                            }

                            if (!isSameDetectionList(lastDataRef.current.records, nextRecords)) {
                                setMonitoringData(nextRecords);
                                lastDataRef.current.records = nextRecords;
                            }

                            setTotal(res.data.live_detections.meta.total);
                            setStats(mapCountSummaryToStats(res.counts));

                            // Only update loading after minimum time has passed
                            if (remainingTime > 0) {
                                loadingTimerRef.current = setTimeout(() => {
                                    if (!silent) {
                                        setLoading(false);
                                    }
                                    loadingTimerRef.current = null;
                                    isFirstLoad.current = false;
                                }, remainingTime);
                            } else {
                                if (!silent) {
                                    setLoading(false);
                                }
                                isFirstLoad.current = false;
                            }
                        },
                    ],
                }
            );
        },
        [isSameDetectionList]
    );

    useEffect(() => {
        paramsRef.current = {
            page,
            rowsPerPage,
            appliedFilters,
        };
        
        // Persist state changes to sessionStorage
        saveToStorage(STORAGE_KEYS.PAGE, page);
        saveToStorage(STORAGE_KEYS.ROWS_PER_PAGE, rowsPerPage);
        saveToStorage(STORAGE_KEYS.FILTERS, appliedFilters);
    }, [page, rowsPerPage, appliedFilters]);

    useEffect(() => {
        fetchMonitoring(false);
    }, [page, rowsPerPage, appliedFilters, fetchMonitoring]);

    useEffect(() => {
        // Polling interval - only when data is loaded
        const interval = setInterval(() => {
            fetchMonitoring(true);
        }, 10000); // 10 seconds

        return () => {
            clearInterval(interval);
            if (loadingTimerRef.current) {
                clearTimeout(loadingTimerRef.current);
            }
        };
    }, [fetchMonitoring]);

    // Show skeleton only on first load
    const showSkeleton = isFirstLoad.current && loading;

    return (
        <DashboardLayout>
            <Box sx={{ mb: 2 }}>
                {showSkeleton ? (
                    <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }} key={i}>
                                <StatCardSkeleton />
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <LiveMonitoringCount data={stats} />
                )}
            </Box>

            <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }}>
                <Grid size={{ xs: 12, lg: 4.9 }}>
                    {showSkeleton ? (
                        <LiveMonitoringSkelton />
                    ) : (
                        <LiveMonitoringCamera
                            currentDetection={currentDetection}
                        />
                    )}
                </Grid>

                <Grid size={{ xs: 12, lg: 7.1 }}>
                    {showSkeleton ? (
                        <LiveMonitoringTableSkeleton rows={rowsPerPage} header={7}/>
                    ) : (
                        <LiveMonitoringTable
                            data={monitoringData}
                            page={page}
                            rowsPerPage={rowsPerPage}
                            total={total}
                            onPageChange={setPage}
                            onRowsPerPageChange={setRowsPerPage}
                            appliedFilters={appliedFilters}
                            onApplyFilters={setAppliedFilters}
                        />
                    )}
                </Grid>
            </Grid>
        </DashboardLayout>
    );
};

export default LiveMonitoringPage;