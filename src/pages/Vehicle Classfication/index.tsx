/** @format */

import DashboardLayout from '../../components/layout/DashboardLayout';
import { Box, Grid } from "@mui/material";

import VehicleClassficationCamera from './components/VehicleClassficationCamera';
import VehicleClassficationTable from './components/VehicleClassficationTable';
// import VehicleClassficationCount from './components/VehicleClassficationCount';

import {
  vehicleCountIcon,
  violationCountIcon,
  cameraIcon,
  noHelmetIcon,
  tripleRideIcon,
} from "../../assets/icons";
import { DashboardStats } from '../Dashboard/components';

export interface StatCardItem {
  label: string;
  value: string | number;
  icon: string;
  gradient: string;
}

const dummyStats: StatCardItem[] = [
  {
    label: "Total Detections",
    value: "12,450",
    icon: vehicleCountIcon,
    gradient: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
  },
  {
    label: "Two Wheeler",
    value: "3,200",
    icon: violationCountIcon,
    gradient: "linear-gradient(135deg, #ff4081 0%, #ff6b6b 100%)",
  },
  {
    label: "Three Wheeler",
    value: "4,150",
    icon: cameraIcon,
    gradient: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
  },
  {
    label: "Four Wheeler",
    value: "2,800",
    icon: noHelmetIcon,
    gradient: "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)",
  },
  {
    label: "Heavy Vehicles",
    value: "2,300",
    icon: tripleRideIcon,
    gradient: "linear-gradient(135deg, #9c27b0 0%, #e040fb 100%)",
  },
  // {
  //   label: "Total Cameras",
  //   value: "30",
  //   icon: camera,
  //   gradient: "linear-gradient(135deg, #009688 0%, #4db6ac 100%)",
  // },
];


const VehicleClassficationPage = () => {
    return (
        <DashboardLayout>
            <Box sx={{ mb: 2 }}>
                <DashboardStats data={dummyStats} />
            </Box>

            <Grid container spacing={1} alignItems="stretch" sx={{ mb: 2 }} >
                <Grid size={{ xs: 12, lg: 6 }}  >
                    <VehicleClassficationCamera />
                </Grid>

                <Grid size={{ xs: 12, lg: 6 }}>
                    <VehicleClassficationTable />
                </Grid>
            </Grid>
        </DashboardLayout>
    );
};

export default VehicleClassficationPage;