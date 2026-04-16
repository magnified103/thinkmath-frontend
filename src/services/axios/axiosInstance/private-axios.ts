import type {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import axios from 'axios';
import { getToken, handleAxiosResponse, handleError } from '@/utils';

const axiosPrivateInstance = axios.create({
  baseURL: `${process.env.NEXT_BASE_API_URL}/api/`,
});

axiosPrivateInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Inject authorizarion header if needed
    const token = await getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  async (error: AxiosError) => {
    await handleError(error);
    return Promise.reject(error);
  },
);

axiosPrivateInstance.interceptors.response.use(
  async (response: AxiosResponse) => {
    await handleAxiosResponse(response);
    return response;
  },
  async (error: AxiosError) => {
    await handleError(error);

    return Promise.reject(error);
  },
);

export { axiosPrivateInstance };
