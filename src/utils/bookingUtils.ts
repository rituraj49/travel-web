import type { Passenger, Contact } from "../types/flightTypes";

/**
 * Booking Utilities - Helper functions for booking operations
 */

/**
 * Convert passenger data to API format
 * @param passengers - Array of passenger details
 * @param contact - Contact information
 * @returns Formatted travelers data
 */
export const formatPassengersForAPI = (passengers: Passenger[], contact: Contact) => {
  return passengers.map((passenger, index) => ({
    id: `traveler-${index + 1}`,
    dateOfBirth: passenger.dob,
    gender: passenger.gender === "Male" ? "MALE" : passenger.gender === "Female" ? "FEMALE" : "OTHER",
    firstName: passenger.firstName,
    lastName: passenger.lastName,
    email: contact.email,
    phones: [
      {
        deviceType: "MOBILE" as const,
        countryCallingCode: contact.countryCode.replace("+", ""),
        number: contact.phone,
      },
    ],
    documents: passenger.passport ? [
      {
        number: passenger.passport,
        expiryDate: "", // Would need to be provided by user
        issuanceCountry: "US", // Default, should be configurable
        nationality: "US", // Default, should be configurable
        documentType: "PASSPORT" as const,
        holder: true,
      },
    ] : [],
  }));
};

/**
 * Format contact information for API
 * @param contact - Contact information
 * @param primaryPassenger - Primary passenger details
 * @returns Formatted contact data
 */
export const formatContactForAPI = (contact: Contact, primaryPassenger: Passenger) => {
  return {
    addresseeName: {
      firstName: primaryPassenger.firstName,
      lastName: primaryPassenger.lastName,
    },
    purpose: "LEISURE",
    phones: [
      {
        deviceType: "MOBILE" as const,
        countryCallingCode: contact.countryCode.replace("+", ""),
        number: contact.phone,
      },
    ],
    emailAddress: contact.email,
  };
};

/**
 * Detect credit card brand from card number
 * @param cardNumber - The credit card number
 * @returns Card brand or null
 */
export const detectCardBrand = (cardNumber: string): string | null => {
  const sanitized = cardNumber.replace(/\s/g, "");
  
  if (/^4/.test(sanitized)) return "VISA";
  if (/^5[1-5]/.test(sanitized)) return "MASTERCARD";
  if (/^3[47]/.test(sanitized)) return "AMEX";
  if (/^6(?:011|5)/.test(sanitized)) return "DISCOVER";
  
  return null;
};

/**
 * Format expiry date for API (YYYY-MM format)
 * @param expiryMonth - Month (MM format)
 * @param expiryYear - Year (YYYY format)
 * @returns Formatted expiry date
 */
export const formatExpiryDateForAPI = (expiryMonth: string, expiryYear: string): string => {
  return `${expiryYear}-${expiryMonth.padStart(2, "0")}`;
};

/**
 * Format booking reference for display
 * @param orderId - The order ID
 * @returns Formatted booking reference
 */
export const formatBookingReference = (orderId: string): string => {
  const cleanId = orderId.replace(/[^A-Z0-9]/gi, "").toUpperCase();
  return `SKY-${cleanId.slice(-6)}`;
};

/**
 * Validate email format
 * @param email - Email address to validate
 * @returns boolean
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number format
 * @param phone - Phone number to validate
 * @returns boolean
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
};

/**
 * Validate card number format
 * @param cardNumber - Card number to validate
 * @returns boolean
 */
export const isValidCardNumber = (cardNumber: string): boolean => {
  const cleaned = cardNumber.replace(/\s/g, "");
  return /^\d{13,19}$/.test(cleaned);
};

/**
 * Validate CVV format
 * @param cvv - CVV to validate
 * @returns boolean
 */
export const isValidCVV = (cvv: string): boolean => {
  return /^\d{3,4}$/.test(cvv);
};

/**
 * Validate expiry date
 * @param expiryDate - Expiry date in MM/YY format
 * @returns boolean
 */
export const isValidExpiryDate = (expiryDate: string): boolean => {
  const [month, year] = expiryDate.split("/");
  if (!month || !year) return false;
  
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100;
  const currentMonth = currentDate.getMonth() + 1;
  
  const expMonth = parseInt(month);
  const expYear = parseInt(year);
  
  if (expMonth < 1 || expMonth > 12) return false;
  if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) return false;
  
  return true;
};

/**
 * Generate a random booking reference for testing
 * @returns Random booking reference
 */
export const generateTestBookingReference = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `SKY-${result}`;
};

/**
 * Format currency for display
 * @param amount - Amount to format
 * @param currencyCode - Currency code (e.g., USD, EUR)
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: string | number, currencyCode: string = "USD"): string => {
  const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  
  const currencySymbols: { [key: string]: string } = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    INR: "₹",
    JPY: "¥",
  };
  
  const symbol = currencySymbols[currencyCode] || currencyCode;
  
  return `${symbol}${numAmount.toLocaleString()}`;
};

/**
 * Calculate total booking amount including add-ons
 * @param basePrice - Base flight price
 * @param addOnCost - Additional add-on costs
 * @returns Total amount
 */
export const calculateTotalAmount = (basePrice: string | number, addOnCost: number = 0): number => {
  const base = typeof basePrice === "string" ? parseFloat(basePrice) : basePrice;
  return base + addOnCost;
};

export const legsPerTrip = (flight: any) => {
  return flight.flightLegs.reduce((acc: any, leg: any) => {
    if (!acc[leg.tripNo]) acc[leg.tripNo] = [];

    acc[leg.tripNo].push(leg);

    return acc;
  }, {});
}