# ANPR Frontend - API Documentation

## Overview

This document provides comprehensive documentation for all REST APIs used in the ANPR (Automatic Number Plate Recognition) Frontend application.

**Base URL:** `http://192.168.5.101:8000/api/`

**Authentication:** Bearer token via `Authorization` header  
**Token Storage:** `localStorage.getItem("access_token")`

---

## Table of Contents

1. [Authentication APIs](#1-authentication-apis)
2. [Dashboard APIs](#2-dashboard-apis)
3. [Camera Management APIs](#3-camera-management-apis)
4. [Camera Streaming APIs](#4-camera-streaming-apis)
5. [Live Monitoring APIs](#5-live-monitoring-apis)
6. [Query Records APIs](#6-query-records-apis)
7. [Vehicle Classification APIs](#7-vehicle-classification-apis)
8. [Vehicle Details APIs](#8-vehicle-details-apis)
9. [User Management APIs](#9-user-management-apis)
10. [User Role Management APIs](#10-user-role-management-apis)
11. [Project Management APIs](#11-project-management-apis)
12. [Location Management APIs](#12-location-management-apis)
13. [Site Management APIs](#13-site-management-apis)
14. [Hotlist Management APIs](#14-hotlist-management-apis)
15. [Reports APIs](#15-reports-apis)
16. [Map Management APIs](#16-map-management-apis)
17. [Server Status APIs](#17-server-status-apis)
18. [Alert APIs (REST)](#18-alert-apis-rest)
19. [Export APIs](#19-export-apis)
20. [WebSocket APIs](#20-websocket-apis)

---

## 1. Authentication APIs

### 1.1 Login

| Property | Details |
|----------|---------|
| **Endpoint** | `POST auth/login/` |
| **Purpose** | User login and token generation |
| **Auth Required** | No |
| **Used In** | Login Page |

**Request Payload:**
```typescript
{
  username: string;
  password: string;
}
```

**Response:**
```typescript
{
  access: string;       // JWT access token
  refresh: string;      // JWT refresh token
  token_type: string;   // "Bearer"
}
```

**Working Notes:**
- Tokens are stored in `localStorage` after successful login
- Access token is used for all authenticated API calls
- On 401 errors, session is cleared and user is redirected to login

---

### 1.2 Get Current User Profile

| Property | Details |
|----------|---------|
| **Endpoint** | `GET auth/users/me` |
| **Purpose** | Fetch authenticated user profile |
| **Auth Required** | Yes |
| **Used In** | AuthContext |

**Response:**
```typescript
{
  id: number;
  username: string;
  role: {
    id: number;
    name: string;
    permissions: Permission[];
  };
}
```

**Working Notes:**
- Called automatically on app initialization
- Used to populate user context and check permissions

---

## 2. Dashboard APIs

### 2.1 Dashboard Summary

| Property | Details |
|----------|---------|
| **Endpoint** | `GET dashboard/summary` |
| **Purpose** | Fetch dashboard KPIs and statistics |
| **Auth Required** | Yes |
| **Used In** | Dashboard Page |

**Response:**
```typescript
{
  kpis: {
    platecapured: number;         // Total plates captured
    vehicleclassified: number;    // Total vehicles classified
    totalreports: number;         // Total reports generated
    totalhotlistvehicle: number;  // Total hotlist vehicles
    totaluser: number;            // Total users
    total: number;                // Total count
  };
  vehicleCategory: {
    type: string;
    count: number;
  }[];
  map_management: {
    map_provider: "google" | "leaflet";
    map_style: "roadmap" | "satellite" | "hybrid" | "terrain";
    api_key: string;
    features: {
      geofencing: boolean;
      heatmaps: boolean;
      traffic: boolean;
    };
  };
}
```

**Working Notes:**
- Provides all main dashboard statistics in single call
- Used to populate stat cards and map configuration

---

### 2.2 Vehicle Detection Chart Data

| Property | Details |
|----------|---------|
| **Endpoint** | `GET dashboard/vehicle-detections` |
| **Purpose** | Fetch time-series data for vehicle detection chart |
| **Auth Required** | Yes |
| **Used In** | Dashboard Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `vehicle_type` | string | No | Filter by vehicle type |
| `time_filter` | string | No | Time period: "day", "week", "month", "year" |

**Response:**
```typescript
{
  data: {
    records: {
      label: string;          // Time label (e.g., "Jan", "Mon")
      two_wheeler: number;
      three_wheeler: number;
      four_wheeler: number;
      heavy_vehicle: number;
    }[];
  };
}
```

**Working Notes:**
- Used for rendering the vehicle detection trend chart
- Labels change based on time_filter selection

---

## 3. Camera Management APIs

### 3.1 Get All Cameras

| Property | Details |
|----------|---------|
| **Endpoint** | `GET cameras/get_all` |
| **Purpose** | Fetch paginated camera list with filters |
| **Auth Required** | Yes |
| **Used In** | Dashboard, Camera Management |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number (default: 1) |
| `page_size` | number | No | Items per page (default: 10) |
| `camera_id` | string | No | Filter by camera ID |
| `health_status` | string | No | Filter by status: "online", "offline", "warning", "maintenance" |
| `ip_address` | string | No | Filter by IP address |
| `location_id` | string | No | Filter by location |
| `site_id` | string | No | Filter by site |

**Response:**
```typescript
{
  data: Camera[];
  meta: {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
  };
}

// Camera interface
interface Camera {
  id: number;
  camera_id: string;
  ip_address: string;
  port: number;
  protocol: string;
  username: string;
  password: string;
  channel: number;
  subtype: number;
  fps: number;
  model: string;
  stream_url: string;
  status: "active" | "offline" | "warning" | "maintenance";
  health_status: "online" | "offline" | "warning" | "maintenance";
  site: {
    site_id: string;
    site_name: string;
  };
  location: {
    location_id: string;
    location_name: string;
  };
  created_at: string;
  latitude: number;
  longitude: number;
}
```

**Working Notes:**
- Supports pagination and multiple filter combinations
- Returns nested site and location objects

---

### 3.2 Create Camera

| Property | Details |
|----------|---------|
| **Endpoint** | `POST cameras/create` |
| **Purpose** | Create new camera |
| **Auth Required** | Yes |
| **Used In** | Camera Management |

**Request Payload:**
```typescript
{
  camera_id: string;
  site_id: string | null;
  location_id: string | null;
  stream_url: string;
  latitude: number | null;
  longitude: number | null;
  health_status: "online" | "offline" | "warning" | "maintenance";
}
```

**Response:**
```typescript
{
  message: string;
  data: Camera;
}
```

---

### 3.3 Update Camera

| Property | Details |
|----------|---------|
| **Endpoint** | `PATCH cameras/update/{id}` |
| **Purpose** | Update existing camera |
| **Auth Required** | Yes |
| **Used In** | Camera Management |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string/number | Yes | Camera ID |

**Request Payload:** Same as Create Camera

---

### 3.4 Delete Camera

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE cameras/delete/{id}` |
| **Purpose** | Delete camera |
| **Auth Required** | Yes |
| **Used In** | Camera Management |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string/number | Yes | Camera ID |

---

## 4. Camera Streaming APIs

### 4.1 Start Camera Stream

| Property | Details |
|----------|---------|
| **Endpoint** | `POST camera/streaming/{camera_id}/start` |
| **Purpose** | Start camera live stream |
| **Auth Required** | Yes |
| **Used In** | Dashboard, Camera Management |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `camera_id` | string | Yes | Camera ID |

**Response:**
```typescript
{
  message: string;
  data: {
    camera_id: string;
    stream_status: "running" | "stopped";
    protocol: "ws" | "http";
    ws_url: string;           // WebSocket URL for stream
    fps: number;
  };
}
```

**Working Notes:**
- Returns WebSocket URL to connect for video frames
- Use ws_url to establish WebSocket connection for real-time video

---

### 4.2 Stop Camera Stream

| Property | Details |
|----------|---------|
| **Endpoint** | `POST camera/streaming/{camera_id}/stop` |
| **Purpose** | Stop camera live stream |
| **Auth Required** | Yes |
| **Used In** | Dashboard, Camera Management |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `camera_id` | string | Yes | Camera ID |

---

## 5. Live Monitoring APIs

### 5.1 Get Live Monitoring Data

| Property | Details |
|----------|---------|
| **Endpoint** | `GET plate-records/live-monitoring` |
| **Purpose** | Fetch real-time plate detection data |
| **Auth Required** | Yes |
| **Used In** | Live Monitoring Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `location_id` | string | No | Filter by location |
| `site_id` | string | No | Filter by site |
| `camera_id` | string | No | Filter by camera |

**Response:**
```typescript
{
  data: {
    current_detection: DetectionRecord;  // Most recent detection
    live_detections: {
      records: DetectionRecord[];
      meta: PaginationMeta;
    };
  };
  counts: {
    today: number;
    week: number;
    month: number;
    year: number;
  };
}

interface DetectionRecord {
  id: string;
  registration_number: string;
  license_plate_image: string;
  vehicle_image: string;
  vehicle_type: string;
  vehicle_make: string | null;
  vehicle_model: string | null;
  captured_at: string;
  camera: {
    camera_id: string;
    site: {
      site_id: string;
      site_name: string;
    };
    location: {
      location_id: string;
      location_name: string;
    };
  };
}
```

**Working Notes:**
- `current_detection` shows the most recent capture for display
- Use with polling or WebSocket for real-time updates

---

## 6. Query Records APIs

### 6.1 Get Query Records

| Property | Details |
|----------|---------|
| **Endpoint** | `GET plate-records/query-records` |
| **Purpose** | Search historical plate records |
| **Auth Required** | Yes |
| **Used In** | Query Records Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `from_date` | number | No | Start timestamp (epoch ms) |
| `to_date` | number | No | End timestamp (epoch ms) |
| `registration_number` | string | No | Search by plate number |
| `vehicle_type` | string | No | Filter by vehicle type |
| `location_id` | string | No | Filter by location |
| `site_id` | string | No | Filter by site |
| `camera_id` | string | No | Filter by camera |

**Response:**
```typescript
{
  records: QueryRecord[];
  meta: {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
  };
}
```

**Working Notes:**
- Date filters use epoch timestamps in milliseconds
- Supports flexible search across multiple fields

---

## 7. Vehicle Classification APIs

### 7.1 Get Vehicle Classification Data

| Property | Details |
|----------|---------|
| **Endpoint** | `GET vehicle-classification/live-monitoring` |
| **Purpose** | Fetch vehicle classification data |
| **Auth Required** | Yes |
| **Used In** | Vehicle Classification Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `location_id` | string | No | Filter by location |
| `site_name` | string | No | Filter by site name |
| `camera_id` | string | No | Filter by camera |
| `vehicle_type` | string | No | Filter by type |

**Response:**
```typescript
{
  data: {
    countsummary: {
      total_detections: number;
      vehicle_counts: {
        two_wheeler: number;
        three_wheeler: number;
        four_wheeler: number;
        heavy_vehicle: number;
      };
      total_cameras: number;
    };
    current_detection: VehicleClassificationRecord;
    live_detections: {
      records: VehicleClassificationRecord[];
      meta: PaginationMeta;
    };
  };
}
```

---

## 8. Vehicle Details APIs

### 8.1 Get Vehicle Details

| Property | Details |
|----------|---------|
| **Endpoint** | `GET vehicles/{id}` |
| **Purpose** | Fetch detailed vehicle information by registration number |
| **Auth Required** | Yes |
| **Used In** | Vehicle Details Page |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Registration number |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `search` | string | No | Search term |
| `duration` | string | No | Duration filter |
| `from_date` | number | No | Start timestamp |
| `to_date` | number | No | End timestamp |
| `location_id` | string | No | Filter by location |
| `site_id` | string | No | Filter by site |
| `camera_id` | string | No | Filter by camera |

**Response:**
```typescript
{
  data: {
    detection_summary: {
      today: number;
      this_week: number;
      this_month: number;
      this_year: number;
      total_records: number;
    };
    detection_records: {
      records: VehicleDetailRecord[];
      meta: PaginationMeta;
    };
  };
  meta: PaginationMeta;
}
```

---

### 8.2 Update Registration Number

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT vehicles/{id}/update-plate-text` |
| **Purpose** | Correct OCR-detected plate number |
| **Auth Required** | Yes |
| **Used In** | Vehicle Details Page |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Original registration number |

**Request Payload:**
```typescript
{
  new_plate_text: string;
}
```

**Working Notes:**
- Used when OCR made errors in plate detection
- Updates all records with the new plate number

---

## 9. User Management APIs

### 9.1 Get All Users

| Property | Details |
|----------|---------|
| **Endpoint** | `GET auth/users` |
| **Purpose** | Fetch paginated user list |
| **Auth Required** | Yes |
| **Used In** | User Management Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `search` | string | No | Search by username |
| `role_id` | string | No | Filter by role |

**Response:**
```typescript
{
  data: User[];
  pagination: {
    page: number;
    page_size: number;
    total: number;
    total_pages: number;
  };
}

interface User {
  id: string;
  username: string;
  password_hash: string;
  role_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  role: Role;
}
```

---

### 9.2 Create User

| Property | Details |
|----------|---------|
| **Endpoint** | `POST auth/create_users` |
| **Purpose** | Create new user |
| **Auth Required** | Yes |
| **Used In** | User Management Page |

**Request Payload:**
```typescript
{
  username: string;
  password: string;
  role_id: string;
}
```

---

### 9.3 Update User

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT auth/users/{id}` |
| **Purpose** | Update existing user |
| **Auth Required** | Yes |
| **Used In** | User Management Page |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | User ID |

---

### 9.4 Delete User

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE auth/delete_users/{id}` |
| **Purpose** | Delete user |
| **Auth Required** | Yes |
| **Used In** | User Management Page |

---

## 10. User Role Management APIs

### 10.1 Get All Roles

| Property | Details |
|----------|---------|
| **Endpoint** | `GET auth/roles/` |
| **Purpose** | Fetch all user roles |
| **Auth Required** | Yes |
| **Used In** | User Role Management Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `search` | string | No | Search term |

**Response:**
```typescript
{
  data: UserRole[];
  pagination: {
    page: number;
    page_size: number;
    total: number;
    total_pages: number;
  };
}

interface UserRole {
  id: string;
  name: string;
  created_at: string;
  permissions: string[];
}
```

---

### 10.2 Create Role

| Property | Details |
|----------|---------|
| **Endpoint** | `POST auth/roles` |
| **Purpose** | Create new role |
| **Auth Required** | Yes |

**Request Payload:**
```typescript
{
  name: string;
  permissions: string[];
}
```

---

### 10.3 Update Role

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT auth/roles/{id}` |
| **Purpose** | Update role |
| **Auth Required** | Yes |

---

### 10.4 Delete Role

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE auth/roles/{id}` |
| **Purpose** | Delete role |
| **Auth Required** | Yes |

---

## 11. Project Management APIs

### 11.1 Get All Projects

| Property | Details |
|----------|---------|
| **Endpoint** | `GET cameras/project/get/` |
| **Purpose** | Fetch all projects |
| **Auth Required** | Yes |
| **Used In** | Project Management Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `search` | string | No | Search term |

**Response:**
```typescript
{
  data: {
    id: string;
    name: string;
    created_at: string;
  }[];
  meta: {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
  };
}
```

---

### 11.2 Create Project

| Property | Details |
|----------|---------|
| **Endpoint** | `POST cameras/project/create` |
| **Purpose** | Create new project |
| **Auth Required** | Yes |

**Request Payload:**
```typescript
{
  name: string;
}
```

---

### 11.3 Update Project

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT cameras/project/update/{id}` |
| **Purpose** | Update project |
| **Auth Required** | Yes |

---

### 11.4 Delete Project

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE cameras/project/delete/{id}` |
| **Purpose** | Delete project |
| **Auth Required** | Yes |

---

## 12. Location Management APIs

### 12.1 Get All Locations

| Property | Details |
|----------|---------|
| **Endpoint** | `GET cameras/location/get` |
| **Purpose** | Fetch all locations |
| **Auth Required** | Yes |
| **Used In** | Location Management Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `search` | string | No | Search term |
| `project_id` | string | No | Filter by project |

**Response:**
```typescript
{
  data: {
    id: string;
    name: string;
    project_id: string;
    project_name: string;
    created_at: string;
  }[];
  meta: PaginationMeta;
}
```

---

### 12.2 Create Location

| Property | Details |
|----------|---------|
| **Endpoint** | `POST cameras/location/create` |
| **Purpose** | Create new location |
| **Auth Required** | Yes |

**Request Payload:**
```typescript
{
  name: string;
  project_id: string;
}
```

---

### 12.3 Update Location

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT cameras/location/update/{id}` |
| **Purpose** | Update location |
| **Auth Required** | Yes |

---

### 12.4 Delete Location

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE cameras/location/delete/{id}` |
| **Purpose** | Delete location |
| **Auth Required** | Yes |

---

## 13. Site Management APIs

### 13.1 Get All Sites

| Property | Details |
|----------|---------|
| **Endpoint** | `GET cameras/site/get` |
| **Purpose** | Fetch all sites |
| **Auth Required** | Yes |
| **Used In** | Site Management Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `search` | string | No | Search term |
| `location_id` | string | No | Filter by location |

**Response:**
```typescript
{
  data: {
    site: {
      site_id: string;
      site_name: string;
    };
    location: {
      location_id: string;
      location_name: string;
    };
    created_at: string;
  }[];
  meta: PaginationMeta;
}
```

---

### 13.2 Create Site

| Property | Details |
|----------|---------|
| **Endpoint** | `POST cameras/site/create` |
| **Purpose** | Create new site |
| **Auth Required** | Yes |

**Request Payload:**
```typescript
{
  name: string;
  location_id: string;
}
```

---

### 13.3 Update Site

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT cameras/site/update/{id}` |
| **Purpose** | Update site |
| **Auth Required** | Yes |

---

### 13.4 Delete Site

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE cameras/site/delete/{id}` |
| **Purpose** | Delete site |
| **Auth Required** | Yes |

---

## 14. Hotlist Management APIs

### 14.1 Get All Hotlist Vehicles

| Property | Details |
|----------|---------|
| **Endpoint** | `GET all/hotlist` |
| **Purpose** | Fetch hotlist vehicles |
| **Auth Required** | Yes |
| **Used In** | Hotlist Management Page |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `from_date` | string | No | Start date |
| `to_date` | string | No | End date |
| `alert_enabled` | boolean | No | Filter by alert status |
| `status` | string | No | Filter: "active", "inactive" |
| `vehicle_type` | string | No | Filter by vehicle type |
| `search` | string | No | Search by registration |

**Response:**
```typescript
{
  records: HotlistVehicleRecord[];
  meta: PaginationMeta;
}

interface HotlistVehicleRecord {
  id: string;
  registration_number: string;
  vehicle_make: string | null;
  vehicle_model: string | null;
  vehicle_color: string | null;
  vehicle_type: string;
  reason: string;
  notes: string;
  alert_enabled: boolean;
  added_date: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
  last_seen: string | null;
  last_seen_location: string | null;
  detections_count: number;
  vehicle_image: string | null;
}
```

---

### 14.2 Add to Hotlist

| Property | Details |
|----------|---------|
| **Endpoint** | `POST add/hotlist` |
| **Purpose** | Add vehicle to hotlist |
| **Auth Required** | Yes |

**Request Payload:**
```typescript
{
  registration_number: string;
  vehicle_make: string | null;
  vehicle_model: string | null;
  vehicle_color: string;
  vehicle_type: string;
  reason: string;
  notes: string;
  alert_enabled: boolean | null;
  vehicle_image: File | string | null;  // FormData for file upload
}
```

**Working Notes:**
- Use `FormData` for requests with vehicle image
- Image is optional

---

### 14.3 Update Hotlist Entry

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT update/hotlist/{id}` |
| **Purpose** | Update hotlist entry |
| **Auth Required** | Yes |

---

### 14.4 Delete from Hotlist

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE delete/hotlist/{id}` |
| **Purpose** | Remove vehicle from hotlist |
| **Auth Required** | Yes |

---

### 14.5 Toggle Hotlist Alert

| Property | Details |
|----------|---------|
| **Endpoint** | `PATCH all/hotlist/{id}/alert` |
| **Purpose** | Enable/disable alert for hotlist entry |
| **Auth Required** | Yes |

**Request Payload:**
```typescript
{
  alert_enabled: boolean;
}
```

**Working Notes:**
- Quick toggle for alert status without full update

---

## 15. Reports APIs

### 15.1 Filter Preview

| Property | Details |
|----------|---------|
| **Endpoint** | `POST reports/filter-preview` |
| **Purpose** | Preview report with applied filters |
| **Auth Required** | Yes |
| **Used In** | Reports Page |

**Request Payload:**
```typescript
{
  report_type: string;
  filters: {
    vehicle_type?: string;
    site_id?: string;
    location_id?: string;
    camera_id?: string;
    from_date?: string | null;
    to_date?: string | null;
    search_text?: string;
  } | null;
}
```

**Response:**
```typescript
{
  status: "success" | "error";
  message: string;
  record_count: number;
  filters_applied: FiltersApplied;
  preview_id: string;      // Use for generate
}
```

**Working Notes:**
- Returns `preview_id` required for report generation
- Shows count of records matching filters

---

### 15.2 Generate Report

| Property | Details |
|----------|---------|
| **Endpoint** | `POST reports/generate` |
| **Purpose** | Generate report file |
| **Auth Required** | Yes |

**Request Payload:**
```typescript
{
  report_format: "csv" | "pdf" | "excel";
  preview_id: string;   // From filter-preview
}
```

**Working Notes:**
- Triggers async report generation
- Report appears in download history when complete

---

### 15.3 Get Download History

| Property | Details |
|----------|---------|
| **Endpoint** | `GET reports/download-history` |
| **Purpose** | Fetch generated reports list |
| **Auth Required** | Yes |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number |
| `page_size` | number | No | Items per page |
| `from_date` | number | No | Start timestamp |
| `to_date` | number | No | End timestamp |
| `file_type` | string | No | Filter: "csv", "pdf", "excel" |
| `status` | string | No | Filter: "pending", "processing", "completed", "failed" |
| `search` | string | No | Search term |

**Response:**
```typescript
{
  history: ReportHistoryRecord[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

interface ReportHistoryRecord {
  report_id: string;
  file_name: string;
  file_type: "csv" | "pdf" | "excel";
  status: "pending" | "processing" | "completed" | "failed";
  file_size: string;
  record_count: number;
  created_at: string;
  download_url: string;
}
```

---

### 15.4 Download Report

| Property | Details |
|----------|---------|
| **Endpoint** | `GET reports/download/{id}` |
| **Purpose** | Download generated report file |
| **Auth Required** | Yes |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Report ID |

**Response:** Binary file (blob)

**Working Notes:**
- Set `responseType: 'blob'` in axios config
- Trigger download using browser's download API

---

### 15.5 Delete Report

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE reports/delete/{id}` |
| **Purpose** | Delete generated report |
| **Auth Required** | Yes |

---

## 16. Map Management APIs

### 16.1 Get Map Configuration

| Property | Details |
|----------|---------|
| **Endpoint** | `GET maps/config` |
| **Purpose** | Fetch map provider settings |
| **Auth Required** | Yes |
| **Used In** | Map Management, Dashboard |

**Response:**
```typescript
{
  id: string;
  map_provider: "google" | "leaflet";
  api_key?: string;
  map_style: "roadmap" | "satellite" | "hybrid" | "terrain" | "dark";
  defaultZoom: number;
  defaultCenter: {
    lat: number;
    lng: number;
  };
  features: {
    geofencing: boolean;
    heatmaps: boolean;
    traffic: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

---

### 16.2 Create Map Configuration

| Property | Details |
|----------|---------|
| **Endpoint** | `POST maps/config` |
| **Purpose** | Create initial map config |
| **Auth Required** | Yes |

**Request Payload:** Same as response structure

---

### 16.3 Update Map Configuration

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT maps/config` |
| **Purpose** | Update map settings |
| **Auth Required** | Yes |

**Working Notes:**
- Single config per system
- API key required for Google Maps provider

---

## 17. Server Status APIs

### 17.1 System Overview

| Property | Details |
|----------|---------|
| **Endpoint** | `GET server/overview` |
| **Purpose** | Fetch system stats overview |
| **Auth Required** | Yes |
| **Used In** | System Settings Page |

---

### 17.2 Detailed Server Status

| Property | Details |
|----------|---------|
| **Endpoint** | `GET server/status` |
| **Purpose** | Fetch detailed server health metrics |
| **Auth Required** | Yes |
| **Used In** | Server Status Page |

**Response:**
```typescript
{
  system: {
    cpu: {
      system_usage_percent: number;
      system_free_percent: number;
      total_cores: number;
      used_cores: number;
    };
    memory: {
      total_gb: number;
      used_gb: number;
      available_gb: number;
      usage_percent: number;
    };
    disk: {
      total_gb: number;
      used_gb: number;
      free_gb: number;
      usage_percent: number;
    };
    gpu: {
      name: string;
      vendor: string;
      driver_version: string;
      cuda_version: string | null;
      memory: {
        total_gb: number;
        used_gb: number;
        free_gb: number;
        usage_percent: number;
      };
      utilization: {
        gpu_percent: number;
        memory_percent: number;
      };
      temperature_celsius: number;
      power: {
        draw_watts: number | null;
        limit_watts: number | null;
      };
      status: string;
    };
    os: {
      system: string;
      distribution: string;
      kernel: string;
      architecture: string;
      uptime_seconds: number;
    };
  };
  process: {
    name: string;
    pid: number;
    cpu_percent: number;
    memory_percent: number;
    threads: number;
    uptime_seconds: number;
  };
  status: "ok" | "error" | "warning";
  timestamp: number;
}
```

**Working Notes:**
- Shows real-time system resource usage
- Includes GPU stats for ANPR processing monitoring

---

## 18. Alert APIs (REST)

### 18.1 Get All Alerts

| Property | Details |
|----------|---------|
| **Endpoint** | `GET api/alerts/all_alerts` |
| **Purpose** | Fetch all hotlist alerts |
| **Auth Required** | Yes |
| **Used In** | AlertContext |

**Response:**
```typescript
{
  success: boolean;
  data: HotlistAlert[];
}

interface HotlistAlert {
  alert_id: string;
  alert_type: "hotlist" | "violation" | "system" | "custom";
  severity: "info" | "warning" | "error" | "critical";
  status: "pending" | "acknowledged" | "resolved" | "ignored";
  title: string;
  description: string;
  vehicle: {
    plate_number: string;
    confidence: number;
    type: string;
    make: string;
    model: string;
    color: string | null;
  };
  camera: {
    camera_id: string;
    location_id: string;
    location_name: string;
    site_id: string;
    site_name: string;
  };
  hotlist: {
    hotlist_id: string;
  };
  media: {
    image_url: string | null;
  };
  audit: {
    created_at: string;
    updated_at: string;
    acknowledged_by: string | null;
    acknowledged_at: string | null;
  };
}
```

---

### 18.2 Get Recent Alerts

| Property | Details |
|----------|---------|
| **Endpoint** | `GET api/alerts/recent?limit={limit}` |
| **Purpose** | Fetch most recent alerts |
| **Auth Required** | Yes |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `limit` | number | No | Max alerts to return (default: 20) |

---

### 18.3 Update Alert

| Property | Details |
|----------|---------|
| **Endpoint** | `PUT api/alerts/update_alert/{alertId}` |
| **Purpose** | Update alert status |
| **Auth Required** | Yes |

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `alertId` | string | Yes | Alert ID |

**Request Payload:**
```typescript
{
  status: "pending" | "acknowledged" | "resolved" | "ignored";
  acknowledged_by: string;
  acknowledged_at: string;   // ISO timestamp
  notes?: string;
}
```

---

### 18.4 Delete Alert

| Property | Details |
|----------|---------|
| **Endpoint** | `DELETE api/alerts/delete_alert/{alertId}` |
| **Purpose** | Delete alert |
| **Auth Required** | Yes |

---

## 19. Export APIs

### 19.1 Export Users

| Property | Details |
|----------|---------|
| **Endpoint** | `GET auth/export/user_report` |
| **Purpose** | Export users to file |
| **Auth Required** | Yes |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `report_type` | string | Yes | "excel", "csv", or "pdf" |

---

### 19.2 Export Cameras

| Property | Details |
|----------|---------|
| **Endpoint** | `GET cameras/export/report` |
| **Purpose** | Export cameras to file |
| **Auth Required** | Yes |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `report_type` | string | Yes | "excel", "csv", or "pdf" |
| `camera_id` | string | No | Filter by camera |
| `health_status` | string | No | Filter by status |
| `ip_address` | string | No | Filter by IP |
| `location_id` | string | No | Filter by location |
| `site_id` | string | No | Filter by site |

---

### 19.3 Export Locations

| Property | Details |
|----------|---------|
| **Endpoint** | `GET cameras/export/location_report` |
| **Purpose** | Export locations to file |
| **Auth Required** | Yes |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `report_type` | string | Yes | "excel", "csv", or "pdf" |

---

### 19.4 Export Projects

| Property | Details |
|----------|---------|
| **Endpoint** | `GET cameras/export/project_report` |
| **Purpose** | Export projects to file |
| **Auth Required** | Yes |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `report_type` | string | Yes | "excel", "csv", or "pdf" |

---

### 19.5 Export Hotlist

| Property | Details |
|----------|---------|
| **Endpoint** | `GET export/hotlist_report` |
| **Purpose** | Export hotlist to file |
| **Auth Required** | Yes |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `report_type` | string | Yes | "excel", "csv", or "pdf" |

---

## 20. WebSocket APIs

### 20.1 Alert WebSocket

**Connection URL:** `ws://192.168.5.101:8000/ws/alerts`

**Purpose:** Real-time hotlist alert notifications

**Events:**

| Event | Direction | Description |
|-------|-----------|-------------|
| `alert_created` | Server → Client | New hotlist match detected |
| `alert_acknowledged` | Client → Server | Client acknowledges alert |

**Message Format:**
```typescript
{
  event: string;
  version: string;
  source: string;
  timestamp: string;   // ISO format
  data: any;
}
```

**Working Notes:**
- Reconnects automatically with exponential backoff
- Used alongside REST API for hybrid approach
- Sound notification plays on new critical alerts

---

## Quick Reference Table

| Category | Method | Endpoint | Page/Component |
|----------|--------|----------|----------------|
| **Auth** | POST | `auth/login/` | Login |
| **Auth** | GET | `auth/users/me` | AuthContext |
| **Dashboard** | GET | `dashboard/summary` | Dashboard |
| **Dashboard** | GET | `dashboard/vehicle-detections` | Dashboard |
| **Cameras** | GET | `cameras/get_all` | Dashboard, Camera Management |
| **Cameras** | POST | `cameras/create` | Camera Management |
| **Cameras** | PATCH | `cameras/update/{id}` | Camera Management |
| **Cameras** | DELETE | `cameras/delete/{id}` | Camera Management |
| **Streaming** | POST | `camera/streaming/{id}/start` | Dashboard, Camera Management |
| **Streaming** | POST | `camera/streaming/{id}/stop` | Dashboard, Camera Management |
| **Live Monitoring** | GET | `plate-records/live-monitoring` | Live Monitoring |
| **Query Records** | GET | `plate-records/query-records` | Query Records |
| **Vehicle Classification** | GET | `vehicle-classification/live-monitoring` | Vehicle Classification |
| **Vehicle Details** | GET | `vehicles/{id}` | Vehicle Details |
| **Vehicle Details** | PUT | `vehicles/{id}/update-plate-text` | Vehicle Details |
| **Users** | GET | `auth/users` | User Management |
| **Users** | POST | `auth/create_users` | User Management |
| **Users** | PUT | `auth/users/{id}` | User Management |
| **Users** | DELETE | `auth/delete_users/{id}` | User Management |
| **Roles** | GET | `auth/roles/` | User Role Management |
| **Roles** | POST | `auth/roles` | User Role Management |
| **Roles** | PUT | `auth/roles/{id}` | User Role Management |
| **Roles** | DELETE | `auth/roles/{id}` | User Role Management |
| **Projects** | GET | `cameras/project/get/` | Project Management |
| **Projects** | POST | `cameras/project/create` | Project Management |
| **Projects** | PUT | `cameras/project/update/{id}` | Project Management |
| **Projects** | DELETE | `cameras/project/delete/{id}` | Project Management |
| **Locations** | GET | `cameras/location/get` | Location Management |
| **Locations** | POST | `cameras/location/create` | Location Management |
| **Locations** | PUT | `cameras/location/update/{id}` | Location Management |
| **Locations** | DELETE | `cameras/location/delete/{id}` | Location Management |
| **Sites** | GET | `cameras/site/get` | Site Management |
| **Sites** | POST | `cameras/site/create` | Site Management |
| **Sites** | PUT | `cameras/site/update/{id}` | Site Management |
| **Sites** | DELETE | `cameras/site/delete/{id}` | Site Management |
| **Hotlist** | GET | `all/hotlist` | Hotlist Management |
| **Hotlist** | POST | `add/hotlist` | Hotlist Management |
| **Hotlist** | PUT | `update/hotlist/{id}` | Hotlist Management |
| **Hotlist** | DELETE | `delete/hotlist/{id}` | Hotlist Management |
| **Hotlist** | PATCH | `all/hotlist/{id}/alert` | Hotlist Management |
| **Reports** | POST | `reports/filter-preview` | Reports |
| **Reports** | POST | `reports/generate` | Reports |
| **Reports** | GET | `reports/download-history` | Reports |
| **Reports** | GET | `reports/download/{id}` | Reports |
| **Reports** | DELETE | `reports/delete/{id}` | Reports |
| **Maps** | GET | `maps/config` | Map Management |
| **Maps** | POST | `maps/config` | Map Management |
| **Maps** | PUT | `maps/config` | Map Management |
| **Server** | GET | `server/overview` | System Settings |
| **Server** | GET | `server/status` | Server Status |
| **Exports** | GET | `auth/export/user_report` | User Management |
| **Exports** | GET | `cameras/export/report` | Camera Management |
| **Exports** | GET | `cameras/export/location_report` | Location Management |
| **Exports** | GET | `cameras/export/project_report` | Project Management |
| **Exports** | GET | `export/hotlist_report` | Hotlist Management |
| **Alerts** | GET | `api/alerts/all_alerts` | AlertContext |
| **Alerts** | GET | `api/alerts/recent` | AlertContext |
| **Alerts** | PUT | `api/alerts/update_alert/{id}` | AlertContext |
| **Alerts** | DELETE | `api/alerts/delete_alert/{id}` | AlertContext |

---

## Error Handling

All APIs return standardized error responses:

```typescript
// Error Response Format
{
  message: string;
  detail?: string;
  status?: number;
}
```

### HTTP Status Codes

| Code | Description | Action |
|------|-------------|--------|
| 200 | Success | Request completed |
| 201 | Created | Resource created |
| 400 | Bad Request | Check request payload |
| 401 | Unauthorized | Session expired, redirect to login |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Backend issue |

### Frontend Error Handling

```typescript
// Error handling in Api.ts
if (status === 401 && useAuth) {
  showToast("Session expired. Please login again.", "error");
  sessionStorage.clear();
  return null;
}
```

---

## Configuration Files

### Base URL Configuration
- **File:** `src/components/BaseURl/BaseUrl.ts`
- **Current:** `http://192.168.5.101:8000/api/`

### API Endpoints
- **File:** `src/Repository/apiConfig.ts`
- Contains all endpoint definitions

### API Methods
- **File:** `src/Repository/Api.ts`
- Contains `getApi`, `postApi`, `putApi`, `patchApi`, `deleteApi` wrappers

---

*Last Updated: March 2026*
