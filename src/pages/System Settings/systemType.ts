export interface SystemStatsResponse {
  data: {
    camera_management: {
      total: number;
      online: number;
      offline: number;
    };
    hotlist_management: {
      total: number;
      active: number;
      expired: number;
    };
    location_site_management: {
      locations: number;
      sites: number;
    };
    map_management: {
      total_providers: number;
      active_provider: "google" | "leaflet";
      providers: Array<"google" | "leaflet">;
    };
    server_status: {
      uptime_percent: number;
      cpu_usage_percent: number;
      memory_usage_percent: number;
    };
    storage_configuration: {
      total_storage_tb: number;
      used_percent: number;
      free_percent: number;
    };
    notification_settings: {
      active_rules: number;
    };
    user_management: {
      total_users: number;
    };
  };
  meta: {
    generated_at: string;
  };
}


export interface SettingItem {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    path: string;
    color: string;
    gradient: string;
    badge?: string;
    stats?: {
        label: string;
        value: string;
    }[];
}
