import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Paper, Button, CircularProgress, useTheme, TextField, IconButton, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import Lottie from "lottie-react";
import FlightCardsContainerChatBot from "./FlightCardsContainerChatBot";
import ActivityCardChatBot from "./ActivityCardChatBot";
import ActivityMap from "../activities/ActivityMap";
import robotAnimation from "../../assets/RobotBotAnimation.json";
import { setFrom, setTo, setDepartureDate, setReturnDate, setAdults, setChildren, setInfants, setCurrentStep, setOnwardFlights, setReturnFlights, setTraceId, setSelectedOutboundFlight } from "../../redux/slices/flightSearchSlice";
import { useAppDispatch } from "../../redux/store/hooks";
import { resetBooking, setSelectedFlight } from "../../redux/slices/bookingSlice";
import { config } from "../../config/api/api.config";
import { activityService } from "../../services/activityService";

// Types
interface FlightParams {
  origin: string;
  destination: string;
  date: string;
  adults: number;
  returnDate?: string;
  children?: number;
  infants?: number;
}

interface FlightLeg {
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
  taxBreakup: Array<{ key: string; value: string }>;
  yqTax: string;
  pgCharge: string;
  otherCharges: string;
  chargesBreakup: Array<{ key: string; value: string }>;
  publishedFare: string;
  serviceFee: string;
  travelerDetails: Array<{
    travelerType: string;
    travelersCount: number;
    baseFare: string;
    tax: string;
    taxBreakup: Array<{ key: string; value: string }>;
    yqTax: string;
    pgCharge: string;
  }>;
  flightLegs: FlightLeg[];
  totalLayover: string;
  lcc: boolean;
}

interface FlightAPIResponse {
  traceId: string;
  from: string;
  to: string;
  flightsAvailable: {
    outboundFlights: TBOFlight[];
  };
}

interface ActivityParams {
  location: string;
}

interface Activity {
  id: string;
  name: string;
  shortDescription?: string;
  description: string;
  price: { amount: string; currencyCode: string };
  bookingLink: string;
  pictures: string[];
  geoCode: { latitude: string; longitude: string };
}

interface Message {
  role: "user" | "assistant";
  text: string;
  flightParams?: FlightParams;
  flights?: TBOFlight[];
  activityParams?: { coords: { latitude: number; longitude: number } };
  activities?: Activity[];
}

// Constants
const DEFAULT_COORDS = { latitude: 51.5074, longitude: -0.1278 }; // London
// const FLIGHT_API_BASE_URL = `http://localhopst:8080/tbo/flights/search`;
const FLIGHT_API_BASE_URL = `${config.api_url}/tbo/flights/search`;

// Hardcoded activities for testing
const activitiesMap = [
  {
    id: "65709974",
    type: "activity",
    title: "Four Centuries of Entertainment on London's South Bank: A Self-Guided Audio Tour",
    subtitle: "None",
    description: "<div><p>Walk from London Bridge to the Tate Modern while you explore the South Bank of the River Thames at your own pace on this affordable self-guided tour...</p></div>",
    geoCode: { latitude: "51.5099787", longitude: "-0.0859812" },
    images: [
      "https://images.holibob.tech/eyJrZXkiOiJ...",
      "https://images.holibob.tech/eyJrZXkiOiJ..."
    ],
    bookingLink: "https://amadeus.booking.holibob.tech/product/e3a959a2-4ea7-4f2c-a72f-369ede3b6376",
    price: { currency: "GBP", amount: "6.0" },
    duration: "45 minutes",
    additionalInfo: "None"
  },
  {
    id: "137341038",
    type: "activity",
    title: "Build Your Own 7-hour Private London Tour in a Black Cab",
    subtitle: "None",
    description: "<div><p>At <strong>Black Cab Heritage Tours</strong>, we have a wide range of private tours...</p></div>",
    geoCode: { latitude: "51.5069873", longitude: "-0.123196" },
    images: [
      "https://images.holibob.tech/eyJrZXkiOiJ...",
      "https://images.holibob.tech/eyJrZXkiOiJ..."
    ],
    bookingLink: "https://amadeus.booking.holibob.tech/product/7cc5ca39-9bde-43d4-90c5-222469997f12",
    price: { currency: "GBP", amount: "770.0" },
    duration: "7 hours",
    additionalInfo: "None"
  },
];

// Utility functions
const parseBoldText = (text: unknown): string => {
  if (typeof text !== "string") {
    console.warn("parseBoldText received non-string input:", text);
    return String(text ?? "⚠️ Invalid message content");
  }
  return text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
};

const getCurrentLocation = (): Promise<{ latitude: number; longitude: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      (error) => reject(error)
    );
  });
};

const geocodeLocation = async (location: string): Promise<{ latitude: number; longitude: number }> => {
  try {
    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1`
    );
    const geoData = await geoRes.json();
    if (geoData[0]) {
      return { latitude: parseFloat(geoData[0].lat), longitude: parseFloat(geoData[0].lon) };
    }
    return DEFAULT_COORDS;
  } catch (error) {
    console.warn("Geocoding failed, using default coords");
    return DEFAULT_COORDS;
  }
};

// Main component
const ChatBot: React.FC = () => {
  const theme = useTheme();
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Hi 👋, how can I help you with your **flight booking** or **activities**?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(resetBooking());
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Fetch flights from API using direct fetch
  const fetchFlights = async (flightParams: FlightParams): Promise<TBOFlight[]> => {
    try {
      console.log("Fetching flights with params:", flightParams);

      // Build query parameters
      const queryParams = new URLSearchParams({
        originLocationCode: flightParams.origin,
        destinationLocationCode: flightParams.destination,
        departureDate: flightParams.date,
        adults: flightParams.adults?.toString() || "1",
        children: flightParams.children?.toString() || "0",
        infants: flightParams.infants?.toString() || "0",
        travelClass: "ECONOMY",
        currencyCode: "INR",
        max: "5",
        nonStop: "false"
      });

      // Add returnDate if provided
      if (flightParams.returnDate) {
        queryParams.append("returnDate", flightParams.returnDate);
      }

      const url = `${FLIGHT_API_BASE_URL}?${queryParams.toString()}`;
      console.log("Flight API URL:", url);

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Flight API failed with status: ${response.status}`);
      }

      const apiResponse: FlightAPIResponse = await response.json();
      console.log("Flight API response:", apiResponse);

      dispatch(setTraceId(apiResponse.traceId));
      if (!apiResponse.flightsAvailable?.outboundFlights || !Array.isArray(apiResponse.flightsAvailable.outboundFlights)) {
        throw new Error("Invalid flight data format received");
      }

      return apiResponse.flightsAvailable.outboundFlights;
    } catch (error) {
      console.error("Flight API failed:", error);
      console.warn("Using mock flight data as fallback");

      // Return mock data as fallback that matches TBOFlight structure
      return [
        {
          resultIndex: "MOCK1",
          refundable: true,
          passportRequired: false,
          currency: "INR",
          lastTicketDate: null,
          totalBaseFareAmount: "45000",
          totalTaxAmount: "5000",
          taxBreakup: [],
          yqTax: "0",
          pgCharge: "0",
          otherCharges: "0",
          chargesBreakup: [],
          publishedFare: "50000",
          serviceFee: "0",
          travelerDetails: [
            {
              travelerType: "ADULT",
              travelersCount: 1,
              baseFare: "45000",
              tax: "5000",
              taxBreakup: [],
              yqTax: "0",
              pgCharge: "0"
            }
          ],
          flightLegs: [
            {
              legNo: 1,
              tripType: "OUTBOUND",
              seatsAvailable: 7,
              baggage: "15 KG",
              cabinBaggage: "7 Kgs",
              cabinClass: "ECONOMY",
              carrierCode: "AI",
              carrierName: "Air India",
              operatingCarrier: "AI",
              flightNumber: "202",
              aircraftCode: "320",
              departureAirport: flightParams.origin,
              departureAirportName: "Departure Airport",
              departureTerminal: "1",
              departureCityName: "City",
              departureCountryName: "Country",
              departureDateTime: `${flightParams.date}T10:00:00`,
              arrivalAirport: flightParams.destination,
              arrivalAirportName: "Arrival Airport",
              arrivalTerminal: "1",
              arrivalCityName: "City",
              arrivalCountryName: "Country",
              arrivalDateTime: `${flightParams.date}T13:00:00`,
              duration: "3h 00m",
              layoverDuration: null,
              fareBasisCode: "ABC123",
              flightStatus: "Confirmed",
              airlinePnr: null
            }
          ],
          totalLayover: "0h 0m",
          lcc: false
        }
      ];
    }
  };

  // Fetch activities data
  const fetchActivities = async (activityParams: ActivityParams): Promise<{ activities: Activity[], coords: { latitude: number; longitude: number } }> => {
    let coords = DEFAULT_COORDS;

    try {
      if (activityParams.location === "current location") {
        coords = await getCurrentLocation();
      } else if (activityParams.location) {
        coords = await geocodeLocation(activityParams.location);
      }
    } catch (error) {
      console.warn("Location detection failed, using default coords");
    }
    const data = await activityService.fetchActivities({
      latitude: coords.latitude,
      longitude: coords.longitude,
      radius: 1,
    });
    // Map hardcoded activities to Activity interface
    const activities: Activity[] = data.length > 0 ? data : activitiesMap.map((act: any) => ({
      id: act.id,
      name: act.title,
      shortDescription: act.subtitle,
      description: act.description,
      price: { amount: act.price.amount, currencyCode: act.price.currency },
      bookingLink: act.bookingLink,
      pictures: act.images,
      geoCode: act.geoCode || { latitude: coords.latitude.toString(), longitude: coords.longitude.toString() },
    }));

    return { activities, coords };
  };

  const handleSend = async (userInput?: string) => {
    const finalInput = userInput || input.trim();
    if (!finalInput) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Please enter a message to continue." },
      ]);
      return;
    }

    const userMessage: Message = { role: "user", text: finalInput };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = messages.slice(-10).map((msg) => ({
        role: msg.role,
        content: msg.text,
      }));
      const apiUserMessage = { role: userMessage.role, content: userMessage.text };

      // const response = await fetch("http://localhost:8000", {
      const response = await fetch(config.chatbot_url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: "You are SkyHub Assistant, a helpful flight booking and activities assistant." },
            ...apiMessages,
            apiUserMessage,
          ],
        }),
      });

      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

      const data = await response.json();
      console.log("Backend response:", JSON.stringify(data, null, 2));

      const botMessageData = data.choices?.[0]?.message;
      const botText = botMessageData?.content || "⚠️ Invalid response from server";
      const flightParams = botMessageData?.flight_params;
      const missingFields = botMessageData?.missing_fields || [];
      const activityParams = botMessageData?.activity_params;

      // Handle missing flight fields
      if (missingFields && missingFields.length > 0) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: botText,
            flightParams: flightParams,
          },
        ]);
        setLoading(false);
        return;
      }

      let flightsData: TBOFlight[] = [];
      let activitiesData: Activity[] = [];
      let resolvedCoords: { latitude: number; longitude: number } | undefined;

      // Fetch flights if we have complete parameters
      if (flightParams && flightParams.origin && flightParams.destination && flightParams.date) {
        flightsData = await fetchFlights(flightParams);
      }

      // Handle activities
      else if (activityParams) {
        const activityResult = await fetchActivities(activityParams);
        activitiesData = activityResult.activities;
        resolvedCoords = activityResult.coords;
      }

      // Build and show bot response
      const botMessage: Message = {
        role: "assistant",
        text: botText,
        flightParams: flightsData.length > 0 ? flightParams : undefined,
        flights: flightsData.length > 0 ? flightsData : undefined,
        activityParams: resolvedCoords ? { coords: resolvedCoords } : undefined,
        activities: activitiesData.length > 0 ? activitiesData : undefined,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        role: "assistant",
        text: error instanceof Error ? `⚠️ Error: ${error.message}` : "⚠️ Oops! Something went wrong. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSeeMore = (flightParams?: FlightParams) => {
    if (!flightParams?.origin || !flightParams?.destination || !flightParams?.date) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "⚠️ Sorry, I couldn't find complete flight details. Please provide origin, destination, and date.",
        },
      ]);
      return;
    }

    // Clear any existing flight data first
    localStorage.removeItem('flights');

    // Format dates properly for Redux store and API
    const formatDateForRedux = (dateString: string): Date => {
      // Handle various date formats
      let date: Date;

      if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        // Already in yyyy-MM-dd format
        date = new Date(dateString + 'T00:00:00');
      } else if (dateString.includes('T')) {
        // Contains time component
        date = new Date(dateString);
      } else {
        // Try to parse as ISO or create new date
        date = new Date(dateString);
      }

      // Validate the date
      if (isNaN(date.getTime())) {
        console.warn('Invalid date detected, using current date as fallback:', dateString);
        return new Date();
      }

      return date;
    };

    const formatDateForAPI = (dateString: string): string => {
      // Ensure date is in yyyy-MM-dd format for API (NOT yyyy-MM-ddTHH:mm:ss)
      const date = formatDateForRedux(dateString);
      return date.toISOString().split('T')[0]; // This returns yyyy-MM-dd
    };

    // Get properly formatted dates
    const departureDateForRedux = formatDateForRedux(flightParams.date);
    const departureDateForAPI = formatDateForAPI(flightParams.date);

    let returnDateForRedux: Date | null = null;
    let returnDateForAPI: string | undefined = undefined;

    if (flightParams.returnDate) {
      returnDateForRedux = formatDateForRedux(flightParams.returnDate);
      returnDateForAPI = formatDateForAPI(flightParams.returnDate);
    }

    // Update Redux store with the flight parameters from chatbot
    dispatch(setFrom(flightParams.origin.toUpperCase()));
    dispatch(setTo(flightParams.destination.toUpperCase()));
    dispatch(setDepartureDate(departureDateForRedux));

    if (returnDateForRedux) {
      dispatch(setReturnDate(returnDateForRedux));
    }

    dispatch(setAdults(flightParams.adults || 1));
    dispatch(setChildren(flightParams.children || 0));
    dispatch(setInfants(flightParams.infants || 0));
    dispatch(setCurrentStep('outbound'));

    // Store flight params in localStorage for the results page to use
    const searchParams: any = {
      origin: flightParams.origin.toUpperCase(),
      destination: flightParams.destination.toUpperCase(),
      departureDate: departureDateForAPI, // Use formatted date for API
      adults: flightParams.adults || 1,
      children: flightParams.children || 0,
      infants: flightParams.infants || 0
    };

    if (returnDateForAPI && returnDateForAPI.trim() !== '') {
      searchParams.returnDate = returnDateForAPI;
    }

    localStorage.setItem('chatbotFlightSearch', JSON.stringify(searchParams));

    // Force clear any existing flights in Redux store
    dispatch(setOnwardFlights([]));
    dispatch(setReturnFlights([]));

    console.log('Navigating to results with params:', searchParams);

    setChatOpen(false);

    // Navigate to results page
    navigate("/results");
  };

  const handleBookFlight = (flight: TBOFlight, flightParams: FlightParams) => {
    if (!flightParams.origin || !flightParams.destination || !flightParams.date) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "⚠️ Incomplete flight details. Please provide origin, destination, and date.",
        },
      ]);
      return;
    }

    const passengers = (flightParams.adults || 0) + (flightParams.children || 0);

    dispatch(setCurrentStep('summary'));

    // Transform TBO flight data to match expected booking structure
    const transformedFlight = {
      trips: [{
        legs: flight.flightLegs,
        totalFlightDuration: flight.flightLegs[0]?.duration || '0h 0m',
        stops: flight.flightLegs.length - 1,
        from: flight.flightLegs[0]?.departureAirport || '',
        to: flight.flightLegs[flight.flightLegs.length - 1]?.arrivalAirport || ''
      }],
      totalPrice: flight.publishedFare,
      currencyCode: flight.currency,
      seatsAvailable: flight.flightLegs[0]?.seatsAvailable || 0,
      totalTravelers: flightParams.adults + (flightParams.children || 0) + (flightParams.infants || 0),
      adults: flightParams.adults,
      children: flightParams.children,
      infants: flightParams.infants,
      outbound: flight,
      return: null
    };

    dispatch(setSelectedOutboundFlight(flight));
    // Set both flights for booking
    dispatch(setSelectedFlight(transformedFlight));
    navigate("/booking");

    // navigate("/passenger-details", {
    //   state: {
    //     flight: flight,
    //     passengers,
    //     flightParams: flightParams
    //   },
    // });
  };

  const handleBookActivity = (bookingLink: string) => {
    window.open(bookingLink, '_blank');
  };

  return (
    <div>
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          aria-label="Open chat"
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: theme.palette.primary.main,
            border: "2px solid rgba(255, 255, 255, 0.25)",
            boxShadow: "0 4px 12px rgba(239, 119, 34, 0.3)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "8px",
            zIndex: 1000,
            overflow: "hidden",
            transition: "all 0.3s ease-in-out",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.06)";
            e.currentTarget.style.boxShadow = "0 6px 18px rgba(239, 119, 34, 0.4)";
            e.currentTarget.style.background = theme.palette.primary.dark;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(239, 119, 34, 0.3)";
            e.currentTarget.style.background = theme.palette.primary.main;
          }}
        >
          <Lottie
            animationData={robotAnimation}
            loop={true}
            autoplay={true}
            style={{ width: "100%", height: "100%", pointerEvents: "none" }}
          />
        </button>
      )}

      {chatOpen && (
        <Paper
          elevation={0}
          sx={{
            position: "fixed",
            bottom: 20,
            right: 10,
            width: { xs: "100vw", sm: "min(90vw, 400px)" },
            height: "80vh",
            bgcolor: "white",
            display: "flex",
            flexDirection: "column",
            zIndex: 2000,
            boxShadow: "none",
            // borderLeft: { xs: "none", sm: "1px solid" },
            // borderColor: { xs: "transparent", sm: "grey.300" },
          }}
        >
          <Box
            sx={{
              background: theme.palette.primary.main,
              color: "white",
              padding: { xs: 1.25, sm: 1.5 },
              fontWeight: 600,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid",
              borderColor: "grey.300",
            }}
          >
            <Typography variant="h6" sx={{ fontSize: { xs: "1rem", sm: "1.125rem" }, fontWeight: 600 }}>
              SkyHub Assistant
            </Typography>
            <IconButton
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
              sx={{
                color: "white",
                padding: { xs: 0.5, sm: 1 },
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box
            sx={{
              flex: 1,
              padding: { xs: 1, sm: 1.5 },
              overflowY: "auto",
              bgcolor: "white",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Box
              sx={{ display: 'flex', justifyContent: "flex-start", }}
            >
              <Button
                onClick={() => handleSend("show me activities near me")}
                variant="contained"
                size="small"
                sx={{
                  alignSelf: "flex-start",
                  borderColor: "grey.300",
                  backgroundColor: "primary.dark",
                  mr: 2,
                  color: "text.primary",
                  "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: "primary.light",
                    color: "white",
                  },
                }}
              >
                Activities near me
              </Button>

              <Button
                onClick={() => navigate("/check-booking")}
                variant="contained"
                size="small"
                sx={{
                  alignSelf: "flex-start",
                  borderColor: "grey.300",
                  backgroundColor: "primary.dark",
                  color: "text.primary",
                  mr: 2,
                  "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: "primary.light",
                    color: "white",
                  },
                }}
              >
                My Bookings
              </Button>
            </Box>

            {messages.map((msg, idx) => (
              <Stack
                key={idx}
                direction="row"
                justifyContent={msg.role === "assistant" ? "flex-start" : "flex-end"}
                sx={{ width: "100%" }}
              >
                {msg.flights && msg.flightParams ? (
                  <FlightCardsContainerChatBot
                    flights={msg.flights}
                    flightParams={msg.flightParams}
                    onBookFlight={handleBookFlight}
                    onSeeMore={handleSeeMore}
                  />
                ) : msg.activities && msg.activityParams ? (
                  <Box sx={{ width: "100%" }}>
                    <Typography variant="body1" sx={{ mb: 1 }} dangerouslySetInnerHTML={{ __html: parseBoldText(msg.text) }} />
                    {msg.activities.length > 0 ? (
                      <>
                        {msg.activities.map((activity, actIdx) => (
                          <ActivityCardChatBot
                            key={actIdx}
                            activity={activity}
                            index={actIdx}
                            onBookActivity={handleBookActivity}
                          />
                        ))}
                        <ActivityMap activities={msg.activities} userLocation={msg.activityParams.coords} />
                      </>
                    ) : (
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          border: "1px solid",
                          borderColor: "grey.300",
                          bgcolor: "white",
                          textAlign: "center",
                        }}
                      >
                        <Typography variant="body1">No activities found. Try a different location.</Typography>
                      </Paper>
                    )}
                  </Box>
                ) : (
                  <Paper
                    elevation={0}
                    sx={{
                      bgcolor: msg.role === "assistant" ? "grey.100" : "primary.main",
                      color: msg.role === "assistant" ? "text.primary" : "white",
                      padding: { xs: 1, sm: 1.25 },
                      borderRadius: 2,
                      maxWidth: { xs: "85%", sm: "70%" },
                      border: "1px solid",
                      borderColor: msg.role === "assistant" ? "grey.300" : "primary.main",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: { xs: "0.875rem", sm: "0.9rem" },
                        lineHeight: 1.5,
                      }}
                      dangerouslySetInnerHTML={{ __html: parseBoldText(msg.text) }}
                    />
                  </Paper>
                )}
              </Stack>
            ))}

            {loading && (
              <Stack direction="row" justifyContent="flex-start">
                <Paper
                  elevation={0}
                  sx={{
                    bgcolor: "grey.100",
                    padding: { xs: 1, sm: 1.25 },
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "grey.300",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <CircularProgress size={16} sx={{ color: "primary.main" }} />
                  <Typography variant="body2" sx={{ fontStyle: "italic", color: "text.secondary" }}>
                    Typing...
                  </Typography>
                </Paper>
              </Stack>
            )}

            <div ref={messagesEndRef} />
          </Box>

          <Box
            sx={{
              display: "flex",
              borderTop: "1px solid",
              borderColor: "grey.300",
              padding: { xs: 1, sm: 1.25 },
              bgcolor: "white",
              gap: 1,
            }}
          >
            <TextField
              fullWidth
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
              disabled={loading}
              variant="outlined"
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "white",
                  "& fieldset": {
                    borderColor: "grey.300",
                  },
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
            />
            <IconButton
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              aria-label="Send message"
              sx={{
                bgcolor: "primary.main",
                color: "white",
                "&:hover": {
                  bgcolor: "primary.dark",
                },
                "&:disabled": {
                  bgcolor: "grey.300",
                  color: "grey.500",
                },
                minWidth: { xs: "40px", sm: "48px" },
                width: { xs: "40px", sm: "48px" },
                height: { xs: "40px", sm: "48px" },
              }}
            >
              <SendIcon fontSize="small" />
            </IconButton>
          </Box>
        </Paper>
      )}
    </div>
  );
};

export default ChatBot;