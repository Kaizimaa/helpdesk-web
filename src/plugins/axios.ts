import { message } from 'antd';
import axios from 'axios';
import { V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { AUTH_TOKEN } from '@/constant/constant';
import { deleteCookie, getCookie, setCookie } from 'cookies-next';

const baseURL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async (config) => {
  const token = getCookie(AUTH_TOKEN);
  config.headers['Access-Control-Allow-Credentials'] =
    process.env.NEXT_PUBLIC_ACCESS_CONTROL_ALLOW_CREDENTIALS;
  config.headers['Access-Control-Allow-Origin'] =
    process.env.NEXT_PUBLIC_ACCESS_CONTROL_ALLOW_ORIGIN;
  config.headers['Access-Control-Allow-Headers'] =
    process.env.NEXT_PUBLIC_ACCESS_CONTROL_ALLOW_HEADERS;
  config.headers['Access-Control-Max-Age'] = 86400;

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    if (response.data.data?.user?.jwt_token) {
      setCookie(AUTH_TOKEN, response.data['token']);
    }
    return response;
  },
  (error) => {
    if (error.response.status === 401) {
      deleteCookie(AUTH_TOKEN);
      window.location.href = '/login';
    } else if (error.code === 'ERR_NETWORK') {
      window.location.href = '/500';
    } else {
      return Promise.reject(error.response?.data);
    }
  },
);

export { api };
