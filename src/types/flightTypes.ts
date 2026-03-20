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
    orderId: string;
    travelers: TravelerDetails[];
    flightOffer: {
        oneWay: boolean;
        seatsAvailable: number;
        currencyCode: string;
        basePrice: string;
        totalPrice: string;
        fees: Array<{
            amount: string;
            type: string;
        }>;
        totalTravelers: number;
        trips: Array<{
            tripNo: number;
            tripType: string;
            from: string;
            to: string;
            stops: number;
            totalFlightDuration: string;
            totalLayoverDuration: string;
            legs: Array<{
                legNo: string;
                flightNumber: string;
                carrierCode: string;
                carrierName: string | null;
                operatingCarrierCode: string | null;
                operatingCarrierName: string | null;
                aircraftCode: string;
                aircraft: string | null;
                departureAirport: string;
                departureTerminal: string;
                departureDateTime: string;
                arrivalAirport: string;
                arrivalTerminal: string;
                arrivalDateTime: string;
                duration: string;
                layoverAfter: string | null;
            }>;
        }>;
        pricingAdditionalInfo: any;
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
    flightBooking: BookingResponse | null;
    loading: boolean;
    error: string | null;
    paymentData: any;
}

export interface PaymentInitiateRequest {
    amount: string;
    firstName: string;
    email: string;
    phone: string;
    bookingType: string;
    bookingRequest: any;
}

export type MultiCityFlightApiSegment = {
    id: number,
    from: string,
    to: string,
    departureDate: Date | string,
    cabin: string
}

export type MultiCityFlightSearchApiParams = {
    currencyCode: string,
    tripDetails: MultiCityFlightApiSegment[],
    adults: string,
    children: string,
    infants: string,
    maxCount: string,
}