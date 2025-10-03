type FlightClassTypes = "Economy" | "Premium_Economy" | "Business" | "First"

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

export type flightSearchParams = {
    originLocationCode: string,
    destinationLocationCode: string,
    departureDate: string,
    returnDate?: string,
    currencyCode: string,
    travelClass: FlightClassTypes,
    adults: number,
    children: number,
    max: number
}
export type flightPricingParams = {
    fllightOffer: string
}
export type flightOrderParams = {
    flightOffer: [string],
    travelers: [TravelerDetails]
}