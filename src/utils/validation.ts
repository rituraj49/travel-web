import type { Passenger, Contact, PassengerFormErrors } from "../types/flightTypes";

export const validatePassenger = (passenger: Passenger): { isValid: boolean; errors: PassengerFormErrors["passengers"][0] } => {
  const errors: PassengerFormErrors["passengers"][0] = {
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    passport: "",
    nationality: "",
    expiryDate: "",
    issuanceDate: "",
    // addressLine1: "",
    // city: "",
    // country: "",
    // countryCode: "",
  };

  if (!passenger.firstName.trim()) errors.firstName = "First name is required";
  if (!passenger.lastName.trim()) errors.lastName = "Last name is required";
  if (!passenger.dob) errors.dob = "Date of birth is required";
  if (!passenger.gender) errors.gender = "Gender is required";
  // if (!passenger.addressLine1) errors.addressLine1 = "Address Line 1 is required";
  // if (!passenger.city) errors.city = "City is required";
  // if (!passenger.country) errors.country = "Country is required";
  // if (!passenger.countryCode) errors.countryCode = "Country code is required";
  if (!passenger.passport) errors.passport = "Passport is required";
  // Nationality and expiryDate are optional
  if (passenger.passport && !passenger.nationality) errors.nationality = "Nationality is required for passport";
  if (passenger.passport && !passenger.issuanceDate) errors.expiryDate = "Issuance date is required for passport";
  if (passenger.passport && !passenger.expiryDate) errors.expiryDate = "Expiry date is required for passport";
  else if (passenger.passport && passenger.expiryDate) {
    const expiry = new Date(passenger.expiryDate);
    const now = new Date();

    const sixMonthsFromNow = new Date();
    sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6);

    if (expiry < sixMonthsFromNow) {
      errors.expiryDate = "Just a friendly reminder to renew your passport as it is about to expire"
    }
  }

  const isValid = Object.values(errors).every((error) => error === "");
  return { isValid, errors };
};

export const validateContact = (contact: Contact): { isValid: boolean; errors: PassengerFormErrors["contact"] } => {
  const errors: PassengerFormErrors["contact"] = {
    email: "",
    phone: "",
    countryCode: "",
    addressLine1: "",
    city: "",
    postalCode: "",
    country: "",
  };

  if (!contact.email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    errors.email = "Invalid email format";
  }

  if (!contact.phone) {
    errors.phone = "Phone number is required";
  } else if (!/^\d{10}$/.test(contact.phone)) {
    errors.phone = "Phone number must be 10 digits";
  }

  if (!contact.countryCode) {
    errors.countryCode = "Country code is required";
  }

  if (!contact.addressLine1) {
    errors.addressLine1 = "Address Line 1 is required";
  }

  if (!contact.city) {
    errors.city = "City is required";
  }

  if (!contact.postalCode) {
    errors.postalCode = "Postal code is required";
  } else if (!/^\d{5,6}$/.test(contact.postalCode)) {
    errors.postalCode = "Invalid postal code format";
  }

  if (!contact.country) {
    errors.country = "Country is required";
  }

  const isValid = Object.values(errors).every((error) => error === "");
  return { isValid, errors };
};

export const validateAllPassengers = (passengers: Passenger[]): boolean => {
  return passengers.every((passenger) => validatePassenger(passenger).isValid);
};
