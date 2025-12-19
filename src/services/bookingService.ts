import axiosInstance from "../config/api/axios.config";
import type { 
  FlightOrderRequest, 
  BookingResponse, 
  TravelerDetails, 
  ContactInfo, 
  FormOfPayment,
  Passenger,
  Contact 
} from "../types/flightTypes";

/**
 * Booking Service - Handles all booking-related API calls
 * Based on the BookFlightOld implementation
 */
export class BookingService {
  private static readonly ENDPOINTS = {
    CREATE_ORDER: "flights/flight-order",
    GET_ORDER: "flights/flight-order", 
    CONFIRM_PRICE: "flights/price",
    // Alternative endpoints to try
    CREATE_ORDER_ALT: "flightOrderCreate", // From Swagger URL
  };

  /**
   * Create a flight booking order
   * @param flightOffer - The selected flight offer object or ID
   * @param passengers - Array of passenger details
   * @param contact - Contact information
   * @param paymentDetails - Optional payment information
   * @returns Promise<BookingResponse>
   */
  static async createBooking(
    flightOffer: any | string,
    passengers: Passenger[],
    contact: Contact,
    paymentDetails?: {
      cardName: string;
      cardNumber: string;
      expiryMonth: string;
      expiryYear: string;
      cvv: string;
    }
  ): Promise<BookingResponse> {
    try {
      // Convert passengers to TravelerDetails format - match the backend expected structure
      const travelers = passengers.map((passenger, index) => {
        const isLead = index === 0; // First passenger is the lead traveler
        const traveler: any = {
          id: String(index + 1),
          dateOfBirth: passenger.dob,
          gender: (passenger.gender || "").toUpperCase(),
          name: {
            firstName: passenger.firstName,
            lastName: passenger.lastName,
          },
        };

        // Only the lead traveler gets contact information
        if (isLead) {
          traveler.contact = {
            emailAddress: contact.email,
            phones: [
              {
                deviceType: "MOBILE",
                countryCallingCode: contact.countryCode.replace("+", ""),
                number: contact.phone,
              },
            ],
          };
        }

        // Add passport documents if provided
        if (passenger.passport) {
          traveler.documents = [
            {
              documentType: "PASSPORT",
              number: passenger.passport,
              issuanceDate: "2020-01-01", // Default date - should be provided by user
              expiryDate: "2030-01-01", // Default date - should be provided by user
              issuanceCountry: "IN", // Default country - should be configurable
              validityCountry: "IN", // Default country - should be configurable
              holder: true,
            },
          ];
        }

        return traveler;
      });

      // Create contact info - match the backend expected structure
      const orderContacts = contact.email || contact.phone
        ? [
            {
              addresseeName: {
                firstName: passengers[0]?.firstName || "Lead",
                lastName: passengers[0]?.lastName || "Passenger",
              },
              purpose: "STANDARD",
              emailAddress: contact.email,
              phones: contact.phone
                ? [
                    {
                      deviceType: "MOBILE",
                      countryCallingCode: contact.countryCode.replace("+", ""),
                      number: contact.phone,
                    },
                  ]
                : [],
            },
          ]
        : [];

      // Create form of payment if provided
      let formOfPayments: FormOfPayment[] | undefined;
      if (paymentDetails) {
        const brand = this.detectCardBrand(paymentDetails.cardNumber);
        if (brand) {
          formOfPayments = [
            {
              creditCard: {
                brand,
                holder: paymentDetails.cardName,
                number: paymentDetails.cardNumber.replace(/\s/g, ""),
                expiryDate: `${paymentDetails.expiryYear}-${paymentDetails.expiryMonth.padStart(2, "0")}`,
                securityCode: paymentDetails.cvv,
              },
            },
          ];
        }
      }

      // Get flight offer ID - either use the provided ID or generate one from flight data
      const flightOfferId = typeof flightOffer === 'string' 
        ? flightOffer 
        : this.generateFlightOfferId(flightOffer);
      
      console.log("Generated flight offer ID:", flightOfferId);

      // Validate that we have travelers
      if (!travelers || travelers.length === 0) {
        throw new Error("No travelers data available for booking");
      }

      console.log("Travelers count:", travelers.length);
      console.log("Travelers data:", JSON.stringify(travelers, null, 2));

      // Create the booking request - try different structures to match backend
      const bookingRequestWithWrapper = {
        data: {
          type: "flight-order",
          flightOffers: [flightOfferId],
          travelers: travelers,
          contacts: orderContacts,
          ...(formOfPayments && { formOfPayments }),
        },
      };

      // Alternative: try without data wrapper (direct structure)
      const bookingRequestDirect = {
        type: "flight-order",
        flightOffers: [flightOfferId],
        travelers: travelers,
        contacts: orderContacts,
        ...(formOfPayments && { formOfPayments }),
      };

      console.log("Creating booking with payload (with wrapper):", JSON.stringify(bookingRequestWithWrapper, null, 2));
      console.log("Creating booking with payload (direct):", JSON.stringify(bookingRequestDirect, null, 2));
      console.log("API endpoint:", this.ENDPOINTS.CREATE_ORDER);
      console.log("Base URL:", axiosInstance.defaults.baseURL);

      // Try different approaches to find the correct API structure
      let response;
      let lastError;
      
      try {
        // Try 1: With wrapper (as in old implementation)
        console.log("Trying with data wrapper...");
        response = await axiosInstance.post<BookingResponse>(
          this.ENDPOINTS.CREATE_ORDER,
          bookingRequestWithWrapper
        );
      } catch (error: any) {
        lastError = error;
        console.log("Failed with wrapper, trying direct structure...");
        
        try {
          // Try 2: Direct structure
          response = await axiosInstance.post<BookingResponse>(
            this.ENDPOINTS.CREATE_ORDER,
            bookingRequestDirect
          );
        } catch (error2: any) {
          lastError = error2;
          console.log("Failed with direct structure, trying alternative endpoint...");
          
          try {
            // Try 3: Alternative endpoint with direct structure
            response = await axiosInstance.post<BookingResponse>(
              this.ENDPOINTS.CREATE_ORDER_ALT,
              bookingRequestDirect
            );
          } catch (error3: any) {
            lastError = error3;
            console.log("All attempts failed, throwing last error...");
            throw error3;
          }
        }
      }

      console.log("Booking created successfully:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("Booking creation failed:", error);
      
      // Log the full error response for debugging
      if (error.response) {
        console.error("Error response data:", error.response.data);
        console.error("Error response status:", error.response.status);
        console.error("Error response headers:", error.response.headers);
      }
      
      throw this.handleBookingError(error);
    }
  }

  /**
   * Fetch booking details by order ID
   * @param orderId - The booking order ID
   * @returns Promise<BookingResponse>
   */
  static async getBooking(orderId: string): Promise<BookingResponse> {
    try {
      const response = await axiosInstance.get<BookingResponse>(
        `${this.ENDPOINTS.GET_ORDER}/${orderId}`
      );
      return response.data;
    } catch (error) {
      console.error("Failed to fetch booking:", error);
      throw this.handleBookingError(error);
    }
  }

  /**
   * Confirm flight pricing before booking
   * @param flightOfferId - The flight offer ID
   * @returns Promise<any>
   */
  static async confirmPrice(flightOfferId: string): Promise<any> {
    try {
      const response = await axiosInstance.get(
        `${this.ENDPOINTS.CONFIRM_PRICE}?flightOfferId=${flightOfferId}`
      );
      return response.data;
    } catch (error) {
      console.error("Price confirmation failed:", error);
      throw this.handleBookingError(error);
    }
  }

  /**
   * Generate a flight offer ID from flight data
   * @param flight - The flight object
   * @returns string
   */
  private static generateFlightOfferId(flight: any): string {
    if (flight.id) return flight.id;
    
    // Generate ID from flight data
    const trip = flight.trips?.[0];
    const firstLeg = trip?.legs?.[0];
    
    if (firstLeg) {
      const departure = firstLeg.departureAirport;
      const arrival = trip.legs[trip.legs.length - 1]?.arrivalAirport;
      const departureTime = new Date(firstLeg.departureDateTime).toISOString().slice(0, 10);
      const carrier = firstLeg.carrierName?.replace(/\s+/g, '');
      
      return `${carrier}-${departure}-${arrival}-${departureTime}-${flight.totalPrice}`.toUpperCase();
    }
    
    // Fallback: generate random ID
    return `FLIGHT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }

  /**
   * Detect credit card brand from card number
   * @param cardNumber - The credit card number
   * @returns string | null
   */
  private static detectCardBrand(cardNumber: string): string | null {
    const sanitized = cardNumber.replace(/\s/g, "");
    
    if (/^4/.test(sanitized)) return "VISA";
    if (/^5[1-5]/.test(sanitized)) return "MASTERCARD";
    if (/^3[47]/.test(sanitized)) return "AMEX";
    if (/^6(?:011|5)/.test(sanitized)) return "DISCOVER";
    
    return null;
  }

  /**
   * Handle booking API errors
   * @param error - The error object
   * @returns Error
   */
  private static handleBookingError(error: any): Error {
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const message = error.response.data?.message || error.response.data?.error || "Booking failed";
      
      switch (status) {
        case 400:
          return new Error("Invalid booking data. Please check your information and try again.");
        case 401:
          return new Error("Authentication failed. Please try again.");
        case 404:
          return new Error("Flight offer not found. Please select a different flight.");
        case 409:
          return new Error("Booking conflict. This flight may no longer be available.");
        case 422:
          return new Error("Invalid passenger or payment information. Please check your details.");
        case 500:
          return new Error("Server error. Please try again later or contact support.");
        default:
          return new Error(`Booking failed: ${message}`);
      }
    } else if (error.request) {
      // Network error
      return new Error("Network error. Please check your connection and try again.");
    } else {
      // Other error
      return new Error(error.message || "An unexpected error occurred. Please try again.");
    }
  }

  /**
   * Validate booking data before sending to API
   * @param passengers - Array of passenger details
   * @param contact - Contact information
   * @param flightOffer - Flight offer object or ID
   * @returns boolean
   */
  static validateBookingData(
    passengers: Passenger[],
    contact: Contact,
    flightOffer: any | string
  ): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Validate flight offer
    if (!flightOffer) {
      errors.push("No flight selected");
    }

    // Validate passengers
    if (!passengers || passengers.length === 0) {
      errors.push("At least one passenger is required");
    } else {
      passengers.forEach((passenger, index) => {
        if (!passenger.firstName?.trim()) {
          errors.push(`Passenger ${index + 1}: First name is required`);
        }
        if (!passenger.lastName?.trim()) {
          errors.push(`Passenger ${index + 1}: Last name is required`);
        }
        if (!passenger.dob) {
          errors.push(`Passenger ${index + 1}: Date of birth is required`);
        }
        if (!passenger.gender) {
          errors.push(`Passenger ${index + 1}: Gender is required`);
        }
      });
    }

    // Validate contact
    if (!contact.email?.trim()) {
      errors.push("Email address is required");
    }
    if (!contact.phone?.trim()) {
      errors.push("Phone number is required");
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (contact.email && !emailRegex.test(contact.email)) {
      errors.push("Invalid email address format");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Format booking reference for display
   * @param orderId - The order ID
   * @returns string
   */
  static formatBookingReference(orderId: string): string {
    // Format: SKY-XXXXXX (6 characters)
    const cleanId = orderId.replace(/[^A-Z0-9]/gi, "").toUpperCase();
    return `SKY-${cleanId.slice(-6)}`;
  }
}

export default BookingService;
