import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
  Fade,
} from "@mui/material";
import {
  AccessTime as AccessTimeIcon,
  CalendarToday as CalendarTodayIcon,
  CheckCircle as CheckCircleIcon,
  ContentCopy as ContentCopyIcon,
  Download as DownloadIcon,
  Email as EmailIcon,
  FlightLand as FlightLandIcon,
  FlightTakeoff as FlightTakeoffIcon,
  LocalAirport as LocalAirportIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  Print as PrintIcon,
  VerifiedUser as VerifiedUserIcon,
} from "@mui/icons-material";
import { keyframes } from "@emotion/react";
import { useNavigate } from "react-router-dom";
import { formatDate, formatDateWithWeekday, formatTime12 } from "../../utils/dateFormatter";

type BookingFlightLeg = {
  carrierCode?: string;
  carrierName?: string;
  flightNumber?: string;
  aircraftCode?: string;
  cabinClass?: string;
  duration?: number | string;
  departureDateTime?: string;
  departureAirport?: string;
  departureCityName?: string;
  departureTerminal?: string;
  arrivalDateTime?: string;
  arrivalAirport?: string;
  arrivalCityName?: string;
  arrivalTerminal?: string;
};

type BookingTraveler = {
  travelerId?: string;
  title?: string;
  firstName?: string;
  lastName?: string;
  lead?: boolean;
  gender?: string;
  travelerType?: string;
  dateOfBirth?: string;
  email?: string;
  phone?: string;
  documentDetails?: {
    documentType?: string;
    number?: string;
  };
  additionalInfo?: {
    baggage?: string;
    cabinBaggage?: string;
  };
  ticket?: {
    ticketNumber?: string;
    issueDate?: string;
  };
};

type BookingTicketFare = {
  currency?: string;
  totalBaseFareAmount?: string | number;
  totalTaxAmount?: string | number;
  publishedFare?: string | number;
};

type BookingFlightDetails = {
  origin?: string;
  destination?: string;
  tripType?: string;
  domestic?: boolean;
  ticketStatus?: string;
  flightLegs?: BookingFlightLeg[];
  travelers?: BookingTraveler[];
  ticketFare?: BookingTicketFare;
};

export type BookingConfirmationTicket = {
  ticketBookingDetails?: {
    pnr?: string;
    bookingId?: string;
    flightDetails?: BookingFlightDetails;
  };
};

interface BookingConfirmationPageProps {
  bookingData: BookingConfirmationTicket | BookingConfirmationTicket[];
  onBack?: () => void;
  showActionBar?: boolean;
  variant?: "page" | "embedded";
  actionSlot?: ReactNode;
}

const surfacePulse = keyframes`
  0% { opacity: 0.08; transform: translateY(0); }
  100% { opacity: 0.2; transform: translateY(-6px); }
`;

const AnimatedSection = ({
  delay = 0,
  children,
  disableMotion,
}: {
  delay?: number;
  children: ReactNode;
  disableMotion: boolean;
}) => (
  <Fade
    in
    timeout={disableMotion ? 0 : 500}
    style={disableMotion ? undefined : { transitionDelay: `${delay}ms` }}
  >
    <Box>{children}</Box>
  </Fade>
);

const formatDuration = (minutes?: string | number) => {
  if (!minutes && minutes !== 0) return "—";
  const totalMinutes = typeof minutes === "string" ? parseInt(minutes, 10) : minutes;
  if (Number.isNaN(totalMinutes)) return "—";
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${hours}h ${mins}m`;
};

const BookingConfirmationPage = ({
  bookingData, 
  onBack,
  showActionBar = true,
  variant = "page",
  actionSlot,
}: BookingConfirmationPageProps) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const tickets = useMemo(() => {
    if (!bookingData) return [];
    return Array.isArray(bookingData) ? bookingData.filter(Boolean) : [bookingData];
  }, [bookingData]);

  if (!tickets.length) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          No booking data available.
        </Typography>
        <Button variant="outlined" color="secondary" onClick={onBack || (() => navigate("/"))} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Paper>
    );
  }

  const handleCopy = async (value?: string, field?: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field ?? null);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      console.error("Copy failed", error);
    }
  };

  const handlePrint = () => window.print();
  const handleDownload = () => console.log("Downloading ticket...");
  const handleGoHome = () => navigate("/");

  const wrapWithContainer = (content: ReactNode) =>
    variant === "page" ? (
      <Container maxWidth="lg">{content}</Container>
    ) : (
      <Box width="100%">{content}</Box>
    );

  const renderMetaGrid = (ticket: BookingConfirmationTicket, index: number) => {
    const details = ticket.ticketBookingDetails;
    const metrics = [
      {
        label: "PNR",
        value: details?.pnr,
        icon: <VerifiedUserIcon fontSize="small" />,
        field: `pnr-${index}`,
      },
      {
        label: "Booking ID",
        value: details?.bookingId,
        icon: <LocalAirportIcon fontSize="small" />,
        field: `booking-${index}`,
      },
      {
        label: "Status",
        value: details?.flightDetails?.ticketStatus || "Confirmed",
        icon: <CheckCircleIcon fontSize="small" />,
        disableCopy: true,
      },
    ];
  
    return (
          <Box
            sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        {metrics.map(({ label, value, icon, field, disableCopy }) => (
          <Paper
            key={`${label}-${index}`}
            variant="outlined"
                  sx={{
              p: 2,
              height: "100%",
                        borderRadius: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              {icon}
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {label}
                        </Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
              <Typography variant="subtitle1" fontWeight={700} sx={{ fontFamily: "monospace" }}>
                {value || "—"}
                        </Typography>
              {!disableCopy && value && (
                <Tooltip title={copiedField === field ? "Copied" : "Copy"}>
                        <IconButton
                          size="small"
                    onClick={() => handleCopy(value, field)}
                    sx={{ color: copiedField === field ? "success.main" : "text.secondary" }}
                  >
                    <ContentCopyIcon fontSize="inherit" />
                        </IconButton>
                </Tooltip>
              )}
            </Stack>
          </Paper>
        ))}
                  </Box>
    );
  };

  const renderFlightLeg = (leg: BookingFlightLeg, legIndex: number, legsCount: number) => (
                  <Card
      key={`${leg.carrierCode}-${leg.flightNumber}-${legIndex}`}
      variant="outlined"
                    sx={{
                      borderRadius: 2,
        mb: legIndex < legsCount - 1 ? 2 : 0,
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          mb={2}
        >
          <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                bgcolor: "secondary.light",
                color: "secondary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FlightTakeoffIcon fontSize="small" />
                          </Box>
                          <Box>
              <Typography variant="subtitle1" fontWeight={700}>
                              {leg.carrierCode} {leg.flightNumber}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                {leg.carrierName} • {leg.aircraftCode}
                            </Typography>
                          </Box>
          </Stack>
          {leg.cabinClass && (
                        <Chip
                          label={leg.cabinClass}
                          size="small"
              sx={{ bgcolor: "secondary.light", color: "secondary.main", fontWeight: 600 }}
            />
          )}
        </Stack>

                          <Box
                            sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          <Stack spacing={0.5}>
            <Stack direction="row" spacing={1} alignItems="center">
              <FlightTakeoffIcon fontSize="small" color="secondary" />
                              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                Departure
                              </Typography>
            </Stack>
            <Typography variant="h6">{leg.departureDateTime ? formatTime12(leg.departureDateTime) : "TBD"}</Typography>
            <Typography variant="body2" fontWeight={600}>
                              {leg.departureAirport}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {leg.departureCityName}
                            </Typography>
            {leg.departureTerminal && (
              <Typography variant="caption" color="text.secondary">
                              Terminal {leg.departureTerminal}
                            </Typography>
            )}
          </Stack>

          <Stack alignItems="center" justifyContent="center" spacing={1}>
                            <Box
                              sx={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                bgcolor: "grey.100",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AccessTimeIcon color="secondary" />
                            </Box>
                            <Typography variant="body2" fontWeight={600} color="text.secondary">
                              {formatDuration(leg.duration)}
                            </Typography>
          </Stack>

          <Stack spacing={0.5} alignItems={{ xs: "flex-start", md: "flex-end" }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <FlightLandIcon fontSize="small" color="secondary" />
                              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                Arrival
                              </Typography>
            </Stack>
            <Typography variant="h6">
              {leg.arrivalDateTime ? formatTime12(leg.arrivalDateTime) : "TBD"}
                            </Typography>
            <Typography variant="body2" fontWeight={600}>
                              {leg.arrivalAirport}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {leg.arrivalCityName}
                            </Typography>
            {leg.arrivalTerminal && (
              <Typography variant="caption" color="text.secondary">
                              Terminal {leg.arrivalTerminal}
                            </Typography>
            )}
          </Stack>
                      </Box>

        {leg.departureDateTime && (
          <Stack direction="row" spacing={1} alignItems="center" mt={3}>
            <CalendarTodayIcon sx={{ fontSize: 18 }} color="action" />
                        <Typography variant="body2" color="text.secondary" fontWeight={500}>
                          {formatDateWithWeekday(leg.departureDateTime)}
                        </Typography>
          </Stack>
        )}
                    </CardContent>
                  </Card>
  );

  const renderPassenger = (traveler: BookingTraveler, index: number) => (
            <Paper
      key={traveler.travelerId || index}
      variant="outlined"
      sx={{ borderRadius: 2, height: "100%" }}
                    >
                      <CardContent>
        <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
                          <Box
                            sx={{
                              width: 36,
                              height: 36,
              borderRadius: "50%",
              bgcolor: "secondary.light",
              color: "secondary.main",
                              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
                            }}
                          >
                            {index + 1}
                          </Box>
                          <Typography variant="subtitle1" fontWeight={700}>
                            {traveler.title} {traveler.firstName} {traveler.lastName}
                          </Typography>
                          {traveler.lead && (
            <Chip label="Primary" size="small" color="success" variant="outlined" sx={{ fontWeight: 600 }} />
          )}
        </Stack>

        <Stack spacing={1.75}>
                          <Box>
            <Typography variant="caption" color="text.secondary">
                              Gender • Type • Date of Birth
                            </Typography>
                            <Typography variant="body2" fontWeight={500}>
              {traveler.gender || "—"} • {traveler.travelerType || "—"} •{" "}
              {traveler.dateOfBirth ? formatDate(traveler.dateOfBirth) : "—"}
                            </Typography>
                          </Box>

          {traveler.documentDetails?.number && (
                            <Box
                              sx={{
                                p: 1.5,
                borderRadius: 1.5,
                bgcolor: "grey.50",
                border: "1px dashed",
                borderColor: "divider",
              }}
            >
              <Typography variant="caption" color="text.secondary">
                                {traveler.documentDetails.documentType}
                              </Typography>
              <Typography variant="body2" fontWeight={700} sx={{ fontFamily: "monospace" }}>
                                {traveler.documentDetails.number}
                              </Typography>
                            </Box>
                          )}

          {(traveler.additionalInfo?.baggage || traveler.additionalInfo?.cabinBaggage) && (
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {traveler.additionalInfo?.baggage && (
                <Chip label={`Checked: ${traveler.additionalInfo.baggage}`} size="small" variant="outlined" />
              )}
              {traveler.additionalInfo?.cabinBaggage && (
                <Chip label={`Cabin: ${traveler.additionalInfo.cabinBaggage}`} size="small" variant="outlined" />
              )}
            </Stack>
          )}

          {traveler.ticket?.ticketNumber && (
                            <Box
                              sx={{
                                p: 1.5,
                borderRadius: 1.5,
                bgcolor: "secondary.light",
                border: "1px solid",
                borderColor: "secondary.main",
              }}
            >
              <Typography variant="caption" fontWeight={600} color="secondary.main">
                                Ticket Number
                              </Typography>
              <Typography variant="body2" fontWeight={700} sx={{ fontFamily: "monospace" }}>
                                {traveler.ticket.ticketNumber}
                              </Typography>
              {traveler.ticket.issueDate && (
                <Typography variant="caption" color="text.secondary">
                                Issued: {formatDate(traveler.ticket.issueDate)}
                              </Typography>
              )}
                            </Box>
                          )}
                        </Stack>
            </CardContent>
          </Paper>
  );

  const renderTicket = (ticket: BookingConfirmationTicket, index: number) => {
    const flightDetails = ticket.ticketBookingDetails?.flightDetails;
    const travelers = flightDetails?.travelers || [];
    const contact = travelers[0]
      ? {
          email: travelers[0].email,
          phone: travelers[0].phone,
        }
      : undefined;

    return (
      <Stack spacing={3} key={`ticket-${index}`} sx={{ mb: 6 }}>
        <AnimatedSection delay={index * 120} disableMotion={prefersReducedMotion}>
            <Paper
              sx={{
                borderRadius: 3,
              overflow: "hidden",
              position: "relative",
              p: { xs: 3, md: 4 },
              bgcolor: theme.palette.mode === "light" ? "background.paper" : "grey.900",
              border: "1px solid",
              borderColor: "divider",
              }}
            >
              <Box
                sx={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  background: theme.palette.primary.main,
                  opacity: 0.08,
                  top: -40,
                  right: -60,
                  animation: `${surfacePulse} 3.5s ease-in-out infinite alternate`,
                },
              }}
            />
            <Stack spacing={2} position="relative">
              <Stack spacing={1}>
                <Typography variant="overline" color="text.secondary">
                  Booking update
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  Booking confirmed
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Your itinerary is locked in. A confirmation email with ticket details has been shared with the lead
                  traveler.
                </Typography>
              </Stack>
              {renderMetaGrid(ticket, index)}
            </Stack>
          </Paper>
        </AnimatedSection>

        {flightDetails && (
          <AnimatedSection delay={200 + index * 120} disableMotion={prefersReducedMotion}>
            <Paper variant="outlined" sx={{ borderRadius: 3 }}>
              <Stack spacing={1.5} direction={{ xs: "column", md: "row" }} alignItems="center" px={3} py={2}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <LocalAirportIcon color="secondary" />
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Route
                    </Typography>
                    <Typography variant="h6" fontWeight={700}>
                      {flightDetails.origin} → {flightDetails.destination}
                </Typography>
              </Box>
                </Stack>
                <Divider orientation="vertical" flexItem sx={{ display: { xs: "none", md: "block" } }} />
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <CalendarTodayIcon color="secondary" />
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Trip type
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {flightDetails.tripType} • {flightDetails.domestic ? "Domestic" : "International"}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
              <Divider />
              <Box p={{ xs: 2.5, md: 3.5 }}>
                {flightDetails.flightLegs?.map((leg, legIndex) =>
                  renderFlightLeg(leg, legIndex, flightDetails.flightLegs!.length)
                )}
              </Box>
            </Paper>
          </AnimatedSection>
        )}

        {flightDetails?.ticketFare && (
          <AnimatedSection delay={260 + index * 120} disableMotion={prefersReducedMotion}>
            <Paper variant="outlined" sx={{ borderRadius: 3 }}>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center" px={3} py={2}>
                <Typography variant="h6" fontWeight={700}>
                  Fare breakdown
                </Typography>
                <Divider orientation="vertical" flexItem sx={{ display: { xs: "none", sm: "block" } }} />
                <Chip
                  label={flightDetails.ticketFare.currency}
                  size="small"
                  sx={{ fontWeight: 600, bgcolor: "grey.100" }}
                />
              </Stack>
              <Divider />
              <Box px={{ xs: 2, md: 3 }} py={3}>
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography color="text.secondary">Base fare</Typography>
                    <Typography fontWeight={600}>
                      {flightDetails.ticketFare.currency} {flightDetails.ticketFare.totalBaseFareAmount}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography color="text.secondary">Taxes & fees</Typography>
                    <Typography fontWeight={600}>
                      {flightDetails.ticketFare.currency} {flightDetails.ticketFare.totalTaxAmount}
                    </Typography>
                  </Stack>
                  <Divider />
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={1}
                  >
                    <Typography variant="subtitle1" fontWeight={700}>
                      Total payable
                </Typography>
                    <Typography variant="h5" fontWeight={700} color="primary.main">
                      {flightDetails.ticketFare.currency} {flightDetails.ticketFare.publishedFare}
                    </Typography>
                  </Stack>
                </Stack>
              </Box>
            </Paper>
          </AnimatedSection>
        )}

        {!!travelers.length && (
          <AnimatedSection delay={320 + index * 120} disableMotion={prefersReducedMotion}>
            <Paper variant="outlined" sx={{ borderRadius: 3, p: { xs: 2, md: 3 } }}>
              <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
                <PersonIcon color="secondary" />
                <Typography variant="h6" fontWeight={700}>
                  Traveler details
                </Typography>
              </Stack>
              <Box
                      sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
                  gap: 2,
                }}
              >
                {travelers.map(renderPassenger)}
              </Box>
            </Paper>
          </AnimatedSection>
        )}

        {(contact?.email || contact?.phone) && (
          <AnimatedSection delay={360 + index * 120} disableMotion={prefersReducedMotion}>
            <Paper variant="outlined" sx={{ borderRadius: 3, p: { xs: 2, md: 3 } }}>
              <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
                <EmailIcon color="secondary" />
                <Typography variant="h6" fontWeight={700}>
                  Contact
                </Typography>
              </Stack>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
                  gap: 2,
                }}
              >
                {contact.email && (
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, height: "100%" }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                          borderRadius: "50%",
                          bgcolor: "secondary.light",
                          color: "secondary.main",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <EmailIcon fontSize="small" />
                        </Box>
                        <Box>
                        <Typography variant="caption" color="text.secondary">
                          Email address
                          </Typography>
                        <Typography fontWeight={600}>{contact.email}</Typography>
                        </Box>
                      </Stack>
                  </Paper>
                )}
                {contact.phone && (
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, height: "100%" }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                          borderRadius: "50%",
                          bgcolor: "secondary.light",
                          color: "secondary.main",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <PhoneIcon fontSize="small" />
                        </Box>
                        <Box>
                        <Typography variant="caption" color="text.secondary">
                          Phone number
                          </Typography>
                        <Typography fontWeight={600}>{contact.phone}</Typography>
                        </Box>
                      </Stack>
            </Paper>
          )}
        </Box>
            </Paper>
          </AnimatedSection>
        )}
      </Stack>
    );
  };

  const actionBar = showActionBar ? (
    <AnimatedSection delay={120} disableMotion={prefersReducedMotion}>
        <Paper
        variant="outlined"
          sx={{
            borderRadius: 3,
          p: { xs: 2, md: 3 },
          bgcolor: "background.paper",
        }}
      >
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
          {onBack && (
            <Button variant="text" color="secondary" onClick={onBack} size="large" sx={{ textTransform: "none" }}>
              Back
            </Button>
          )}
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} flex={1}>
            <Button
              variant="contained"
              onClick={handleGoHome}
              size="large"
              sx={{ textTransform: "none", flex: 1 }}
            >
              Back to home
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<DownloadIcon />}
              onClick={handleDownload}
              size="large"
              sx={{ textTransform: "none", flex: 1 }}
            >
              Download
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<PrintIcon />}
              onClick={handlePrint}
              size="large"
              sx={{ textTransform: "none", flex: 1 }}
            >
              Print
            </Button>
          </Stack>
          {actionSlot}
          </Stack>
        </Paper>
    </AnimatedSection>
  ) : null;

  const notice = (
    <AnimatedSection delay={200} disableMotion={prefersReducedMotion}>
        <Alert
        icon={<VerifiedUserIcon fontSize="large" />}
          severity="info"
          sx={{
            borderRadius: 3,
          border: "1px solid",
          borderColor: "info.light",
          }}
        >
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
          Travel guidance
          </Typography>
        <Typography variant="body2" component="div" color="text.secondary">
          • Arrive at the airport at least 2 hours before departure for domestic flights and 3 hours for international
          journeys.<br />
          • Carry the same government ID used while booking along with your booking reference.<br />
          • Online check-in opens 24 hours prior to departure for most airlines.
          </Typography>
        </Alert>
    </AnimatedSection>
  );

  const content = (
    <Stack spacing={showActionBar ? 3 : 2}>
      {tickets.map((ticket, index) => renderTicket(ticket, index))}
      {actionBar}
      {notice}
    </Stack>
  );

  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: variant === "page" ? "grey.50" : "transparent",
        py: variant === "page" ? { xs: 3, md: 5 } : 0,
      }}
    >
      {wrapWithContainer(content)}
    </Box>
  );
};

export default BookingConfirmationPage;

