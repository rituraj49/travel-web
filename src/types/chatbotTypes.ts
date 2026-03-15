/**
 * Shared TypeScript types for the chatbot feature.
 * Used across all chatbot components and services.
 */

import type { FlightSearchApiParams } from "./flightTypes";
import type { HotelSearchApiParams } from "./hotelTypes";

// ── Flight Types ────────────────────────────────────────────────────────

export interface FlightLeg {
    legNo?: string;
    flightNumber?: string;
    carrierCode?: string;
    carrierName?: string;
    operatingCarrierCode: string;
    operatingCarrierName?: string;
    aircraftCode?: string;
    aircraft?: string;
    departureAirport: string;
    departureTerminal?: string;
    departureDateTime: string;
    arrivalAirport: string;
    arrivalTerminal?: string;
    arrivalDateTime: string;
    duration?: string;
    layoverAfter?: string | null;
}

export interface FlightTrip {
    tripNo?: number;
    tripType?: string;
    from: string;
    to: string;
    stops: number;
    totalFlightDuration?: string;
    totalLayoverDuration?: string;
    legs: FlightLeg[];
}

export interface Flight {
    oneWay?: boolean;
    seatsAvailable?: number;
    currencyCode?: string;
    basePrice?: string;
    totalPrice: string;
    fees?: Record<string, unknown>;
    totalTravelers?: number;
    trips: FlightTrip[];
    pricingAdditionalInfo?: string;
}

export interface FlightParams {
    origin: string;
    destination: string;
    date: string;
    adults: number;
    returnDate?: string;
    children?: number;
}

// ── Hotel Types ─────────────────────────────────────────────────────────

export interface HotelInfo {
    type?: string;
    hotelId: string;
    chainCode?: string;
    brandCode?: string | null;
    dupeId?: string;
    name: string;
    cityCode?: string;
    latitude?: number;
    longitude?: number;
}

export interface HotelRoom {
    type?: string;
    typeEstimated?: {
        category?: string;
        beds?: number;
        bedType?: string;
    };
    description?: {
        text: string;
        lang?: string;
    };
}

export interface HotelPrice {
    currency?: string;
    base?: string;
    total?: string;
    variations?: Record<string, unknown>;
}

export interface HotelOffer {
    type?: string | null;
    id: string;
    checkInDate: string;
    checkOutDate: string;
    rateCode?: string;
    room?: HotelRoom;
    guests?: { adults: number };
    price?: HotelPrice;
    policies?: Record<string, unknown>;
}

export interface Hotel {
    type?: string;
    hotel: HotelInfo;
    available?: boolean;
    offers: HotelOffer[];
}

// ── Activity Types ──────────────────────────────────────────────────────

export interface Activity {
    id: string;
    name: string;
    type?: string;
    shortDescription?: string | null;
    description: string;
    price: { amount: string; currencyCode: string };
    bookingLink: string;
    pictures: string[];
    geoCode: { latitude: string; longitude: string };
    minimumDuration?: string;
    rating?: number | null;
}

// ── Chat Types ──────────────────────────────────────────────────────────

export interface ToolResult {
    tool_name: string;
    data: {
        flights?: Flight[];
        hotels?: Hotel[];
        activities?: Activity[];
        summary?: string;
        message?: string;
        error?: string;
    };
}

export interface TurnMeta {
    phase?: "Flight" | "Hotel" | "Activity" | "Summary" | "Conversational" | string;
    ui_mode?:
    | "travel-discovery"
    | "hotel-selection"
    | "activity-planning"
    | "package-finalization"
    | "concierge-chat"
    | string;
    suggested_prompts?: string[];
    progress?: {
        has_flight?: boolean;
        has_hotel?: boolean;
        activities_count?: number;
    };
    preferences?: {
        skip_activities?: boolean;
        package_scope?: string;
    };
}

export interface TravelPackage {
    selected_flight: Flight | null;
    selected_hotel: Hotel | null;
    selected_activities: Activity[];
    params: {
        flights: FlightSearchApiParams | null;
        hotels: HotelSearchApiParams | null;
    };
}

export interface ChatMessage {
    id?: string;
    role: "user" | "assistant";
    content: string;
    tool_results?: ToolResult[];
    turn_meta?: TurnMeta;
    pending?: boolean;
}

export interface ChatRequest {
    messages: { role: string; content: string }[];
    travel_package: TravelPackage | null;
    session_id?: string;
}

export interface ChatResponse {
    message: string;
    tool_results: ToolResult[];
    travel_package: TravelPackage | null;
    turn_meta?: TurnMeta;
    session_id?: string;
}
