'use server';

import type { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';
import { handleAxiosResponse, handleError } from '@/utils';

const axiosPublicInstance = axios.create({
  baseURL: `${process.env.NEXT_BASE_API_URL}/api/`,
});

axiosPublicInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    return config;
  },
  async (error: AxiosError) => {
    await handleError(error);
    return Promise.reject(error);
  },
);

axiosPublicInstance.interceptors.response.use(
  async (response: AxiosResponse) => {
    await handleAxiosResponse(response);
    return response;
  },
  async (error: AxiosError) => {
    await handleError(error);

    return Promise.reject(error);
  },
);

export { axiosPublicInstance };
