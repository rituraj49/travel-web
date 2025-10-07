export type FlightClassTypes = "Economy" | "Premium_Economy" | "Business" | "First"

type DocumentType = "VISA" | "PASSPORT" | "IDENTITY_CARD" | "KNOWN_TRAVELER" | "REDRESS"

type DeviceType = "MOBILE" | "LANDLINE" | "FAX";

type TravelerDocument = {
    number: string;
    expiryDate: string;
    issuanceCountry: string;
    nationality: string;
    documentType: DocumentType;
    holder: boolean;
}

type Phone = {
  deviceType: DeviceType;
  countryCallingCode: string; // e.g., "91"
  number: string;
};

type TravelerDetails = {
    id: string;
    dateOfBirth: string;
    gender: string;
    firstName: string;
    lastName: string;
    email: string;
    phones: Phone[];
    documents: TravelerDocument[];
}

export type FlightSearchApiParams = {
    originLocationCode: string,
    destinationLocationCode: string,
    departureDate: Date | string,
    returnDate?: Date | string,
    currencyCode: string,
    travelClass: string,
    adults: string,
    children: string,
    infants: string,
    max: string,
    nonStop: string,
    maxPrice: string
}
export type FlightPricingParams = {
    fllightOffer: string
}
export type FlightOrderParams = {
    flightOffer: [string],
    travelers: [TravelerDetails]
}

// Passenger form types
export interface Passenger {
    title: string;
    firstName: string;
    lastName: string;
    dob: string;
    gender: string;
    passport?: string;
}

export interface Contact {
    email: string;
    phone: string;
    countryCode: string;
}

export interface PassengerFormErrors {
    passengers: Array<{
        firstName: string;
        lastName: string;
        dob: string;
        gender: string;
    }>;
    contact: {
        email: string;
        phone: string;
        countryCode: string;
    };
}

export interface BookingState {
    selectedFlight: any;
    passengers: Passenger[];
    contact: Contact;
    passengersCount: number;
}