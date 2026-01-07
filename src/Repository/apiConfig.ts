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

    getallLocationsData: (page?: number, limit?: number): string =>
        `cameras/location/get?page=${page}&page_size=${limit}`,
    getallSitesData: (page?: number, limit?: number, location_id?: number | null): string =>
        `cameras/site/get?page=${page}&page_size=${limit}&location_id=${location_id}`,

    getallCameraData: (page?: number, limit?: number): string =>
        `cameras/get_all/?page=${page}&page_size=${limit}`,


    // getliveMontoringData: (page?: number, limit?: number, location?: string, site?: string, camera?: string): string =>
    //     `plate-records/live-monitoring?page=${page}&page_size=${limit}&location_name=${location}&site_name=${site}&camera_id=${camera}`,


    getliveMontoringData: (page?: number, limit?: number): string =>
        `plate-records/live-monitoring?page=${page}&page_size=${limit}`,


    createUser: "auth/create_users",
    createUserRole: "auth/roles",
    createLocation: "cameras/location/create",
    createSite: "cameras/site/create",
    createcamera: "cameras/create",

    editUser: (id: ID): string => `auth/users/${id}`,
    editUserRole: (id: ID): string => `auth/roles/${id}`,
    editLocation: (id: ID): string => `cameras/location/update/${id}`,
    editSite: (id: ID): string => `cameras/site/update/${id}`,
    editCamera: (id: ID): string => `cameras/update/${id}`,

    deleteUser: (id: ID): string => `auth/delete_users/${id}`,
    deleteUserRole: (id: ID): string => `auth/roles/${id}`,
    deleteLocation: (id: ID): string => `cameras/location/delete/${id}`,
    deleteSite: (id: ID): string => `cameras/site/delete/${id}`,
    deleteCamera: (id: ID): string => `cameras/delete/${id}`,
};

export default endPoints;
