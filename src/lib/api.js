import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  withCredentials: true,
});

let accessToken = localStorage.getItem('accessToken') || null;
export const setAccessToken = (t) => {
  accessToken = t;
  if (t) localStorage.setItem('accessToken', t);
  else localStorage.removeItem('accessToken');
};
export const getAccessToken = () => accessToken;

api.interceptors.request.use((cfg) => {
  if (accessToken) cfg.headers.Authorization = `Bearer ${accessToken}`;
  return cfg;
});

let refreshing = null;
api.interceptors.response.use(
  (r) => r,
  async (err) => {
    const { response, config } = err;
    if (response?.status === 401 && !config._retry && !config.url.includes('/auth/')) {
      config._retry = true;
      try {
        refreshing = refreshing || api.post('/auth/refresh');
        const { data } = await refreshing;
        refreshing = null;
        setAccessToken(data.data.accessToken);
        config.headers.Authorization = `Bearer ${data.data.accessToken}`;
        return api(config);
      } catch (_) {
        refreshing = null;
        setAccessToken(null);
      }
    }
    return Promise.reject(err);
  }
);

export default api;
