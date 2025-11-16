// Utility to get airline logo URLs
// Using a CDN service that provides airline logos by IATA code

export const getAirlineLogo = (carrierCode: string): string => {
  // Using the airlinelogos.co service which provides airline logos by IATA code
  // Fallback to a generic airline icon if logo is not available
  // return `https://images.kiwi.com/airlines/64x64/${carrierCode}.png`;
  return `/assets/airlines/${carrierCode}.gif`
};

export const getAirlineLogoFallback = (carrierCode: string): string => {
  // Alternative CDN service as fallback
  return `https://pics.avs.io/200/200/${carrierCode}.png`;
};

// Map of common airline names to their IATA codes
// This helps when we only have the carrier name
export const airlineNameToCode: Record<string, string> = {
  // Major US Airlines
  "American Airlines": "AA",
  "Delta Air Lines": "DL",
  "United Airlines": "UA",
  "Southwest Airlines": "WN",
  "JetBlue Airways": "B6",
  "Alaska Airlines": "AS",
  "Spirit Airlines": "NK",
  "Frontier Airlines": "F9",
  
  // Major European Airlines
  "British Airways": "BA",
  "Lufthansa": "LH",
  "Air France": "AF",
  "KLM": "KL",
  "Ryanair": "FR",
  "easyJet": "U2",
  "Turkish Airlines": "TK",
  "Iberia": "IB",
  "Swiss International Air Lines": "LX",
  "Austrian Airlines": "OS",
  "Brussels Airlines": "SN",
  "TAP Air Portugal": "TP",
  "Scandinavian Airlines": "SK",
  "Finnair": "AY",
  "Aeroflot": "SU",
  
  // Middle Eastern Airlines
  "Emirates": "EK",
  "Qatar Airways": "QR",
  "Etihad Airways": "EY",
  "Saudi Arabian Airlines": "SV",
  "Kuwait Airways": "KU",
  "Oman Air": "WY",
  
  // Asian Airlines
  "Singapore Airlines": "SQ",
  "Cathay Pacific": "CX",
  "Japan Airlines": "JL",
  "All Nippon Airways": "NH",
  "Korean Air": "KE",
  "Asiana Airlines": "OZ",
  "China Eastern Airlines": "MU",
  "China Southern Airlines": "CZ",
  "Air China": "CA",
  "Thai Airways": "TG",
  "Malaysia Airlines": "MH",
  "Garuda Indonesia": "GA",
  "Philippine Airlines": "PR",
  "Vietnam Airlines": "VN",
  "Air India": "AI",
  "IndiGo": "6E",
  "SpiceJet": "SG",
  "Vistara": "UK",
  "AirAsia": "AK",
  
  // Australian/Oceania Airlines
  "Qantas": "QF",
  "Virgin Australia": "VA",
  "Air New Zealand": "NZ",
  
  // Latin American Airlines
  "LATAM Airlines": "LA",
  "Avianca": "AV",
  "Aeromexico": "AM",
  "Copa Airlines": "CM",
  "Gol Transportes Aéreos": "G3",
  
  // African Airlines
  "Ethiopian Airlines": "ET",
  "South African Airways": "SA",
  "Kenya Airways": "KQ",
  "EgyptAir": "MS",
  "Royal Air Maroc": "AT",
  
  // Canadian Airlines
  "Air Canada": "AC",
  "WestJet": "WS",
};

// Extract carrier code from carrier name or code
export const extractCarrierCode = (carrierNameOrCode: string): string => {
  // If it's already a 2-letter code, return it
  if (/^[A-Z0-9]{2}$/.test(carrierNameOrCode)) {
    return carrierNameOrCode;
  }
  
  // Try to find in the mapping
  const code = airlineNameToCode[carrierNameOrCode];
  if (code) {
    return code;
  }
  
  // Try to extract from patterns like "AA123" or "AA 123"
  const match = carrierNameOrCode.match(/^([A-Z0-9]{2})/);
  if (match) {
    return match[1];
  }
  
  // Return the original string if no match found
  return carrierNameOrCode;
};

