
type SortDir = "asc" | "desc";

type ID = string | number;

/* ------------------------------------
   API Endpoints
------------------------------------- */

const endPoints = {
    /* -------- Auth -------- */

    loginAdmin: "auth/login/",
    getProfile: "auth/users/me",

    /* -------- Dashboard -------- */


    /* -------- Monitoring -------- */

    getallMonitoringData: (
        page?: number,
        page_size?: number,
        start_ts?: string,
        end_ts?: string,
        violation_type?: string,
        location_id?: ID,
        camera_id?: ID,
        min_composite?: number,
        max_composite?: number,
        site_name?: string,
        plate_text?: string,
        min_quality?: number,
        q?: string,
        sort_by?: string,
        sort_dir?: SortDir
    ): string =>
        `plate_records?${page ? `page=${page}&` : ""}${page_size ? `page_size=${page_size}&` : ""}${start_ts ? `start_ts=${start_ts}&` : ""}${end_ts ? `end_ts=${end_ts}&` : ""}${site_name ? `site_name=${site_name}&` : ""}${violation_type ? `violation_type=${violation_type}&` : ""}${location_id ? `location_id=${location_id}&` : ""}${camera_id ? `camera_id=${camera_id}&` : ""}${plate_text ? `plate_text=${plate_text}&` : ""}${min_quality ? `min_quality=${min_quality}&` : ""}${min_composite ? `min_composite=${min_composite}&` : ""}${max_composite ? `max_composite=${max_composite}&` : ""}${q ? `q=${q}&` : ""}${sort_by ? `sort_by=${sort_by}&` : ""}${sort_dir ? `sort_dir=${sort_dir}` : ""}`,

    getallpdfMonitoringData: (
        start_ts?: string,
        end_ts?: string,
        violation_type?: string,
        location_id?: ID,
        camera_id?: ID,
        site_name?: string,
        plate_text?: string,
        min_composite?: number,
        max_composite?: number
    ): string =>
        `plate_records/export/pdf?${start_ts ? `start_ts=${start_ts}&` : ""}${end_ts ? `end_ts=${end_ts}&` : ""}${site_name ? `site_name=${site_name}&` : ""}${violation_type ? `violation_type=${violation_type}&` : ""}${location_id ? `location_id=${location_id}&` : ""}${camera_id ? `camera_id=${camera_id}&` : ""}${plate_text ? `plate_text=${plate_text}&` : ""}${min_composite ? `min_composite=${min_composite}&` : ""}${max_composite ? `max_composite=${max_composite}&` : ""}`,

    getallexcelMonitoringData: (
        start_ts?: string,
        end_ts?: string,
        violation_type?: string,
        location_id?: ID,
        camera_id?: ID,
        site_name?: string,
        plate_text?: string,
        min_composite?: number,
        max_composite?: number
    ): string =>
        `plate_records/export/excel?${start_ts ? `start_ts=${start_ts}&` : ""}${end_ts ? `end_ts=${end_ts}&` : ""}${site_name ? `site_name=${site_name}&` : ""}${violation_type ? `violation_type=${violation_type}&` : ""}${location_id ? `location_id=${location_id}&` : ""}${camera_id ? `camera_id=${camera_id}&` : ""}${plate_text ? `plate_text=${plate_text}&` : ""}${min_composite ? `min_composite=${min_composite}&` : ""}${max_composite ? `max_composite=${max_composite}&` : ""}`,


    /* -------- System / Export -------- */

    getsystemdata: "system-status",
    downloadpdfCamera: "cameras/export/pdf",
    downloadexcelCamera: "cameras/export/excel",

    /* -------- Users & Cameras & locatin & sites -------- */

    getallUserData: "auth/users",
    getallUserRoleData: "auth/roles/",

    getallProjectData: "cameras/project/get/",
    getMapConfig: "maps/config",

    getallLocationsData: (page?: number, limit?: number): string =>
        `cameras/location/get?page=${page}&page_size=${limit}`,
    getallSitesData: (page?: number, limit?: number,): string =>
        `cameras/site/get?page=${page}&page_size=${limit}`,


    getallCameraData: (
        params: {
            page?: number;
            page_size?: number;
            camera_id?: string;
            health_status?: string;
            ip_address?: number;
            location_id?: string;
            site_id?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `cameras/get_all?${query}`;
    },


    getallHotlistData: (
        params: {
            page?: number;
            page_size?: number;
            from_date?: string;
            to_date?: string;
            alert_enabled?: boolean | '';
            status?: string;
            vehicle_type?: string;
            search?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `all/hotlist?${query}`;
    },



    getliveMontoringData: (
        params: {
            page?: number;
            page_size?: number;
            location_name?: string;
            site_name?: string;
            camera_id?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `plate-records/live-monitoring?${query}`;
    },

    getVehicleClassficationData: (
        params: {
            page?: number;
            page_size?: number;
            location_name?: string;
            site_name?: string;
            camera_id?: string;
            vehicle_type?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `vehicle-classification/live-monitoring?${query}`;
    },


    getQueryRecordsData: (
        params: {
            page?: number;
            page_size?: number;
            from_date?: number;
            to_date?: number;
            registration_number?: string;
            vehicle_type?: string;
            location_name?: string;
            site_name?: string;
            camera_id?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `plate-records/query-records?${query}`;
    },
    dashboardsummary: "dashboard/summary",
    systemummary: "server/overview",
    getserverOverview: "server/status",

    donwloadfile: (id: ID): string => `reports/download/${id}`,


    getallDonwloadhistoryData: (
        params: {
            page?: number;
            page_size?: number;
            from_date?: number;
            to_date?: number;
            file_type?: string;
            status?: string;
            registration_number?:string
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `reports/download-history?${query}`;
    },

    getVehicleDetectionChartData: (
        params: {
            vehicle_type?: string;
            time_filter?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `dashboard/vehicle-detections?${query}`;
    },
    streamUrl: (id: string): string => `camera/streaming/${id}/start`,
    stopStreamUrl: (id: string): string => `camera/streaming/${id}/stop`,

    getVehicleDetailsData: (
        params: {
            search?: string;
            duration?: string;
            from_date?: number;
            to_date?: number;
            location_name?: string;
            site_name?: string;
            camera_id?: string;
        },
        id: string
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return query
            ? `vehicles/${id}?${query}`
            : `vehicles/${id}`;
    },



    createUser: "auth/create_users",
    createUserRole: "auth/roles",
    createLocation: "cameras/location/create",
    createSite: "cameras/site/create",
    createcamera: "cameras/create",
    createHotlist: "add/hotlist",
    createmapconfig: "maps/config",
    reportPreview: "reports/filter-preview",
    generateReport: "reports/generate",

    editUser: (id: ID): string => `auth/users/${id}`,
    editUserRole: (id: ID): string => `auth/roles/${id}`,
    editLocation: (id: ID): string => `cameras/location/update/${id}`,
    editSite: (id: ID): string => `cameras/site/update/${id}`,
    editCamera: (id: ID): string => `cameras/update/${id}`,
    edithotlist: (id: ID): string => `update/hotlist/${id}`,
    Updateregistrationnumber: (id: ID): string => `vehicles/${id}/update-plate-text`,
    togleAlertHotlist: (id: ID): string => `all/hotlist/${id}/alert`,
    updatemapconfig: "maps/config",


    deleteUser: (id: ID): string => `auth/delete_users/${id}`,
    deleteUserRole: (id: ID): string => `auth/roles/${id}`,
    deleteLocation: (id: ID): string => `cameras/location/delete/${id}`,
    deleteSite: (id: ID): string => `cameras/site/delete/${id}`,
    deleteCamera: (id: ID): string => `cameras/delete/${id}`,
    deleteHotlist: (id: ID): string => `delete/hotlist/${id}`,
};

export default endPoints;
