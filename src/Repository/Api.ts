/** @format */

import axios from "axios";
import type {
  AxiosError,
  AxiosRequestConfig,
  ResponseType,
} from "axios";


import { BaseUrl, getAuthHeaders } from "../components/BaseURl/BaseUrl";
import { showToast } from "../components/common/toastService";

/* ------------------------------------
   Types
------------------------------------- */

type HttpMethod = "get" | "post" | "put" | "patch" | "delete";

interface ApiOptions<T = unknown> {
  setResponse?: (data: T) => void;
  setLoading?: (loading: boolean) => void;
  additionalFunctions?: Array<(data: T) => void>;
  successMsg?: string;
  errorMsg?: string;
  useAuth?: boolean;
  responseType?: ResponseType;
}

/* ------------------------------------
   Error Handler
------------------------------------- */

const handleError = (
  error: unknown,
  customErrorMsg?: string
): void => {
  const axiosError = error as AxiosError<{ message?: string; detail?: string }>;

  const msg =
    axiosError?.response?.data?.message ||
    axiosError?.response?.data?.detail || // 👈 ADD THIS
    customErrorMsg ||
    "Something went wrong";

  showToast(msg, "error");
};


/* ------------------------------------
   Core API Request Function
------------------------------------- */

const apiRequest = async <T = unknown>(
  method: HttpMethod,
  url: string,
  payload: unknown = null,
  options: ApiOptions<T> = {}
): Promise<T | null> => {
  const {
    setResponse,
    setLoading,
    additionalFunctions = [],
    successMsg,
    errorMsg,
    useAuth = true,
    responseType,
  } = options;

  if (setLoading) setLoading(true);

  try {
    let axiosConfig: AxiosRequestConfig = useAuth
      ? getAuthHeaders()
      : { headers: { "Content-Type": "application/json" } };

    if (responseType) {
      axiosConfig.responseType = responseType;
    }

    let response;

    if (method === "get" || method === "delete") {
      response = await axios[method](
        `${BaseUrl}${url}`,
        axiosConfig
      );
    } else {
      response = await axios[method](
        `${BaseUrl}${url}`,
        payload,
        axiosConfig
      );
    }

    setResponse?.(response.data);
    if (successMsg) {
      showToast(successMsg, "success");
    }

    additionalFunctions.forEach(
      (func) => func && typeof func === "function" && func(response.data)
    );

    return response.data as T;
  } catch (error) {
    /* ---------------------------
       ACCESS TOKEN REFRESH
    --------------------------- */

    const axiosError = error as AxiosError;
    const status = axiosError?.response?.status;


    if (status === 401 && useAuth) {
      showToast("Session expired. Please login again.", "error");
      sessionStorage.clear();
      return null;
    }

    handleError(error, errorMsg);
    console.error("API Error:", error);
    return null;
  } finally {
    if (setLoading) setLoading(false);
  }
};

/* ------------------------------------
   API Method Wrappers
------------------------------------- */

export const getApi = <T = unknown>(
  url: string,
  options?: ApiOptions<T>
) => apiRequest<T>("get", url, null, options);

export const postApi = <T = unknown>(
  url: string,
  payload?: unknown,
  options?: ApiOptions<T>
) => apiRequest<T>("post", url, payload, options);

export const putApi = <T = unknown>(
  url: string,
  payload?: unknown,
  options?: ApiOptions<T>
) => apiRequest<T>("put", url, payload, options);

export const patchApi = <T = unknown>(
  url: string,
  payload?: unknown,
  options?: ApiOptions<T>
) => apiRequest<T>("patch", url, payload, options);

export const deleteApi = <T = unknown>(
  url: string,
  options?: ApiOptions<T>
) => apiRequest<T>("delete", url, null, options);
