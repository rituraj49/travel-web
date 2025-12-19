import type { Passenger, Contact } from "../types/flightTypes";

export const validatePassenger = (passenger: Passenger) => {
  const errors = {
    firstName: !passenger.firstName.trim() ? "First name is required" : "",
    lastName: !passenger.lastName.trim() ? "Last name is required" : "",
    dob: !passenger.dob ? "Date of birth is required" : "",
    gender: !passenger.gender ? "Gender is required" : "",
    nationality: !passenger.nationality ? "nationality is required": "",
    expiryDate: !passenger.expiryDate ? "expiryu date is required": ""
  };
  
  return {
    errors,
    isValid: !Object.values(errors).some(error => error !== ""),
  };
};

export const validateContact = (contact: Contact) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10,15}$/;
  
  const errors = {
    email: !contact.email.trim() 
      ? "Email is required" 
      : !emailRegex.test(contact.email) 
        ? "Please enter a valid email" 
        : "",
    phone: !contact.phone.trim() 
      ? "Phone number is required" 
      : !phoneRegex.test(contact.phone.replace(/\D/g, "")) 
        ? "Please enter a valid phone number" 
        : "",
    countryCode: "",
  };
  
  return {
    errors,
    isValid: !Object.values(errors).some(error => error !== ""),
  };
};

export const validateAllPassengers = (passengers: Passenger[]) => {
  return passengers.every(passenger => validatePassenger(passenger).isValid);
};
