import { config } from '@/config';
import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from 'axios';
type RequestMetaData = {
  startTime: number;
};

declare module 'axios' {
  interface AxiosRequestConfig {
    metadata?: RequestMetaData;
  }
}
export const instance: AxiosInstance = axios.create({
  baseURL: config?.API_URL, // Set api baseURL here
  responseType: 'json',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
});

const apiMetrics: {
  url: string;
  method: string;
  status: number;
  time: number;
}[] = [];

const logApiPerformance = async (
  url: string,
  method: string,
  status: number,
  time: number
) => {
  try {
    return; // Disable logging for now
    // await axios.post("https://your-logging-server.com/api/logs", {
    //   url,
    //   method,
    //   status,
    //   responseTime: time,
    //   timestamp: new Date().toISOString(),
    // });
  } catch (error) {
    console.log('Error logging API performance', error);
  }
};

instance.interceptors.request.use((config) => {
  config.metadata = { startTime: Date.now() };
  return config;
});

instance.interceptors.response.use(
  async (response: AxiosResponse) => {
    if (response.config.metadata) {
      const { startTime } = response.config.metadata;
      const duration = Date.now() - startTime;

      console.log(
        `[API] ${response.config.method?.toUpperCase()} ${
          response.config.url
        } - ${response.status} (${duration}ms)`
      );
      apiMetrics.push({
        url: response.config.url || '',
        method: response.config.method?.toUpperCase() || '',
        status: response.status,
        time: duration,
      });
      await logApiPerformance(
        response.config.url || '',
        response.config.method?.toUpperCase() || '',
        response.status,
        duration
      );
    }
    return response;
  },
  async (error: AxiosError) => {
    if (error.config?.metadata) {
      const { startTime } = error.config.metadata;
      const duration = Date.now() - startTime;

      console.log(
        `[API ERROR] ${error.config.method?.toUpperCase()} ${
          error.config.url
        } - ${error.response?.status || 'N/A'} (${duration}ms)`
      );
      apiMetrics.push({
        url: error.config.url || '',
        method: error.config.method?.toUpperCase() || '',
        status: error.response?.status || 0,
        time: duration,
      });
      await logApiPerformance(
        error.config.url || '',
        error.config.method?.toUpperCase() || '',
        error.response?.status || 0,
        duration
      );
    }
    return Promise.reject(error);
  }
);
const onSuccess = (response: AxiosResponse) => response.data;
const onError = (error: AxiosError) => {
  console.log('API Error:', error.message);
  return Promise.reject(error);
};
export const setHeaderToken = (userToken: string) => {
  if (userToken) {
    instance.defaults.headers.common.session = `${userToken}`;
  } else {
    delete instance.defaults.headers.common.session;
  }
};

const request = async <T = any>(options: AxiosRequestConfig): Promise<T> => {
  try {
    const response = await instance(options);
    return onSuccess(response);
  } catch (error) {
    return onError(error as AxiosError);
  }
};

export default request;
