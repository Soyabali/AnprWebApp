/** @format */

import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid } from "@mui/material";
import LiveMonitoringCount from "./components/LiveMonitoringCount";

import LiveMonitoringCamera from "./components/LiveMonitoringCamera";
import LiveMonitoringTable from "./components/LiveMonitoringTable";
import { useEffect, useState } from 'react';
import { DetectionRecord, LiveMonitorFilterState, LiveMonitoringApiResponse, PaginationMeta } from './Types/livemontoringtype';
import { getApi } from '../../Repository/Api';
import endPoints from '../../Repository/apiConfig';
import { INITIAL_FILTER_STATE } from './constants/livemonitoring';

import { useRef } from "react";
import { StatCardItem } from '../Dashboard/type/dashboard';

const mapCountSummaryToStats = (
    summary: PaginationMeta
): StatCardItem[] => {
    return [
        {
            label: "Today",
            value: summary.total,
            gradient: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
            description: "Detections today",
        },
        {
            label: "This Week",
            value: summary.total,
            gradient: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
            description: "Weekly total",
        },
        {
            label: "This Month",
            value: summary.total,
            gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
            description: "Monthly total",
        },
        {
            label: "This Year",
            value: summary.total,
            gradient: "linear-gradient(135deg, #ff4081 0%, #ff6b6b 100%)",
            description: "Yearly total",
        },
        {
            label: "Total Records",
            value: summary.total,
            gradient: "linear-gradient(135deg, #009688 0%, #4db6ac 100%)",
            description: "Total vehicle records captured",
        },
        // {
        //     label: "Total Cameras",
        //     value: "30",
        //     gradient: "linear-gradient(135deg, #9c27b0 0%, #e040fb 100%)",
        //     description: "Online cameras",
        // },
    ];
};



const LiveMonitoringPage = () => {
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [loading, setLoading] = useState(false);
    const [currentDetection, setCurrentDetection] = useState<DetectionRecord | null>(null);
    const [monitoringData, setMonitoringData] = useState<DetectionRecord[]>([]);
    const [stats, setStats] = useState<StatCardItem[]>([]);
    const [appliedFilters, setAppliedFilters] = useState<LiveMonitorFilterState>(INITIAL_FILTER_STATE);

    const isFirstLoad = useRef(true);

    const paramsRef = useRef({
        page,
        rowsPerPage,
        appliedFilters,
    });


    const isSameDetectionList = (
        prev: DetectionRecord[],
        next: DetectionRecord[]
    ): boolean => {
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
    };


    const fetchMonitoring = async (
        silent = false,
        overrideParams?: {
            page: number;
            rowsPerPage: number;
            appliedFilters: LiveMonitorFilterState;
        }
    ) => {
        const p = overrideParams ?? paramsRef.current;
        await getApi<LiveMonitoringApiResponse>(
            endPoints.getliveMontoringData(
                {
                    page: p.page + 1,
                    page_size: p.rowsPerPage,
                    location_name: p.appliedFilters.locationFilter,
                    site_name: p.appliedFilters.siteFilter,
                    camera_id: p.appliedFilters.cameraFilter,
                }
            ),
            {
                setLoading: silent ? undefined : setLoading,
                useAuth: true,
                errorMsg: "Failed to fetch monitoring data!",
                additionalFunctions: [
                    (res) => {
                        setCurrentDetection(prev => {
                            const next = res.data.current_detection;
                            if (
                                prev &&
                                next &&
                                prev.id === next.id &&
                                prev.captured_at === next.captured_at
                            ) {
                                return prev;
                            }
                            return next;
                        });

                        setMonitoringData(prev => {
                            const next = res.data.live_detections.records;
                            return isSameDetectionList(prev, next) ? prev : next;
                        });

                        setTotal(res.data.live_detections.meta.total);
                        setStats(mapCountSummaryToStats(res.data.live_detections.meta));
                        isFirstLoad.current = false;
                    },
                ],
            }
        );
    };



    useEffect(() => {
        paramsRef.current = {
            page,
            rowsPerPage,
            appliedFilters,
        };
    }, [page, rowsPerPage, appliedFilters]);



    useEffect(() => {
        fetchMonitoring(false);
    }, [page, rowsPerPage, appliedFilters]);

    useEffect(() => {
        const interval = setInterval(() => {
            fetchMonitoring(true); // uses paramsRef.current
        }, 5000);

        return () => clearInterval(interval);
    }, []); 




    return (
        <DashboardLayout>
            <Box sx={{ mb: 2 }}>
                <LiveMonitoringCount data={stats} />
            </Box>

            <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
                <Grid size={{ xs: 12, lg: 4.9 }}  >
                    <LiveMonitoringCamera
                        currentDetection={currentDetection}
                        loading={loading}
                    />
                </Grid>

                <Grid size={{ xs: 12, lg: 7.1 }}>
                    <LiveMonitoringTable
                        loading={loading}
                        data={monitoringData}
                        page={page}
                        rowsPerPage={rowsPerPage}
                        total={total}
                        onPageChange={setPage}
                        onRowsPerPageChange={setRowsPerPage}
                        appliedFilters={appliedFilters}
                        onApplyFilters={setAppliedFilters}
                    />
                </Grid>
            </Grid>
        </DashboardLayout>
    );
};

export default LiveMonitoringPage;