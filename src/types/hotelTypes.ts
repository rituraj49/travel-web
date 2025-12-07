export interface HotelSearchApiParams {
    cityCode: string;
    radius: number;
    radiusUnit: 'KM' | 'MILE';
    amenities: string[];
    guests: number;
    checkInDate: string | null;
    checkOutDate: string | null;
    residenceCountry: string;
    roomsQuantity: number;
    priceRange: string;
    currency: string;
    bestRateOnly: boolean;
    lang: string;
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
    offers: [
        {
            id: string;
            price: {
                currency: string;
                total: number;
                base: number;
            }
        }
    ],
    amenities: string[];
    rating?: number;
    address?: any;
    contact?: any;
    media?: any;
}

export interface HotelSearchResponse {
    data: Hotel[];
}
