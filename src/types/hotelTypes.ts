export interface HotelSearchApiParams {
    cityCode: string;
    radius: number;
    radiusUnit: 'KM' | 'MILE';
    amenities: string[];
}

export interface Hotel {
    hotelId: string;
    name: string;
    chainCode: string;
    dupeId: string;
    geoCode: {
        latitude: number;
        longitude: number;
    };
    distance: {
        value: number;
        unit: string;
    };
    amenities: string[];
    rating?: number;
    address?: any;
    contact?: any;
    media?: any;
}

export interface HotelSearchResponse {
    data: Hotel[];
}
