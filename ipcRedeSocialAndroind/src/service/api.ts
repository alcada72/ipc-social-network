import { getToken } from '@/utils/auth';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://10.0.2.2:8000',
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
