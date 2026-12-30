import axios from "axios";
import config from "../config";

const axiosInstance = axios.create({
  baseURL:
    config.mode === "development"
      ? config.viteApiUrlLocal
      : config.viteApiUrlProduction,
  withCredentials: true,
});

// axiosInstance.interceptors.request.use(
//   (config){
//     return config;
//   },
//   (error){
//     return Promise.reject(error);
//   }
// )

export default axiosInstance;
