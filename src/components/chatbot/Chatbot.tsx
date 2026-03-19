import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Fade,
  IconButton,
  Paper,
  TextField,
  Tooltip,
  Typography,
  Zoom,
} from "@mui/material";
import {
  ChatRounded as ChatIcon,
  CheckCircleRounded,
  CloseRounded as CloseIcon,
  FlightTakeoffRounded,
  HotelRounded,
  LocalActivityRounded,
  RestartAltRounded as ResetIcon,
  SendRounded as SendIcon,
  TravelExploreRounded,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { setSelectedFlight } from "../../redux/slices/bookingSlice";
import { setPackageData } from "../../redux/slices/packageSlice";
import type {
  Activity,
  ChatMessage,
  ChatResponse,
  Flight,
  Hotel as HotelType,
  TurnMeta,
  ToolResult,
  TravelPackage,
} from "../../types/chatbotTypes";
import ActivityCardChatBot from "./ActivityCardChatBot";
import FlightCardsContainerChatBot from "./FlightCardsContainerChatBot";
import HotelCardChatBot from "./HotelCardChatBot";
import PackageSummaryCard from "./PackageSummaryCard";
import { config } from "../../config/api/api.config";

const CHATBOT_API_URL = config.chatbot_url || "http://localhost:8000";
const CHAT_SESSION_KEY = "skyhub_chatbot_session_id";

const createMessageId = (): string =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `msg-${Math.random().toString(36).slice(2, 12)}`;

const modeLabelByUiMode: Record<string, string> = {
  "travel-discovery": "Flight Discovery",
  "hotel-selection": "Hotel Selection",
  "activity-planning": "Activities Planning",
  "package-finalization": "Package Finalization",
  "concierge-chat": "Concierge Chat",
};

const escapeHtml = (raw: string): string =>
  raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const parseBoldText = (text: unknown): string => {
  if (typeof text !== "string") return String(text ?? "");
  const safe = escapeHtml(text);
  return safe
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br/>");
};

const getOrCreateSessionId = (): string => {
  try {
    const existing = localStorage.getItem(CHAT_SESSION_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `session-${Math.random().toString(36).slice(2, 12)}`;
    localStorage.setItem(CHAT_SESSION_KEY, generated);
    return generated;
  } catch {
    return `session-${Math.random().toString(36).slice(2, 12)}`;
  }
};

const buildPackageSummaryMessage = (travelPackage: TravelPackage): string => {
  const flight = travelPackage.selected_flight;
  const hotel = travelPackage.selected_hotel;
  const activities = travelPackage.selected_activities;

  const route = flight?.trips?.[0]
    ? `${flight.trips[0].from} -> ${flight.trips[0].to}`
    : "Not selected";
  const carrier =
    flight?.trips?.[0]?.legs?.[0]?.carrierName ||
    flight?.trips?.[0]?.legs?.[0]?.operatingCarrierCode ||
    "";
  const activityCount = activities.length;

  return [
    "Your package is ready.",
    `Flight: ${route}${carrier ? ` (${carrier})` : ""}`,
    `Hotel: ${hotel?.hotel?.name || "Not selected"}`,
    `Activities: ${activityCount > 0 ? `${activityCount} selected` : "None selected"}`,
    "Opening booking checkout now.",
  ].join("\n");
};

const bubbleStyle = {
  assistant: {
    color: "#122b44",
    background: "linear-gradient(145deg, rgba(255,255,255,0.96), rgba(250,253,255,0.96))",
    border: "1px solid rgba(180, 206, 230, 0.64)",
    boxShadow: "0 6px 14px rgba(20, 52, 85, 0.08)",
    borderRadius: "16px 16px 16px 5px",
  },
  user: {
    color: "#fff",
    background: "linear-gradient(135deg, #f07a24 0%, #de5f0a 100%)",
    border: "1px solid rgba(255,255,255,0.34)",
    boxShadow: "0 8px 18px rgba(187, 79, 8, 0.28)",
    borderRadius: "16px 16px 5px 16px",
  },
};

const cardRailSx = {
  "& .swiper": {
    paddingBottom: "30px",
    paddingRight: "4px",
  },
  "& .swiper-slide": {
    height: "auto",
  },
  "& .swiper-button-prev, & .swiper-button-next": {
    width: 24,
    height: 24,
    borderRadius: "50%",
    border: "1px solid rgba(15, 94, 151, 0.28)",
    backgroundColor: "rgba(255, 255, 255, 0.94)",
    boxShadow: "0 4px 10px rgba(13, 41, 68, 0.14)",
    color: "#0f6eae",
    top: "42%",
  },
  "& .swiper-button-prev:after, & .swiper-button-next:after": {
    fontSize: "11px",
    fontWeight: 900,
  },
  "& .swiper-button-disabled": {
    opacity: 0.35,
  },
  "& .swiper-pagination-bullet": {
    backgroundColor: "rgba(12, 88, 143, 0.28)",
    opacity: 1,
  },
  "& .swiper-pagination-bullet-active": {
    backgroundColor: "#0f6eae",
  },
};

interface StepIndicatorProps {
  travelPackage: TravelPackage;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ travelPackage }) => {
  const steps = [
    { label: "Flight", icon: <FlightTakeoffRounded sx={{ fontSize: 15 }} />, done: !!travelPackage.selected_flight },
    { label: "Hotel", icon: <HotelRounded sx={{ fontSize: 15 }} />, done: !!travelPackage.selected_hotel },
    {
      label: "Activities",
      icon: <LocalActivityRounded sx={{ fontSize: 15 }} />,
      done: travelPackage.selected_activities.length > 0,
    },
  ];

  return (
    <Box sx={{ display: "flex", gap: 0.8, flexWrap: "wrap" }}>
      {steps.map((step) => (
        <Chip
          key={step.label}
          size="small"
          label={step.label}
          icon={
            step.done ? (
              <CheckCircleRounded sx={{ fontSize: 14, color: "#0b7f4f !important" }} />
            ) : (
              step.icon
            )
          }
          sx={{
            fontSize: "0.69rem",
            height: 24,
            fontWeight: 700,
            backgroundColor: step.done ? "rgba(13,127,80,0.14)" : "rgba(255,255,255,0.14)",
            color: step.done ? "#e8fff2" : "rgba(246,250,255,0.9)",
            border: "1px solid rgba(255,255,255,0.22)",
          }}
        />
      ))}
    </Box>
  );
};

const ChatBot: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { language, currency } = useAppSelector((state) => state.preferences);

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: createMessageId(),
      role: "assistant",
      content:
        "Welcome aboard. I am your **SkyHub Travel Assistant**.\nTell me your origin, destination, and travel dates to start building your trip.",
      turn_meta: {
        phase: "Flight",
        ui_mode: "travel-discovery",
      },
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [travelPackage, setTravelPackage] = useState<TravelPackage>({
    selected_flight: null,
    selected_hotel: null,
    selected_activities: [],
    params: {
      flights: null,
      hotels: null
    }
  });
  const [packageFinalized, setPackageFinalized] = useState(false);

  const messagesRef = useRef(messages);
  const travelPackageRef = useRef(travelPackage);
  const sessionIdRef = useRef(getOrCreateSessionId());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const initSession = async () => {
    try {
      const res = await fetch(`${CHATBOT_API_URL}/session/preferences`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, currency }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data: ChatResponse = await res.json();

      // Persist the session ID returned by the server
      if (data.session_id) {
        sessionIdRef.current = data.session_id;
        localStorage.setItem(CHAT_SESSION_KEY, data.session_id);
      }

    } catch (err) {
      console.error("Failed to initialise chatbot session:", err);
    }
  };

  useEffect(() => {
    messagesRef.current = messages;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  useEffect(() => {
    travelPackageRef.current = travelPackage;
  }, [travelPackage]);

  useEffect(() => {
    if (!chatOpen) return;
    const id = setTimeout(() => inputRef.current?.focus(), 130);
    return () => clearTimeout(id);
  }, [chatOpen]);

  useEffect(
    () => () => {
      if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
    },
    []
  );

  // ── Initialise session with user preferences on first mount ──────────
  useEffect(() => {

    if (chatOpen && messages.length === 1) {
      initSession();
    }
    // Run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const starterPrompts = useMemo(
    () => [
      "Round trip from New York to Paris in May for 2 adults",
      "One-way from Delhi to Singapore next Friday",
      "Find flights to Dubai under 45000 INR",
    ],
    []
  );

  const latestTurnMeta = useMemo<TurnMeta | undefined>(() => {
    for (let index = messages.length - 1; index >= 0; index -= 1) {
      const candidate = messages[index];
      if (candidate.role === "assistant" && candidate.turn_meta) return candidate.turn_meta;
    }
    return undefined;
  }, [messages]);

  const contextualPrompts = useMemo(
    () => (latestTurnMeta?.suggested_prompts || []).filter(Boolean).slice(0, 4),
    [latestTurnMeta]
  );

  const extractFlights = (toolResults?: ToolResult[]): Flight[] =>
    toolResults?.find((tr) => tr.tool_name === "search_flights")?.data?.flights || [];

  const extractHotels = (toolResults?: ToolResult[]): HotelType[] =>
    toolResults?.find((tr) => tr.tool_name === "search_hotels")?.data?.hotels || [];

  const extractActivities = (toolResults?: ToolResult[]): Activity[] =>
    toolResults?.find((tr) => tr.tool_name === "search_activities")?.data?.activities || [];

  const sendToAgent = async (userText: string, nextPackage?: TravelPackage) => {
    const trimmed = userText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = { id: createMessageId(), role: "user", content: trimmed };
    const updatedMessages = [...messagesRef.current, userMsg];
    const pendingAssistantId = createMessageId();
    setMessages([
      ...updatedMessages,
      {
        id: pendingAssistantId,
        role: "assistant",
        content: "Let me map the best options for this request.",
        pending: true,
      },
    ]);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = updatedMessages.slice(-20).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch(`${CHATBOT_API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiMessages,
          travel_package: nextPackage ?? travelPackageRef.current,
          session_id: sessionIdRef.current,
        }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data: ChatResponse = await res.json();
      console.log("Received from chatbot API:", data);

      const incomingPackage = data.travel_package;
      const mergedPackage = incomingPackage
        ? {
          ...travelPackageRef.current,
          selected_flight: incomingPackage.selected_flight ?? travelPackageRef.current.selected_flight,
          selected_hotel: incomingPackage.selected_hotel ?? travelPackageRef.current.selected_hotel,
          selected_activities:
            incomingPackage.selected_activities ?? travelPackageRef.current.selected_activities,
          params: {
            flights: incomingPackage.params?.flights ?? travelPackageRef.current.params.flights,
            hotels: incomingPackage.params?.hotels ?? travelPackageRef.current.params.hotels,
          },
        }
        : travelPackageRef.current;

      const isSummaryResponse =
        data.turn_meta?.phase === "Summary" || data.turn_meta?.ui_mode === "package-finalization";

      const hasCompletePackage =
        Boolean(incomingPackage?.selected_flight) && Boolean(incomingPackage?.selected_hotel);

      if (isSummaryResponse && hasCompletePackage) {
        dispatch(setPackageData(mergedPackage));
      }

      setTravelPackage(mergedPackage);
      setMessages((prev) => {
        const hasPendingMessage = prev.some((m) => m.id === pendingAssistantId);
        const hydratedAssistant: ChatMessage = {
          id: pendingAssistantId,
          role: "assistant",
          content: data.message,
          tool_results: data.tool_results,
          turn_meta: data.turn_meta,
        };

        if (!hasPendingMessage) {
          return [...prev, hydratedAssistant];
        }

        return prev.map((m) => (m.id === pendingAssistantId ? hydratedAssistant : m));
      });
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => {
        const hasPendingMessage = prev.some((m) => m.id === pendingAssistantId);
        const failureMessage: ChatMessage = {
          id: pendingAssistantId,
          role: "assistant",
          content:
            "I could not connect to the booking assistant service. Please verify the backend is running at " +
            CHATBOT_API_URL,
        };
        if (!hasPendingMessage) return [...prev, failureMessage];
        return prev.map((m) => (m.id === pendingAssistantId ? failureMessage : m));
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSend = () => {
    if (!input.trim() || loading) return;
    void sendToAgent(input);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
    void sendToAgent(prompt);
  };

  const handleSelectFlight = (flight: Flight) => {
    const nextPackage: TravelPackage = { ...travelPackageRef.current, selected_flight: flight };
    setTravelPackage(nextPackage);
    const route = `${flight.trips?.[0]?.from || ""} -> ${flight.trips?.[0]?.to || ""}`;
    void sendToAgent(`I selected this flight: ${route}. Please continue with hotel suggestions.`, nextPackage);
  };

  const handleSelectHotel = (hotel: HotelType) => {
    const nextPackage: TravelPackage = { ...travelPackageRef.current, selected_hotel: hotel };
    setTravelPackage(nextPackage);
    const name = hotel.hotel?.name || "selected hotel";
    void sendToAgent(`I selected this hotel: ${name}. Please continue with activities or a package summary.`, nextPackage);
  };

  const handleAddActivity = (activity: Activity) => {
    if (travelPackageRef.current.selected_activities.some((a) => a.id === activity.id)) return;
    const nextPackage: TravelPackage = {
      ...travelPackageRef.current,
      selected_activities: [...travelPackageRef.current.selected_activities, activity],
    };
    setTravelPackage(nextPackage);
    void sendToAgent(`Add this activity: ${activity.name}.`, nextPackage);
  };

  const handleRemoveActivity = (activityId: string) => {
    setTravelPackage((prev) => ({
      ...prev,
      selected_activities: prev.selected_activities.filter((a) => a.id !== activityId),
    }));
  };

  const hasFlight = !!travelPackage.selected_flight;
  const hasHotel = !!travelPackage.selected_hotel;
  const canProceedToBooking = hasFlight && hasHotel;
  const showStarterPrompts = !loading && !hasFlight && messages.length <= 2 && contextualPrompts.length === 0;

  const handleFinalizePackage = () => {
    if (packageFinalized) return;
    if (!canProceedToBooking) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Select a flight and a hotel first, then I can move you to booking.",
        },
      ]);
      return;
    }

    const packageToBook = travelPackageRef.current;
    setPackageFinalized(true);
    setMessages((prev) => [
      ...prev,
      {
        id: createMessageId(),
        role: "assistant",
        content: buildPackageSummaryMessage(packageToBook),
        turn_meta: {
          phase: "Summary",
          ui_mode: "package-finalization",
        },
      },
    ]);

    if (packageToBook.selected_flight) {
      dispatch(
        setSelectedFlight({
          ...packageToBook.selected_flight,
          totalTravelers:
            typeof packageToBook.selected_flight.totalTravelers === "number" &&
              packageToBook.selected_flight.totalTravelers > 0
              ? packageToBook.selected_flight.totalTravelers
              : 1,
        })
      );
    }

    dispatch(setPackageData(packageToBook));

    if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
    redirectTimeoutRef.current = setTimeout(
      () => {
        navigate("/unified-booking"),
          setChatOpen(false);
      },
      1200
    );
  };

  const handleReset = () => {
    setTravelPackage({
      selected_flight: null,
      selected_hotel: null,
      selected_activities: [],
      params: {
        flights: null,
        hotels: null
      }
    });
    setPackageFinalized(false);
    if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
    setMessages([
      {
        id: createMessageId(),
        role: "assistant",
        content: "Trip reset complete. Tell me your next destination and dates, and we will start fresh.",
        turn_meta: {
          phase: "Flight",
          ui_mode: "travel-discovery",
        },
      },
    ]);
  };

  return (
    <>
      {!chatOpen && (
        <Zoom in timeout={220}>
          <IconButton
            onClick={() => setChatOpen(true)}
            aria-label="Open travel assistant"
            sx={{
              position: "fixed",
              right: { xs: 16, sm: 22 },
              bottom: { xs: 20, sm: 24 },
              width: 66,
              height: 66,
              background:
                "radial-gradient(circle at 30% 20%, rgba(255,173,112,1) 0%, rgba(240,122,36,1) 48%, rgba(187,70,0,1) 100%)",
              color: "#fff",
              boxShadow: "0 14px 28px rgba(163, 70, 0, 0.4)",
              border: "1px solid rgba(255,255,255,0.55)",
              zIndex: 1400,
              "&:hover": { transform: "translateY(-2px) scale(1.02)" },
            }}
          >
            <ChatIcon sx={{ fontSize: 30 }} />
          </IconButton>
        </Zoom>
      )}

      {chatOpen && (
        <Fade in timeout={180}>
          <Box
            sx={{
              position: "fixed",
              inset: 0,
              zIndex: 1450,
              background: "rgba(10, 18, 30, 0.34)",
              backdropFilter: "blur(4px)",
            }}
            onClick={() => setChatOpen(false)}
          />
        </Fade>
      )}

      {chatOpen && (
        <Fade in timeout={220}>
          <Paper
            elevation={0}
            onClick={(e) => e.stopPropagation()}
            sx={{
              position: "fixed",
              zIndex: 1500,
              right: { xs: 0, sm: 18 },
              bottom: { xs: 0, sm: 18 },
              width: { xs: "100vw", sm: 460 },
              height: { xs: "100dvh", sm: "min(92vh, 860px)" },
              borderRadius: { xs: 0, sm: 5 },
              border: { xs: "none", sm: "1px solid rgba(255,255,255,0.55)" },
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 30px 60px rgba(4, 20, 39, 0.34)",
              background:
                "linear-gradient(165deg, rgba(238,244,252,1) 0%, rgba(244,248,255,1) 65%, rgba(255,252,249,1) 100%)",
              "&::before": {
                content: '""',
                position: "absolute",
                right: -120,
                top: -150,
                width: 360,
                height: 360,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(80,173,255,0.25) 0%, rgba(80,173,255,0) 72%)",
                pointerEvents: "none",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                left: -120,
                bottom: -160,
                width: 340,
                height: 340,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(244,132,52,0.2) 0%, rgba(244,132,52,0) 72%)",
                pointerEvents: "none",
              },
            }}
          >
            <Box
              sx={{
                position: "relative",
                px: 2.2,
                pt: 1.8,
                pb: 1.5,
                background:
                  "linear-gradient(155deg, rgba(9,29,52,1) 0%, rgba(14,51,88,1) 55%, rgba(12,82,130,1) 100%)",
                color: "#f4f8ff",
                borderBottom: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                  <Avatar
                    sx={{
                      width: 34,
                      height: 34,
                      background:
                        "linear-gradient(145deg, rgba(245,153,74,1) 0%, rgba(233,111,28,1) 100%)",
                      color: "#fff",
                    }}
                  >
                    <TravelExploreRounded fontSize="small" />
                  </Avatar>
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 800, letterSpacing: "0.01em", lineHeight: 1.1 }}
                    >
                      SkyHub Concierge
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ opacity: 0.82, fontWeight: 500, letterSpacing: "0.01em" }}
                    >
                      Plan, compare, and book in one flow
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Button onClick={() => console.log(travelPackageRef.current)}>data</Button>
                  <Tooltip title="Start a new trip">
                    <span>
                      <IconButton
                        size="small"
                        onClick={handleReset}
                        sx={{ color: "rgba(238, 247, 255, 0.92)", mr: 0.4 }}
                      >
                        <ResetIcon fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>
                  <Tooltip title="Close assistant">
                    <IconButton
                      size="small"
                      onClick={() => setChatOpen(false)}
                      sx={{ color: "rgba(238, 247, 255, 0.95)" }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>
              <StepIndicator travelPackage={travelPackage} />
              {latestTurnMeta?.ui_mode && (
                <Box sx={{ mt: 1.1, display: "flex", gap: 0.7, flexWrap: "wrap" }}>
                  <Chip
                    size="small"
                    label={modeLabelByUiMode[latestTurnMeta.ui_mode] || "Adaptive Mode"}
                    sx={{
                      height: 22,
                      fontSize: "0.66rem",
                      fontWeight: 800,
                      color: "#ddf3ff",
                      border: "1px solid rgba(154, 219, 255, 0.4)",
                      backgroundColor: "rgba(21, 112, 177, 0.3)",
                    }}
                  />
                  {typeof latestTurnMeta.progress?.activities_count === "number" && (
                    <Chip
                      size="small"
                      label={`Activities picked: ${latestTurnMeta.progress.activities_count}`}
                      sx={{
                        height: 22,
                        fontSize: "0.66rem",
                        fontWeight: 700,
                        color: "rgba(234, 247, 255, 0.95)",
                        border: "1px solid rgba(255,255,255,0.24)",
                        backgroundColor: "rgba(255,255,255,0.08)",
                      }}
                    />
                  )}
                </Box>
              )}
            </Box>

            <Box
              sx={{
                position: "relative",
                flex: 1,
                overflowY: "auto",
                px: { xs: 1.25, sm: 1.5 },
                pt: 1.4,
                pb: 1.6,
                display: "flex",
                flexDirection: "column",
                gap: 1.1,
                "&::-webkit-scrollbar": { width: 7 },
                "&::-webkit-scrollbar-thumb": {
                  background: "linear-gradient(180deg, rgba(12,96,164,0.52), rgba(240,122,36,0.52))",
                  borderRadius: 8,
                },
              }}
            >
              {messages.map((msg, idx) => {
                const flights = extractFlights(msg.tool_results);
                const hotels = extractHotels(msg.tool_results);
                const activities = extractActivities(msg.tool_results);

                return (
                  <Box
                    key={msg.id || `${msg.role}-${idx}`}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: msg.role === "assistant" ? "flex-start" : "flex-end",
                      gap: 0.8,
                    }}
                  >
                    <Box
                      sx={{
                        maxWidth: msg.tool_results?.length ? "100%" : "86%",
                        px: 1.6,
                        py: 1.15,
                        borderRadius:
                          msg.role === "assistant"
                            ? bubbleStyle.assistant.borderRadius
                            : bubbleStyle.user.borderRadius,
                        color: msg.role === "assistant" ? bubbleStyle.assistant.color : bubbleStyle.user.color,
                        background:
                          msg.role === "assistant"
                            ? bubbleStyle.assistant.background
                            : bubbleStyle.user.background,
                        border: msg.role === "assistant" ? bubbleStyle.assistant.border : bubbleStyle.user.border,
                        boxShadow:
                          msg.role === "assistant"
                            ? bubbleStyle.assistant.boxShadow
                            : bubbleStyle.user.boxShadow,
                        fontSize: "0.89rem",
                        lineHeight: 1.52,
                        opacity: msg.pending ? 0.82 : 1,
                        animation: msg.pending ? "skyhubPulse 1.2s ease-in-out infinite" : "none",
                        "@keyframes skyhubPulse": {
                          "0%, 100%": { transform: "scale(1)" },
                          "50%": { transform: "scale(1.01)" },
                        },
                      }}
                      dangerouslySetInnerHTML={{ __html: parseBoldText(msg.content) }}
                    />

                    {flights.length > 0 && (
                      <Box sx={{ width: "100%" }}>
                        <FlightCardsContainerChatBot
                          flights={flights}
                          onSelectFlight={handleSelectFlight}
                        />
                      </Box>
                    )}

                    {hotels.length > 0 && (
                      <Box sx={{ width: "100%" }}>
                        <Typography
                          variant="body2"
                          sx={{
                            mb: 0.8,
                            px: 0.2,
                            fontWeight: 800,
                            color: "#153051",
                            letterSpacing: "0.01em",
                          }}
                        >
                          Hotel options ({hotels.length})
                        </Typography>
                        <Box sx={cardRailSx}>
                          <Swiper
                            modules={[Navigation, Pagination]}
                            navigation={hotels.length > 1}
                            pagination={{ clickable: true, dynamicBullets: true }}
                            spaceBetween={12}
                            slidesPerView={1.04}
                            breakpoints={{
                              420: { slidesPerView: 1.1 },
                              620: { slidesPerView: 1.24 },
                              900: { slidesPerView: 1.48 },
                            }}
                          >
                            {hotels.map((hotel, i) => (
                              <SwiperSlide key={`${hotel.hotel?.hotelId || "hotel"}-${i}`}>
                                <HotelCardChatBot
                                  hotel={hotel}
                                  index={i}
                                  onSelectHotel={handleSelectHotel}
                                />
                              </SwiperSlide>
                            ))}
                          </Swiper>
                        </Box>
                      </Box>
                    )}

                    {activities.length > 0 && (
                      <Box sx={{ width: "100%" }}>
                        <Paper
                          sx={{
                            p: 1.4,
                            mb: 1,
                            borderRadius: 3,
                            border: "1px dashed rgba(233,111,28,0.55)",
                            background: "linear-gradient(155deg, #fff6ef 0%, #fff9f3 100%)",
                          }}
                        >
                          <Typography
                            variant="caption"
                            sx={{ display: "block", fontWeight: 800, color: "#8d430a", mb: 0.5 }}
                          >
                            Activity short-list
                          </Typography>

                          {travelPackage.selected_activities.length > 0 ? (
                            <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
                              {travelPackage.selected_activities.map((activity) => (
                                <Chip
                                  key={activity.id}
                                  size="small"
                                  label={activity.name}
                                  onDelete={() => handleRemoveActivity(activity.id)}
                                  sx={{
                                    fontWeight: 600,
                                    backgroundColor: "rgba(243, 126, 43, 0.14)",
                                    border: "1px solid rgba(229, 98, 0, 0.32)",
                                  }}
                                />
                              ))}
                            </Box>
                          ) : (
                            <Typography variant="caption" sx={{ color: "#76553b" }}>
                              Activities are optional. Add any that match your itinerary.
                            </Typography>
                          )}

                          <Box
                            sx={{
                              mt: 1,
                              display: "flex",
                              alignItems: "center",
                              gap: 0.8,
                            }}
                          >
                            <Typography variant="caption" sx={{ color: "#6e4a2d" }}>
                              {canProceedToBooking
                                ? "Core package is ready. Continue from the package snapshot below."
                                : "Select a flight and hotel to proceed to booking."}
                            </Typography>
                          </Box>
                        </Paper>

                        <Typography
                          variant="body2"
                          sx={{
                            mb: 0.8,
                            px: 0.2,
                            fontWeight: 800,
                            color: "#153051",
                            letterSpacing: "0.01em",
                          }}
                        >
                          Activity options ({activities.length})
                        </Typography>
                        <Box sx={cardRailSx}>
                          <Swiper
                            modules={[Navigation, Pagination]}
                            navigation={activities.length > 1}
                            pagination={{ clickable: true, dynamicBullets: true }}
                            spaceBetween={12}
                            slidesPerView={1.04}
                            breakpoints={{
                              420: { slidesPerView: 1.1 },
                              620: { slidesPerView: 1.24 },
                              900: { slidesPerView: 1.48 },
                            }}
                          >
                            {activities.map((activity, i) => (
                              <SwiperSlide key={`${activity.id}-${i}`}>
                                <ActivityCardChatBot
                                  activity={activity}
                                  index={i}
                                  onAddActivity={handleAddActivity}
                                  isSelected={travelPackage.selected_activities.some((a) => a.id === activity.id)}
                                />
                              </SwiperSlide>
                            ))}
                          </Swiper>
                        </Box>
                      </Box>
                    )}
                  </Box>
                );
              })}

              {contextualPrompts.length > 0 && !loading && (
                <Paper
                  sx={{
                    p: 1.2,
                    borderRadius: 3,
                    border: "1px solid rgba(3, 129, 108, 0.26)",
                    background: "linear-gradient(145deg, #f0fffa 0%, #f6fffd 100%)",
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 800, color: "#0c6654", mb: 0.8, display: "block" }}
                  >
                    Suggested next actions
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.7 }}>
                    {contextualPrompts.map((prompt) => (
                      <Chip
                        key={prompt}
                        label={prompt}
                        onClick={() => handleQuickPrompt(prompt)}
                        clickable
                        sx={{
                          borderRadius: "999px",
                          fontSize: "0.74rem",
                          backgroundColor: "rgba(4, 138, 116, 0.1)",
                          color: "#135a4d",
                          border: "1px solid rgba(12, 114, 98, 0.25)",
                        }}
                      />
                    ))}
                  </Box>
                </Paper>
              )}

              {showStarterPrompts && (
                <Paper
                  sx={{
                    p: 1.2,
                    borderRadius: 3,
                    border: "1px solid rgba(26, 93, 150, 0.22)",
                    background: "linear-gradient(145deg, #f4f9ff 0%, #f8fcff 100%)",
                  }}
                >
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "#204567", mb: 0.8, display: "block" }}>
                    Fast-start prompts
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.7 }}>
                    {starterPrompts.map((prompt) => (
                      <Chip
                        key={prompt}
                        label={prompt}
                        onClick={() => handleQuickPrompt(prompt)}
                        clickable
                        sx={{
                          borderRadius: "999px",
                          fontSize: "0.75rem",
                          backgroundColor: "rgba(10, 103, 175, 0.1)",
                          color: "#184162",
                          border: "1px solid rgba(15, 99, 164, 0.26)",
                        }}
                      />
                    ))}
                  </Box>
                </Paper>
              )}

              {loading && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, py: 0.4, px: 0.3 }}>
                  <CircularProgress size={16} sx={{ color: "#0f7bcb" }} />
                  <Typography variant="caption" sx={{ color: "#4f6782", fontStyle: "italic" }}>
                    Concierge is preparing your next best move
                  </Typography>
                  <Box sx={{ display: "inline-flex", gap: 0.35, ml: 0.5 }}>
                    {[0, 1, 2].map((dot) => (
                      <Box
                        key={dot}
                        sx={{
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          backgroundColor: "#0f7bcb",
                          animation: "skyhubDotPulse 0.9s ease-in-out infinite",
                          animationDelay: `${dot * 0.15}s`,
                          "@keyframes skyhubDotPulse": {
                            "0%, 100%": { opacity: 0.28 },
                            "50%": { opacity: 1 },
                          },
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              {canProceedToBooking && (
                <Box sx={{ width: "100%", pt: 0.2 }}>
                  <PackageSummaryCard
                    travelPackage={travelPackage}
                    onContinueToBooking={handleFinalizePackage}
                    canContinueToBooking={canProceedToBooking}
                    isRedirecting={packageFinalized}
                  />
                </Box>
              )}

              <div ref={messagesEndRef} />
            </Box>

            <Box
              sx={{
                display: "flex",
                gap: 1,
                alignItems: "flex-end",
                px: 1.6,
                py: { xs: 1.2, sm: 1.3 },
                borderTop: "1px solid rgba(175, 196, 220, 0.54)",
                background: "linear-gradient(180deg, #ffffff 0%, #f9fcff 100%)",
                pb: "calc(10px + env(safe-area-inset-bottom))",
              }}
            >
              <TextField
                fullWidth
                multiline
                maxRows={3}
                inputRef={inputRef}
                placeholder="Describe your travel plan"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                disabled={loading}
                sx={{
                  "& .MuiInputBase-root": {
                    borderRadius: 3,
                    px: 0.8,
                    py: 0.35,
                    background: "#f5f9ff",
                    border: "1px solid rgba(20, 104, 172, 0.24)",
                    fontSize: "0.92rem",
                  },
                }}
              />
              <IconButton
                onClick={handleSend}
                disabled={loading || !input.trim()}
                aria-label="Send message"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2.8,
                  color: "#fff",
                  background:
                    loading || !input.trim()
                      ? "linear-gradient(135deg, #c7d3df, #b7c4d1)"
                      : "linear-gradient(135deg, rgba(242,127,45,1) 0%, rgba(224,94,12,1) 100%)",
                }}
              >
                <SendIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>
          </Paper>
        </Fade>
      )}
    </>
  );
};

export default ChatBot;
