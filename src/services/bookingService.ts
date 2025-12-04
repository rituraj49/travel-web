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
}

export default BookingService;
