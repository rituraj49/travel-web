// Activity API types
export interface ActivityPrice {
  amount: string;
  currencyCode: string;
}

export interface ActivityGeoCode {
  latitude: string;
  longitude: string;
}

export interface Activity {
  id: string;
  type: string;
  name: string;
  shortDescription: string | null;
  description: string;
  geoCode: ActivityGeoCode;
  pictures: string[];
  bookingLink: string;
  price: ActivityPrice;
  minimumDuration: string;
  rating: number | null;
}

export interface ActivitySearchParams {
  latitude: number;
  longitude: number;
  radius: number;
}

export interface LocationSearchResult {
  place_id: string;
  lat: string;
  lon: string;
  display_name: string;
}

export interface ActivityCategory {
  id: string;
  name: string;
  icon: string;
}

export interface UserRegister {
  line1: string,
  line2: string,
  city: string,
  state: string,
  country: string,
  zip: string,
}