export type FlightClassTypes = "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST"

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
    title: string; // e.g., "Mr", "Mrs"
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: string;
    email: string;
    travelerType: string; // e.g., "ADULT"
    lead: boolean; // Indicates if the traveler is the lead traveler
    phoneCountryCode: string; // e.g., "+91"
    phone: string; // e.g., "9876543210"
    passportDetails: {
        number: string;
        expiryDate: string;
        nationality: string;
    };
    address: {
        line1: string;
        line2?: string;
        city: string;
        country: string;
        countryCode: string;
    };
};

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

// multicity flight search request
export type MultiCityFlightApiSegment = {
    originLocationCode: string,
    destinationLocationCode: string,
    departureDate: Date | string,
    cabin: string
}

export type MulticitySearchApiParams = {
    tripDetails: MultiCityFlightApiSegment[],
    adults: string,
    children: string,
    infants: string,
    oneStop: boolean,
    directFlight: boolean,
}

// Booking API types based on old BookFlight structure
export interface FlightOrderRequest {
    data: {
        type: "flight-order";
        flightOffers: string[];
        travelers: TravelerDetails[]; // Use 'travelers' as in the old working implementation
    };
}

export interface TBOFlightBookRequest {
    traceId: string | any;
    resultIndexOutbound: string;
    resultIndexInbound?: string;
    travelers: TravelerDetails[];
}

export interface PaymentInitiateRequest {
    amount: string;
    firstName: string;
    email: string;
    phone: string;
    bookingTicketingRequest: TBOFlightBookRequest;
}


// TBO Fare Rules request type (same shape as fare quote request)
export interface TBOFareRulesRequest {
    traceId: string;
    resultIndexOutbound: string;
    resultIndexInbound?: string;
}

export interface TboFetchFlightBookingRequest {
    bookingId?: string;
    pnr?: string;
    firstName?: string;
    lastName?: string;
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
    address?: {
        addressLine1: string;
        addressLine2?: string;
        city: string;
        state?: string;
        postalCode: string;
        country: string;
    };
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

export interface TBOFlightBookingResponse {
    traceId: string;

    resultIndexOutbound: string;

    resultIndexInbound?: string;

    travelers: [
        {

        }
    ]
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
// types/flightTypes.ts
export interface Passenger {
    title: string;
    firstName: string;
    lastName: string;
    dob: string;
    gender: string;
    travelerType: string,
    passport?: string;
    nationality?: string;
    expiryDate?: string;
    issuanceDate?: string;
    //   issuanceCountry: string;
    addressLine1?: string; // Add address fields
    addressLine2?: string;
    city?: string;
    country?: string;
    countryCode?: string;
}

export interface Contact {
    email: string;
    phone: string;
    countryCode: string;
    addressLine1?: string; // Optional address line 1
    addressLine2?: string; // Optional address line 2
    city?: string; // Optional city
    state?: string; // Optional state
    postalCode?: string; // Optional postal code
    country?: string; // Optional country
}

export interface PassengerFormErrors {
    passengers: Array<{
        firstName: string;
        lastName: string;
        dob: string;
        passport: string;
        gender: string;
        nationality: string;
        expiryDate: string;
        issuanceDate: string;
        // addressLine1: string;
        // city: string;
        // country: string;
        // countryCode: string;
    }>;
    contact: {
        email: string;
        phone: string;
        countryCode: string;
        addressLine1: string;
        city: string;
        postalCode: string;
        country: string;
    };
}

export interface BookingState {
    selectedFlight: any;
    passengers: Passenger[];
    contact: Contact;
    passengersCount: number;
    flightBooking: any | null;
    fareQuote: TBOFareQuoteResponse | null;
    fareRules: TBOFareRulesResponse | null;
    loading: boolean;
    error: string | null;
    paymentData: {};
}

// TBO API Response Types
export interface TBOTaxBreakup {
    key: string;
    value: string;
}

export interface TBOChargesBreakup {
    key: string;
    value: string;
}

export interface TBOTravelerDetails {
    travelerType: string;
    travelersCount: number;
    baseFare: string;
    tax: string;
    taxBreakup: TBOTaxBreakup[] | null;
    yqTax: string;
    pgCharge: string;
}

export interface TBOFlightLeg {
    legNo: number;
    tripType: string;
    seatsAvailable: number;
    baggage: string;
    cabinBaggage: string;
    cabinClass: string;
    carrierCode: string;
    carrierName: string;
    operatingCarrier: string;
    flightNumber: string;
    aircraftCode: string;
    departureAirport: string;
    departureAirportName: string;
    departureTerminal: string;
    departureCityName: string;
    departureCountryName: string;
    departureDateTime: string;
    arrivalAirport: string;
    arrivalAirportName: string;
    arrivalTerminal: string;
    arrivalCityName: string;
    arrivalCountryName: string;
    arrivalDateTime: string;
    duration: string;
    layoverDuration: string | null;
    fareBasisCode: string;
    flightStatus: string;
    airlinePnr: string | null;
}

export interface TBOFlight {
    resultIndex: string;
    refundable: boolean;
    passportRequired: boolean;
    currency: string;
    lastTicketDate: string | null;
    totalBaseFareAmount: string;
    totalTaxAmount: string;
    taxBreakup: TBOTaxBreakup[];
    yqTax: string;
    pgCharge: string;
    otherCharges: string;
    chargesBreakup: TBOChargesBreakup[];
    publishedFare: string;
    serviceFee: string;
    travelerDetails: TBOTravelerDetails[];
    flightLegs: TBOFlightLeg[];
    totalLayover: string;
    totalDuration: string;
    lcc: boolean;
    domestic: boolean;
}

// For International flights - all flights in outboundFlights with tripType differentiation
export interface TBOFlightsAvailableInternational {
    outboundFlights: TBOFlight[];
}

// For Domestic flights - separate arrays for outbound and inbound
export interface TBOFlightsAvailableDomestic {
    outboundFlights: TBOFlight[];
    inboundFlights: TBOFlight[];
}

// Union type to handle both response structures
export type TBOFlightsAvailable = TBOFlightsAvailableInternational | TBOFlightsAvailableDomestic;

export interface TBOSearchResponse {
    traceId: string;
    from: string;
    to: string;
    flightsAvailable: TBOFlightsAvailable;
}

// TBO Fare Quote Types
export interface TBOFareQuoteRequest {
    traceId: string;
    resultIndexOutbound: string;
    resultIndexInbound?: string;
}

export interface TBOFareQuoteFlight {
    resultIndex: string;
    refundable: boolean;
    passportRequiredAtBook: boolean;
    passportRequiredAtTicket: boolean;
    currency: string;
    lastTicketDate: string;
    totalBaseFareAmount: string;
    totalTaxAmount: string;
    taxBreakup: TBOTaxBreakup[];
    yqTax: string;
    pgCharge: string;
    otherCharges: string;
    chargesBreakup: TBOChargesBreakup[];
    publishedFare: string;
    offeredFare: string;
    commissionEarned: string;
    incentiveEarned: string;
    plbEarned: string;
    totalBaggageCharges: string;
    totalMealCharges: string;
    totalSeatCharges: string;
    travelerDetails: TBOTravelerDetails[];
    flightLegs: TBOFlightLeg[];
    validatingAirline: string;
    airlineRemark: string | null;
    fareType: string;
    fareColor: string;
    totalLayover: string;
    lcc: boolean;
}

export interface TBOFareQuoteAvailable {
    flight: TBOFareQuoteFlight[];
}

export interface TBOFareQuote {
    traceId: string;
    flightDetailChangeInfo: any | null;
    priceChanged: boolean;
    itineraryChangeList: any[];
    flightsAvailable: TBOFareQuoteAvailable;
}

export interface TBOFareQuoteResponseItem {
    outboundFareQuote?: TBOFareQuote;
    inboundFareQuote?: TBOFareQuote;
}

export type TBOFareQuoteResponse = TBOFareQuoteResponseItem[];

// TBO Fare Rules Types
export interface TBOFareRule {
    airline: string;
    origin: string;
    destination: string;
    fareBasisCode: string;
    fareInclusions: string | null;
    fareRestriction: string | null;
    fareRuleDetail: string | null;
}

export interface TBOFareRulesQuote {
    traceId: string;
    fareRules: TBOFareRule[];
}

export interface TBOFareRulesResponseItem {
    outboundFareQuote?: TBOFareRulesQuote;
    inboundFareQuote?: TBOFareRulesQuote;
}

export type TBOFareRulesResponse = TBOFareRulesResponseItem[];
