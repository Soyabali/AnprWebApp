/** @format */
import React, { lazy } from "react";
import type { LazyExoticComponent, } from "react";
import ProjectManagement from "../pages/System Settings/Project Management/ProjectManagement";


const LoginPage = lazy(() => import("../pages/Login"));
const DashboardPage = lazy(() => import("../pages/Dashboard"));
const LiveMonitoringPage = lazy(() => import("../pages/Live Monitoring"));
const QueryRecordsPage = lazy(() => import("../pages/Query Records"));
const ReportsPage = lazy(() => import("../pages/Reports"));
const SystemSettingsPage = lazy(() => import("../pages/System Settings"));
const CameraManagement = lazy(() => import("../pages/System Settings/Camera Management/CameraManagement"));
const UserManagement = lazy(() => import("../pages/System Settings/User Management/UserManagement"));
const UserRoleManagement = lazy(() => import("../pages/System Settings/User Management/UserRoleManagement"));
const Vehicledetails = lazy(() => import("../pages/Vehicle Details"));
const VehicleClassficationPage = lazy(() => import("../pages/Vehicle Classfication"));
const HotlistManagement = lazy(() => import("../pages/System Settings/Hotlist Management/HotlistManagement"));
const LocationManagement = lazy(() => import("../pages/System Settings/Location & Site Management/LocationManagement"));
const SiteManagement = lazy(() => import("../pages/System Settings/Location & Site Management/SiteManagement"));
const MapManagement = lazy(() => import("../pages/System Settings/Map Management/MapManagement"));
const ServerStatusPage = lazy(() => import("../pages/System Settings/Server Status/ServerStatusPage"));
const AIAlgorithmManagement = lazy(() => import("../pages/System Settings/AI Algorithm Management/AIAlgorithmManagement"));


export interface AppRoute {
  route: string;
  component: LazyExoticComponent<React.FC> | React.FC;
}

const allRoutes: AppRoute[] = [
  {
    route: "/",
    component: LoginPage,
  },
  {
    route: "/dashboard",
    component: DashboardPage,
  },
  {
    route: "/live-monitoring",
    component: LiveMonitoringPage,
  },
  {
    route: "/query-records",
    component: QueryRecordsPage,
  },
  {
    route: "/reports",
    component: ReportsPage,
  },
  {
    route: "/system-settings",
    component: SystemSettingsPage,
  },
  {
    route: "/system-settings/camera-management",
    component: CameraManagement,
  },
  {
    route: "/system-settings/user-management",
    component: UserManagement,
  },
  {
    route: "/system-settings/user-management/roles",
    component: UserRoleManagement,
  },
  {
    route: "/system-settings/hotlist-management",
    component: HotlistManagement,
  },
  {
    route: "/system-settings/location-management",
    component: LocationManagement,
  },
  {
    route: "/system-settings/project-management",
    component: ProjectManagement,
  },
  {
    route: "/system-settings/location-management/site",
    component: SiteManagement,
  },
  {
    route: "/system-settings/map-management",
    component: MapManagement,
  },
  {
    route: "/system-settings/server-status",
    component: ServerStatusPage,
  },
  {
    route: "/system-settings/ai-algorithm-management",
    component: AIAlgorithmManagement,
  },
  {
    route: "/vehicle-details/:id",
    component: Vehicledetails,
  },
  {
    route: "/vehicle-classification",
    component: VehicleClassficationPage,
  },
];

export default allRoutes;
