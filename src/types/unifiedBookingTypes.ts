import type { TravelerDetails } from "./flightTypes";
import type { Guest, RoomAssociation, TravelAgent, Payment } from "./hotelBookingTypes";

/**
 * Payload consumed by the unified booking endpoint. It contains the minimal information
 * required to build both the flight-order request and the hotel-booking request without
 * repeating any fields.
 */
export interface UnifiedBookingRequest {
  /**
   * Flight offer identifier returned from the flight search engine.
   */
  flightOffer: string;
  /**
   * Travelers (passenger) information required to complete the flight booking.
   */
  travelers: TravelerDetails[];
  /**
   * Hotel-specific data is nested under `hotel` so field names that only belong to the hotel flow
   * don’t collide with the flight payload.
   */
  hotel: {
    guests: Guest[];
    travelAgent?: TravelAgent;
    roomAssociations: RoomAssociation[];
    payment: Payment;
  };
}
