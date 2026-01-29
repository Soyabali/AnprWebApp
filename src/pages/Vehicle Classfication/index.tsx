/** @format */

import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid } from "@mui/material";

import VehicleClassficationCamera from './components/VehicleClassficationCamera';
import VehicleClassficationTable from './components/VehicleClassficationTable';

import {
  vehicleCountIcon,
  violationCountIcon,
  cameraIcon,
  noHelmetIcon,
  tripleRideIcon,
} from "../../assets/icons";
import { DashboardStats } from '../Dashboard/components';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CountSummary, vehicleclassifiedApiResponse, vehicleclassifiedRecord, VehicleClassifiedFilterState } from './types/vehicleclassficationType';
import { INITIAL_FILTER_STATE } from './constants/vehicleclassfication';
import endPoints from '../../Repository/apiConfig';
import { getApi } from '../../Repository/Api';


import { VehicleClassificationSkelton } from '../../components/Skeleton/LiveMonitoringSkelton';
import { LiveMonitoringTableSkeleton } from '../../components/Skeleton/LiveMonitoringSkelton';
import { StatCardSkeleton } from '../../components/Skeleton/StatCardSkeleton';


export interface StatCardItem {
  label: string;
  value: string | number;
  icon: string;
  gradient: string;
  description: string;
}


const mapCountSummaryToStats = (
  summary: CountSummary
): StatCardItem[] => {
  return [
    {
      label: "Total Detections",
      value: summary.total_detections,
      icon: vehicleCountIcon,
      gradient: "#1976d2",
      description: "All detections",
    },
    {
      label: "Two Wheeler",
      value: summary.vehicle_counts.two_wheeler,
      icon: violationCountIcon,
      gradient: "#2e7d32",
      description: "Two wheelers detected",
    },
    {
      label: "Three Wheeler",
      value: summary.vehicle_counts.three_wheeler,
      icon: cameraIcon,
      gradient: "#ed6c02",
      description: "Three wheelers detected",
    },
    {
      label: "Four Wheeler",
      value: summary.vehicle_counts.four_wheeler,
      icon: noHelmetIcon,
      gradient: "#d32f2f",
      description: "Four wheelers detected",
    },
    {
      label: "Heavy Vehicles",
      value: summary.vehicle_counts.heavy_vehicle,
      icon: tripleRideIcon,
      gradient: "#455a64",
      description: "Heavy vehicles detected",
    },
  ];
};


const VehicleClassficationPage = () => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [currentDetection, setCurrentDetection] = useState<vehicleclassifiedRecord | null>(null);
  const [monitoringData, setMonitoringData] = useState<vehicleclassifiedRecord[]>([]);
  const [stats, setStats] = useState<StatCardItem[]>([]);
  const [appliedFilters, setAppliedFilters] = useState<VehicleClassifiedFilterState>(INITIAL_FILTER_STATE);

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
    (prev: vehicleclassifiedRecord[], next: vehicleclassifiedRecord[]): boolean => {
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



  const fetchVehicleClassification = useCallback(
    async (
      silent = false,
      overrideParams?: {
        page: number;
        rowsPerPage: number;
        appliedFilters: VehicleClassifiedFilterState;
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
      await getApi<vehicleclassifiedApiResponse>(
        endPoints.getVehicleClassficationData(
          {
            page: p.page + 1,
            page_size: p.rowsPerPage,
            location_id: p.appliedFilters.locationFilter,
            site_name: p.appliedFilters.siteFilter,
            camera_id: p.appliedFilters.cameraFilter,
            vehicle_type: p.appliedFilters.vehicleTypeFilter,
          }
        ),
        {
          setLoading: undefined,
          useAuth: true,
          errorMsg: "Failed to fetch vehicle classification data!",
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
              setStats(mapCountSummaryToStats(res.data.countsummary));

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
  }, [page, rowsPerPage, appliedFilters]);

  useEffect(() => {
    fetchVehicleClassification(false);
  }, [page, rowsPerPage, appliedFilters, fetchVehicleClassification]);


  useEffect(() => {
    // Polling interval - only when data is loaded
    const interval = setInterval(() => {
      fetchVehicleClassification(true);
    }, 10000);

    return () => {
      clearInterval(interval);
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
    };
  }, [fetchVehicleClassification]);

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
          <DashboardStats data={stats} />
        )}
      </Box>


      <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
        <Grid size={{ xs: 12, lg: 4.9 }}  >
          {showSkeleton ? (
            <VehicleClassificationSkelton />
          ) : (
            <VehicleClassficationCamera
              currentDetection={currentDetection}
            />
          )}
        </Grid>

        <Grid size={{ xs: 12, lg: 7.1 }}>
          {showSkeleton ? (
            <LiveMonitoringTableSkeleton rows={rowsPerPage} header={6} />
          ) : (
            <VehicleClassficationTable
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

export default VehicleClassficationPage;