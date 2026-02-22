import axios from 'axios';
import type { Activity, ActivitySearchParams, LocationSearchResult } from '../types/activityTypes';
import { config } from '../config/api/api.config';

const ACTIVITIES_BASE_URL = config.api_url;
const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org';

export const activityService = {
  // Fetch activities by coordinates
  async fetchActivities(params: ActivitySearchParams): Promise<Activity[]> {
    try {
      const response = await axios.get<Activity[]>(
        `${ACTIVITIES_BASE_URL}/activities`,
        {
          params: {
            latitude: params.latitude,
            longitude: params.longitude,
            radius: params.radius,
          },
        }
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching activities:', error);
      throw new Error('Failed to fetch activities');
    }
  },

  // Search locations using Nominatim
  async searchLocations(query: string): Promise<LocationSearchResult[]> {
    try {
      const response = await axios.get<LocationSearchResult[]>(
        `${NOMINATIM_BASE_URL}/search`,
        {
          params: {
            format: 'json',
            q: query,
            limit: 5,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error searching locations:', error);
      throw new Error('Failed to search locations');
    }
  },

  // Get current user location
  async getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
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

