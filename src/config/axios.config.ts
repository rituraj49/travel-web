import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080"
    // baseURL: "http://13.61.185.172:8080"
});

axiosInstance.interceptors.request.use(config => {
    // if(keycloak.authenticated) {
    //     config.headers.Authorization = `Bearer ${keycloak.token}`;
    // }

    return config;
});

export default axiosInstance;