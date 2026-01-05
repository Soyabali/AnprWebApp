/** @format */

import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid } from "@mui/material";

// Import components
import {
  LiveCameraFeed,
  VehicleDistributionCard,
  CameraListTable,
  CameraLocationsMap,
} from "./components";


import { useCallback, useEffect, useState } from 'react';
import { Camera } from '../System Settings/Camera Management/types/camera';
import { getApi } from '../../Repository/Api';
import endPoints from '../../Repository/apiConfig';
import { CameraDetailsModal, VideoFeedModal } from '../../components/Modals';
import LiveMonitoringCount from '../Live Monitoring/components/LiveMonitoringCount';
import { ViolationTypesChart } from './components/ViolationTypesChart';
import { ViolationTimeSeries } from './components/ViolationTimeSeries';
import VehicleDetectionChart from './components/VehicleDetectionChart';



// TS Type for stats





const monitoringStats = [
  {
    label: "Today",
    value: "3,850",
    gradient: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
    description: "Detections today",
  },
  {
    label: "This Week",
    value: "12,450",
    gradient: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
    description: "Weekly total",
  },
  {
    label: "This Month",
    value: "48,920",
    gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
    description: "Monthly total",
  },
  {
    label: "This Year",
    value: "45,230",
    gradient: "linear-gradient(135deg, #ff4081 0%, #ff6b6b 100%)",
    description: "Yearly total",
  },
  {
    label: "Total Records",
    value: "1,10,450",
    gradient: "linear-gradient(135deg, #009688 0%, #4db6ac 100%)",
    description: "Total vehicle records captured",
  },
  {
    label: "Total Cameras",
    value: "30",
    gradient: "linear-gradient(135deg, #9c27b0 0%, #e040fb 100%)",
    description: "Online cameras",
  },
];


const DashboardPage = () => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  const [cameraData, setCameraData] = useState<Camera[]>([]);
  const [detailsModalOpen, setDetailsModalOpen] = useState<boolean>(false);
  const [videoModalOpen, setVideoModalOpen] = useState<boolean>(false);
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null);
  const [loading, setLoading] = useState(false);

  const FetchCameras = async () => {
    await getApi<{ items: Camera[]; total: number; }>(endPoints.getallCameraData(page + 1, rowsPerPage), {
      setLoading,
      useAuth: true,
      errorMsg: "Failed to Fetch Cameras!",
      additionalFunctions: [
        (res) => {
          setCameraData(res.items);
          setTotal(res.total);
        },
      ],
    });
  };

  useEffect(() => {
    FetchCameras();
  }, [page, rowsPerPage]);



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


  const handleViewVideo = useCallback((camera: Camera) => {
    setSelectedCamera(camera);
    setVideoModalOpen(true);
  }, []);

  const handleViewDetails = useCallback((camera: Camera) => {
    setSelectedCamera(camera);
    setDetailsModalOpen(true);
  }, []);

  return (
    <>
      <DashboardLayout>
        {/* Header Section */}
        <Box sx={{ mb: 2 }}>
          {/* <DashboardStats data={dummyStats} /> */}
          <LiveMonitoringCount data={monitoringStats} />
        </Box>

        {/* Main Content Grid */}
        <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
          <Grid size={{ xs: 12, lg: 6 }}  >
            <LiveCameraFeed />
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <VehicleDistributionCard />
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <CameraListTable
              loading={loading}
              cameraData={cameraData}
              page={page}
              rowsPerPage={rowsPerPage}
              total={total}
              handleChangePage={handleChangePage}
              handleChangeRowsPerPage={handleChangeRowsPerPage}
              onViewDetails={handleViewDetails}
              onViewVideo={handleViewVideo}
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <CameraLocationsMap />
          </Grid>
          {/* <Grid size={{ xs: 12, lg: 12 }}>
            <ViolationTypesChart />
          </Grid>
   */}
          {/* <Grid size={{ xs: 12, lg: 12 }}>
            <ViolationTimeSeries />
          </Grid> */}
          {/* <Grid size={{ xs: 12, lg: 12 }}>
            <VehicleDetectionChart />
          </Grid> */}
        </Grid>
      </DashboardLayout>
      <CameraDetailsModal
        open={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        camera={selectedCamera}
        handleViewVideo={handleViewVideo}
      />

      <VideoFeedModal
        open={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        camera={selectedCamera}
      />
    </>
  );
};

export default DashboardPage;