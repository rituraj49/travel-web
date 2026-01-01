import axios from "axios";
import { config } from "./api.config";
import keycloak from "../keycloak.config";
import { useKeycloak } from "@react-keycloak/web";
import { useMemo } from "react";

const axiosInstance = axios.create({
    baseURL: config.api_url
    // baseURL: "http://13.61.185.172:8080"
});

axiosInstance.interceptors.request.use(async (config) => {
    if (!keycloak?.authenticated) return config;

    try {
        await keycloak.updateToken(5);
    } catch (e) {
        keycloak.logout();
    }

    config.headers.Authorization = `Bearer ${keycloak.token}`;
    // console.log("kc: ", keycloak)
    // console.log("kc auth token: ", keycloak.authenticated)
    // if (keycloak.authenticated) {
    //     config.headers.Authorization = `Bearer ${keycloak.token}`;
    // }

    // console.log("setting bearer token in request header", config);
    return config;
});

export default axiosInstance;

// export const useAxiox = () => {
//     const { keycloak, initialized } = useKeycloak();

//     return useMemo(() => {
//         const instance = axios.create({ baseURL: config.api_url });

//         instance.interceptors.request.use(async (config) => {
//             if (!initialized || !keycloak?.authenticated) return config;

//             await keycloak.updateToken(5);
//             config.headers.Authorization = `Bearer ${keycloak.token}`;
//             return config;
//         });

//         return instance;
//     }, [keycloak, initialized]);
// };