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
import { useEffect, useRef, useState } from 'react';
import { CountSummary, vehicleclassifiedApiResponse, vehicleclassifiedRecord, VehicleClassifiedFilterState } from './types/vehicleclassficationType';
import { INITIAL_FILTER_STATE } from './constants/vehicleclassfication';
import endPoints from '../../Repository/apiConfig';
import { getApi } from '../../Repository/Api';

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
      gradient: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
      description: "Total number of vehicles detected",
    },
    {
      label: "Two Wheeler",
      value: summary.vehicle_counts.two_wheeler,
      icon: violationCountIcon,
      gradient: "linear-gradient(135deg, #ff4081 0%, #ff6b6b 100%)",
      description: "Two wheelers detected",
    },
    {
      label: "Three Wheeler",
      value: summary.vehicle_counts.three_wheeler,
      icon: cameraIcon,
      gradient: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
      description: "Three wheelers detected",
    },
    {
      label: "Four Wheeler",
      value: summary.vehicle_counts.four_wheeler,
      icon: noHelmetIcon,
      gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
      description: "Four wheelers detected",
    },
    {
      label: "Heavy Vehicles",
      value: summary.vehicle_counts.heavy_vehicle,
      icon: tripleRideIcon,
      gradient: "linear-gradient(135deg, #9c27b0 0%, #e040fb 100%)",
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

  const paramsRef = useRef({
    page,
    rowsPerPage,
    appliedFilters,
  });

  const isSameDetectionList = (
    prev: vehicleclassifiedRecord[],
    next: vehicleclassifiedRecord[]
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


  const fetchVehicleClassification = async (
    silent = false,
    overrideParams?: {
      page: number;
      rowsPerPage: number;
      appliedFilters: VehicleClassifiedFilterState;
    }
  ) => {
    const p = overrideParams ?? paramsRef.current;
    await getApi<vehicleclassifiedApiResponse>(
      endPoints.getVehicleClassficationData(
        {
          page: p.page + 1,
          page_size: p.rowsPerPage,
          location_name: p.appliedFilters.locationFilter,
          site_name: p.appliedFilters.siteFilter,
          camera_id: p.appliedFilters.cameraFilter,
          vehicle_type: p.appliedFilters.vehicleTypeFilter,
        }
      ),
      {
        setLoading: silent ? undefined : setLoading,
        useAuth: true,
        errorMsg: "Failed to fetch vehicle classification data!",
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
            setStats(mapCountSummaryToStats(res.data.countsummary));
            setTotal(res.data.live_detections.meta.total);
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
    fetchVehicleClassification(false);
  }, [page, rowsPerPage, appliedFilters]);


  useEffect(() => {
    const interval = setInterval(() => {
      fetchVehicleClassification(true);
    }, 5000);

    return () => clearInterval(interval);
  }, []);



  return (
    <DashboardLayout>
      <Box sx={{ mb: 2 }}>
        <DashboardStats data={stats} />
      </Box>


      <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
        <Grid size={{ xs: 12, lg: 5 }}  >
          <VehicleClassficationCamera
            currentDetection={currentDetection}
            loading={loading}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 7 }}>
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
        </Grid>
      </Grid>
    </DashboardLayout>
  );
};

export default VehicleClassficationPage;