export type FlightClassTypes = "Economy" | "Premium_Economy" | "Business" | "First"

type DocumentType = "VISA" | "PASSPORT" | "IDENTITY_CARD" | "KNOWN_TRAVELER" | "REDRESS"

type DeviceType = "MOBILE" | "LANDLINE" | "FAX";

export type TravelerDocument = {
    number: string;
    expiryDate: string;
    issuanceCountry: string;
    nationality: string;
    documentType: DocumentType;
    holder: boolean;
}

export type Phone = {
  deviceType: DeviceType;
  countryCallingCode: string; // e.g., "91"
  number: string;
};

export type TravelerDetails = {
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
    flightOffer: string,
    travelers: TravelerDetails[]
}

// Booking API types based on old BookFlight structure
export interface FlightOrderRequest {
    data: {
        type: "flight-order";
        flightOffers: string[];
        travelers: TravelerDetails[]; // Use 'travelers' as in the old working implementation
        contacts: ContactInfo[];
        formOfPayments?: FormOfPayment[];
    };
}

export interface ContactInfo {
    addresseeName: {
        firstName: string;
        lastName: string;
    };
    companyName?: string;
    purpose: string;
    phones: Phone[];
    emailAddress: string;
}

export interface FormOfPayment {
    creditCard?: {
        brand: string;
        holder: string;
        number: string;
        expiryDate: string;
        securityCode: string;
    };
}

export interface BookingResponse {
    data: {
        type: "flight-order";
        id: string;
        flightOffers: any[];
        travelers: TravelerDetails[];
        contacts: ContactInfo[];
        associatedRecords: AssociatedRecord[];
        ticketingAgreement: TicketingAgreement;
        automatedProcess: any[];
        flightOrderId?: string;
    };
    meta: {
        count: number;
        links: {
            self: string;
        };
    };
}

export interface AssociatedRecord {
    reference: string;
    creationDateTime: string;
    originSystemCode: string;
    flightOfferId: string;
}

export interface TicketingAgreement {
    option: string;
    delay: string;
}

// Passenger form types
export interface Passenger {
    title: string;
    firstName: string;
    lastName: string;
    dob: string;
    gender: string;
    passport?: string;
    nationality?: string;
    expiryDate?: string;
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
        nationality: string;
        expiryDate: string;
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
    flightBooking: any;
    loading: boolean;
    error: string | null;
}