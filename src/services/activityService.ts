// src/services/activityService.ts

import axios from "axios";
import type {
  Activity,
  ActivitySearchParams,
  LocationSearchResult,
} from "../types/activityTypes";

import { activities } from "../config/api/endpoints"; 

const NOMINATIM_BASE_URL = "https://nominatim.openstreetmap.org";

export const activityService = {

  async fetchActivities(params: ActivitySearchParams): Promise<Activity[]> {
    try {
      const response = await activities.getActivities({
        latitude: params.latitude,
        longitude: params.longitude,
        radius: params.radius,
      });

      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error("Error fetching activities:", error);
      throw new Error("Failed to fetch activities");
    }
  },


  async searchLocations(query: string): Promise<LocationSearchResult[]> {
    try {
      const response = await axios.get<LocationSearchResult[]>(
        `${NOMINATIM_BASE_URL}/search`,
        {
          params: {
            format: "json",
            q: query,
            limit: 5,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error searching locations:", error);
      throw new Error("Failed to search locations");
    }
  },


  async getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by this browser"));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  },
};
