

type ID = string | number;

/* ------------------------------------
   API Endpoints
------------------------------------- */

const endPoints = {
    loginAdmin: "auth/login/",
    getProfile: "auth/users/me",

    // getallProjectData: "cameras/project/get/",
    getMapConfig: "maps/config",
    dashboardsummary: "dashboard/summary",
    systemummary: "server/overview",
    getserverOverview: "server/status",

    getallUserData: (
        params: {
            page?: number;
            page_size?: number;
            search?: string;
            role_id?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `auth/users?${query}`;
    },

    getallUserRoleData: (
        params: {
            page?: number;
            page_size?: number;
            search?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `auth/roles/?${query}`;
    },

    getallProjectData: (
        params: {
            page?: number;
            page_size?: number;
            search?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `cameras/project/get/?${query}`;
    },

    getallLocationsData: (
        params: {
            page?: number;
            page_size?: number;
            search?: string;
            project_id?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `cameras/location/get?${query}`;
    },

    getallSitesData: (
        params: {
            page?: number;
            page_size?: number;
            search?: string;
            location_id?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `cameras/site/get?${query}`;
    },

    getallCameraData: (
        params: {
            page?: number;
            page_size?: number;
            camera_id?: string;
            health_status?: string;
            ip_address?: string;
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
            location_id?: string;
            site_id?: string;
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
            location_id?: string;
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
            location_id?: string;
            site_id?: string;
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

    donwloadfile: (id: ID): string => `reports/download/${id}`,

    getallDonwloadhistoryData: (
        params: {
            page?: number;
            page_size?: number;
            from_date?: number;
            to_date?: number;
            file_type?: string;
            status?: string;
            search?: string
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
            page?: number;
            page_size?: number;
            search?: string;
            duration?: string;
            from_date?: number;
            to_date?: number;
            location_id?: string;
            site_id?: string;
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
    createProject: "cameras/project/create",
    createLocation: "cameras/location/create",
    createSite: "cameras/site/create",
    createcamera: "cameras/create",
    createHotlist: "add/hotlist",
    createmapconfig: "maps/config",
    reportPreview: "reports/filter-preview",
    generateReport: "reports/generate",

    editUser: (id: ID): string => `auth/users/${id}`,
    editUserRole: (id: ID): string => `auth/roles/${id}`,
    editProject: (id: ID): string => `cameras/project/update/${id}`,
    editLocation: (id: ID): string => `cameras/location/update/${id}`,
    editSite: (id: ID): string => `cameras/site/update/${id}`,
    editCamera: (id: ID): string => `cameras/update/${id}`,
    edithotlist: (id: ID): string => `update/hotlist/${id}`,
    Updateregistrationnumber: (id: ID): string => `vehicles/${id}/update-plate-text`,
    togleAlertHotlist: (id: ID): string => `all/hotlist/${id}/alert`,
    updatemapconfig: "maps/config",


    deleteUser: (id: ID): string => `auth/delete_users/${id}`,
    deleteUserRole: (id: ID): string => `auth/roles/${id}`,
    deleteProject: (id: ID): string => `cameras/project/delete/${id}`,
    deleteLocation: (id: ID): string => `cameras/location/delete/${id}`,
    deleteSite: (id: ID): string => `cameras/site/delete/${id}`,
    deleteCamera: (id: ID): string => `cameras/delete/${id}`,
    deleteHotlist: (id: ID): string => `delete/hotlist/${id}`,
    deleteReport: (id: ID): string => `reports/delete/${id}`,



    // export apis 

    exportUsers: (
        params: {
            report_type?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `auth/export/user_report?${query}`;
    },
    exportLocation: (
        params: {
            report_type?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `cameras/export/location_report?${query}`;
    },

    exportCameras: (
        params: {
            report_type?: string;
            camera_id?: string;
            health_status?: string;
            ip_address?: string;
            location_id?: string;
            site_id?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `cameras/export/report?${query}`;
    },

    exportHotlist: (
        params: {
            report_type?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `export/hotlist_report?${query}`;
    },

    exportProject: (
        params: {
            report_type?: string;
        }
    ): string => {
        const query = new URLSearchParams(
            Object.entries(params)
                .filter(([_, v]) => v !== undefined && v !== "" && v !== "all")
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {})
        ).toString();

        return `cameras/export/project_report?${query}`;
    },

};

export default endPoints;
