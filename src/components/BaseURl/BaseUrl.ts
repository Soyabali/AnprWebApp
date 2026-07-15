// Use localhost for local development.
// If you need ngrok or staging, change these values.

import type { AxiosRequestConfig } from "axios";

export const BaseUrl: string = "http://192.168.5.101:8000/api/";
export const ImgUrl: string = "http://125.21.67.108:8001/";

/* ------------------------------------
   Auth Header Helper
------------------------------------- */

export const getAuthHeaders = (): AxiosRequestConfig => {
  const token = localStorage.getItem("access_token");

  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json",
    },
  };
};
