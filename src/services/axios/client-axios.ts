'use client';

import type {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import axios, { HttpStatusCode } from 'axios';
import { useSessionInvalidationStore } from '@/stores';

const SESSION_EXPIRED_MESSAGE = 'Session expired';
const SESSION_INVALIDATED_MESSAGE = 'Session invalidated';

// This instance is only use to request api from client
const axiosClientInstance = axios.create({});

axiosClientInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    return config;
  },
  async (error: AxiosError) => {
    return Promise.reject(error);
  },
);

axiosClientInstance.interceptors.response.use(
  async (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    // Check for session invalidation or expiration
    if (error.response?.status === HttpStatusCode.Unauthorized) {
      const message = (error.response?.data as { message?: string })?.message;
      if (
        message?.includes(SESSION_EXPIRED_MESSAGE) ||
        message?.includes(SESSION_INVALIDATED_MESSAGE)
      ) {
        useSessionInvalidationStore.getState().setSessionInvalidated(true);
      }
    }
    return Promise.reject(error);
  },
);

export { axiosClientInstance };
