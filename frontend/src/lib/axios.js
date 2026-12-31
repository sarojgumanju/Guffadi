import axios from "axios";
import config from "../config";

const axiosInstance = axios.create({
  baseURL:
    config.mode === "development"
      ? config.viteApiUrlLocal
      : config.viteApiUrlProduction,
  withCredentials: true,
});

export default axiosInstance;
