import axios from "axios";
import { config } from "./api.config";
import keycloak from "../keycloak.config";

const axiosInstance = axios.create({
    // baseURL: config.api_url
    baseURL: "http://3.94.111.175:8080"
});

axiosInstance.interceptors.request.use(config => {
    if(keycloak.authenticated) {
        config.headers.Authorization = `Bearer ${keycloak.token}`;
    }

    return config;
});

export default axiosInstance;