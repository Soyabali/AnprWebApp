/** @format */

import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid } from "@mui/material";
import LiveMonitoringCount from "./components/LiveMonitoringCount";

import LiveMonitoringCamera from "./components/LiveMonitoringCamera";
import LiveMonitoringTable from "./components/LiveMonitoringTable";
import { useEffect, useState } from 'react';
import { DetectionRecord, LiveMonitoringApiResponse } from './Types/livemontoringtype';
import { getApi } from '../../Repository/Api';
import endPoints from '../../Repository/apiConfig';


const monitoringStats = [
    {
        label: "Today",
        value: "1",
        gradient: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
        description: "Detections today",
    },
    {
        label: "This Week",
        value: "1",
        gradient: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
        description: "Weekly total",
    },
    {
        label: "This Month",
        value: "1",
        gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
        description: "Monthly total",
    },
    {
        label: "This Year",
        value: "1",
        gradient: "linear-gradient(135deg, #ff4081 0%, #ff6b6b 100%)",
        description: "Yearly total",
    },
    {
        label: "Total Records",
        value: "1",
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


const LiveMonitoringPage = () => {
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [loading, setLoading] = useState(false);

    const [currentDetection, setCurrentDetection] =
        useState<DetectionRecord | null>(null);

    const [monitoringData, setMonitoringData] =
        useState<DetectionRecord[]>([]);

    const fetchMonitoring = async () => {
        await getApi<LiveMonitoringApiResponse>(
            endPoints.getliveMontoringData(page + 1, rowsPerPage),
            {
                setLoading,
                useAuth: true,
                errorMsg: "Failed to fetch monitoring data!",
                additionalFunctions: [
                    (res) => {
                        setCurrentDetection(res.data.current_detection);
                        setMonitoringData(res.data.live_detections.records);
                        setTotal(res.data.live_detections.meta.total);
                    },
                ],
            }
        );
    };


    useEffect(() => {
        fetchMonitoring();
    }, [page, rowsPerPage]);

    return (
        <DashboardLayout>
            <Box sx={{ mb: 2 }}>
                <LiveMonitoringCount data={monitoringStats} />
            </Box>

            <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
                <Grid size={{ xs: 12, lg: 4.9 }}  >
                    <LiveMonitoringCamera
                        loading={loading}
                        currentDetection={currentDetection}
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
                    />
                </Grid>
            </Grid>
        </DashboardLayout>
    );
};

export default LiveMonitoringPage;