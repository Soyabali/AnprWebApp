/** @format */

import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Card, Grid, Typography } from "@mui/material";

import {
  VehicleDistributionCard,
  CameraListTable,
  CameraLocationsMap,
} from "./components";


import { useCallback, useEffect, useState } from 'react';
import { getApi, postApi } from '../../Repository/Api';
import endPoints from '../../Repository/apiConfig';
import { CameraDetailsModal, VideoFeedModal } from '../../components/Modals';
import LiveMonitoringCount from '../Live Monitoring/components/LiveMonitoringCount';
import VehicleDetectionsCard from './components/VehicleDetectionsCard';
import { Camera, CameraListApiResponse, CameraStreamData, CameraStreamInfo, CameraStreamResponse, DashboardKPIs, DashboardSummaryResponse, MapManagement, StatCardItem, VehicleCategoryCount, VehicleDataItem, VehicleTimeSeriesApiResponse, VehicleTimeSeriesFilterState, VehicleTimeSeriesRecord } from './type/dashboard';
import CameraLocationsGoogleMap from './components/CameraLocationsGooglMap';
import { CardSkeleton, StatCardSkeleton } from '../../components/Skeleton/StatCardSkeleton';

const INITIAL_FILTER_STATE = {
  timeFilter: "month",
  vehicleTypeFilter: "all",
};

const mapCountSummaryToStats = (
  summary: DashboardKPIs
): StatCardItem[] => {
  return [
    {
      label: "Plates Captured",
      value: summary.platecapured,
      gradient: "#1976d2",
      description: "Total captured plates",
      path: "/live-monitoring",
    },
    {
      label: "Vehicle Classification",
      value: summary.vehicleclassified,
      gradient: "#2e7d32",
      description: "Total vehicle classified",
      path: "/vehicle-classification",
    },
    {
      label: "Reports",
      value: summary.totalreports,
      gradient: "#ed6c02",
      description: "Total generated reports",
      path: "/reports",
    },
    {
      label: "Hotlist Vehicles",
      value: summary.totalhotlistvehicle,
      gradient: "#d32f2f",
      description: "Total hotlist vehicles",
      path: "/system-settings/hotlist-management",
    },
    {
      label: "Users",
      value: summary.totaluser,
      gradient: "#455a64",
      description: "Total user accounts",
      path: "/system-settings/user-management",
    },
  ];
};


const mapvehicleTypeCount = (
  categories: VehicleCategoryCount[]
): VehicleDataItem[] => {
  return categories.map((item) => {
    switch (item.type) {
      case "Two Wheeler":
        return {
          name: "Two Wheeler",
          value: item.count,
          color: "#1976d2",
        };

      case "Three Wheeler":
        return {
          name: "Three Wheeler",
          value: item.count,
          color: "#2e7d32",
        };

      case "Four Wheeler":
        return {
          name: "Four Wheeler",
          value: item.count,
          color: "#ed6c02",
        };

      case "Heavy Vehicle":
        return {
          name: "Heavy Vehicle",
          value: item.count,
          color: "#d32f2f",
        };

      default:
        return {
          name: item.type,
          value: item.count,
          color: "#cccccc",
        };
    }
  });
};



const DashboardPage = () => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(6);
  const [total, setTotal] = useState<number>(0);
  const [cameraData, setCameraData] = useState<Camera[]>([]);
  const [cameraMapData, setCameraMAPData] = useState<Camera[]>([]);
  const [detailsModalOpen, setDetailsModalOpen] = useState<boolean>(false);
  const [videoModalOpen, setVideoModalOpen] = useState<boolean>(false);
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null);
  const [stats, setStats] = useState<StatCardItem[]>([]);
  const [vehicleCategory, setVehicleCategory] = useState<VehicleDataItem[]>([]);
  const [vehicleDetection, setVehicleDetection] = useState<VehicleTimeSeriesRecord[]>([]);
  const [streamInfo, setStreamInfo] = useState<CameraStreamInfo | null>(null);
  const [appliedFilters, setAppliedFilters] = useState<VehicleTimeSeriesFilterState>(INITIAL_FILTER_STATE);
  const [mapConfig, setMapConfig] = useState<MapManagement | null>(null);

  // loading states
  const [dashbordloading, setDashboardLoading] = useState(false);
  const [VehicleDetectionloading, setVehicleDetectionLoading] = useState(false);
  const [cameraloading, setCameraLoading] = useState(false);
  const [streamingonloading, setStreamingOnLoading] = useState(false);
  const [streamingoffloading, setStreamingOffLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);


  const fetchDashboardSummary = useCallback(async () => {
    await getApi<DashboardSummaryResponse>(
      endPoints.dashboardsummary, {
      setLoading: setDashboardLoading,
      useAuth: true,
      errorMsg: "Failed to fetch dashboard data!",
      additionalFunctions: [
        (res) => {
          setStats(mapCountSummaryToStats(res.kpis));
          setVehicleCategory(mapvehicleTypeCount(res.vehicleCategory));
          setMapConfig(res.map_management);
        },
      ],
    }
    );
  }, []);

  const fetchVehicleDetecttionchart = useCallback(async () => {
    await getApi<VehicleTimeSeriesApiResponse>(
      endPoints.getVehicleDetectionChartData(
        {
          time_filter: appliedFilters.timeFilter,
          vehicle_type: appliedFilters.vehicleTypeFilter,
        }
      ),
      {
        setLoading: setVehicleDetectionLoading,
        useAuth: true,
        errorMsg: "Failed to fetch dashboard vehicle detection data!",
        additionalFunctions: [
          (res) => {
            setVehicleDetection(res.data.records);
          },
        ],
      }
    );
  }, [appliedFilters.timeFilter, appliedFilters.vehicleTypeFilter]);


  const FetchCameras = useCallback(async () => {
    await getApi<CameraListApiResponse>(endPoints.getallCameraData(
      {
        page: page + 1,
        page_size: rowsPerPage,
      }
    ), {
      setLoading: setCameraLoading,
      useAuth: true,
      errorMsg: "Failed to Fetch Cameras!",
      additionalFunctions: [
        (res) => {
          setCameraData(res.data);
          setTotal(res.meta.total);
        },
      ],
    });
  }, [page, rowsPerPage]);


  const FetchMAPCameras = useCallback(async () => {
    await getApi<CameraListApiResponse>(endPoints.getallCameraData(
      {
        page: 1,
        page_size: 100,
      }
    ), {
      setLoading: setCameraLoading,
      useAuth: true,
      errorMsg: "Failed to Fetch Cameras!",
      additionalFunctions: [
        (res) => {
          setCameraMAPData(res.data);
          setTotal(res.meta.total);
        },
      ],
    });
  }, []);




  useEffect(() => {
    fetchDashboardSummary();
  }, [fetchDashboardSummary]);

  useEffect(() => {
    FetchCameras();
  }, [FetchCameras]);

  useEffect(() => {
    FetchMAPCameras();
  }, [FetchMAPCameras]);

  useEffect(() => {
    fetchVehicleDetecttionchart();
  }, [fetchVehicleDetecttionchart]);

  useEffect(() => {
    const loadInitialData = async () => {
      await Promise.all([
        fetchDashboardSummary(),
        FetchCameras(),
        fetchVehicleDetecttionchart(),
      ]);
      setInitialLoading(false);
    };

    loadInitialData();
  }, [fetchDashboardSummary, FetchCameras, fetchVehicleDetecttionchart]);


  const handleOpenStreming = useCallback(
    async (payload: Partial<CameraStreamData>) => {
      if (!payload.camera_id) return;

      await postApi<CameraStreamResponse>(
        endPoints.streamUrl(payload.camera_id),
        payload,
        {
          setLoading: setStreamingOnLoading,
          useAuth: true,
          successMsg: "Camera streaming successfully",
          errorMsg: "Failed to streaming camera",
          additionalFunctions: [
            (res) => {
              setStreamInfo(res?.data ?? null);
            },
          ],
        }
      );
    },
    []
  );

  const handleCloseStreming = useCallback(
    async (payload: Partial<CameraStreamData>) => {
      try {
        if (payload?.camera_id) {

          await postApi<CameraStreamResponse>(
            endPoints.stopStreamUrl(payload.camera_id),
            payload,
            {
              setLoading: setStreamingOffLoading,
              useAuth: true,
              successMsg: "Camera streaming stopped",
              errorMsg: "Failed to stop camera streaming",
              additionalFunctions: [
                (res) => {
                  setStreamInfo(res?.data ?? null);
                },
              ],
            }
          );
        }
      } finally {
        setStreamInfo(null);
        setVideoModalOpen(false);
        setSelectedCamera(null);
      }
    },
    []
  );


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
    handleOpenStreming({ camera_id: camera.camera_id })
  }, []);

  const handleViewDetails = useCallback((camera: Camera) => {
    setSelectedCamera(camera);
    setDetailsModalOpen(true);
  }, []);

  return (
    <>
      <DashboardLayout>
        {initialLoading ? (
          <>
            <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
              {Array.from({ length: 5 }).map((_, i) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }} key={i}>
                  <StatCardSkeleton />
                </Grid>
              ))}
            </Grid>
            <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
              {Array.from({ length: 4 }).map((_, i) => (
                <Grid size={{ xs: 12, lg: 6 }} key={i}>
                  <CardSkeleton />
                </Grid>
              ))}
            </Grid>
          </>
        ) : (
          <>
            {/* Header Section */}
            <Box sx={{ mb: 2 }}>
              <LiveMonitoringCount data={stats} loading={dashbordloading} />
            </Box>

            {/* Main Content Grid */}
            <Grid container spacing={2} alignItems="stretch" sx={{ mb: 2 }} >
              <Grid size={{ xs: 12, lg: 6 }}>
                <VehicleDetectionsCard
                  data={vehicleDetection}
                  appliedFilters={appliedFilters}
                  onApplyFilters={setAppliedFilters}
                  loading={VehicleDetectionloading}
                />
              </Grid>
              <Grid size={{ xs: 12, lg: 6 }}>
                <VehicleDistributionCard
                  vehicleCategory={vehicleCategory}
                  loading={dashbordloading}
                />
              </Grid>
              <Grid size={{ xs: 12, lg: 6 }}>
                <CameraListTable
                  cameraData={cameraData}
                  page={page}
                  rowsPerPage={rowsPerPage}
                  total={total}
                  handleChangePage={handleChangePage}
                  handleChangeRowsPerPage={handleChangeRowsPerPage}
                  onViewDetails={handleViewDetails}
                  onViewVideo={handleViewVideo}
                  loading={cameraloading}
                />
              </Grid>
              <Grid size={{ xs: 12, lg: 6 }}>
                {mapConfig && mapConfig.map_provider === "google" ? (
                  <CameraLocationsGoogleMap
                    cameraData={cameraMapData}
                    mapStyle={mapConfig?.map_style}
                    features={mapConfig?.features}
                    api_key={mapConfig?.api_key}
                    total={total}
                  />
                ) : mapConfig ? (
                  <CameraLocationsMap
                    cameraData={cameraMapData}
                    features={mapConfig.features}
                    mapStyle={mapConfig.map_style}
                    total={total}
                  />
                ) :
                  <Card sx={{ p: 2, borderRadius: 0, height: "100%", display: "flex", flexDirection: "column", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
                    <Typography variant="h6" fontWeight={600} mb={1}>
                      Camera Locations
                    </Typography>
                    <Typography variant="h6" fontWeight={600} sx={{ textAlign: 'center', pt: "100px" }}>
                      No records found
                    </Typography>
                  </Card>
                }
              </Grid>
            </Grid>
          </>
        )}
      </DashboardLayout>
      <CameraDetailsModal
        open={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        camera={selectedCamera}
        handleViewVideo={handleViewVideo}
      />

      <VideoFeedModal
        open={videoModalOpen}
        onClose={() =>
          handleCloseStreming({
            camera_id: selectedCamera?.camera_id,
          })
        }
        camera={selectedCamera}
        streamurl={streamInfo}
        streamingonloading={streamingonloading}
        streamingoffloading={streamingoffloading}
      />
    </>
  );
};

export default DashboardPage;