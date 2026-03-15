import React from "react";
import { Box, Button, Chip, Divider, Paper, Typography } from "@mui/material";
import {
  AttachMoneyRounded,
  FlightTakeoffRounded,
  HotelRounded,
  LocalActivityRounded,
} from "@mui/icons-material";
import type { TravelPackage } from "../../types/chatbotTypes";
import { format } from "date-fns";

interface PackageSummaryProps {
  travelPackage: TravelPackage;
  onContinueToBooking: () => void;
  canContinueToBooking: boolean;
  isRedirecting?: boolean;
  hideContinueButton?: boolean;
}

const formatPrice = (price: string | number, currency = "INR") => {
  const num = typeof price === "string" ? parseFloat(price) : price;
  if (isNaN(num)) return `${currency} 0`;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(num);
};

const PackageSummaryCard: React.FC<PackageSummaryProps> = ({
  travelPackage,
  onContinueToBooking,
  canContinueToBooking,
  isRedirecting = false,
  hideContinueButton = false,
}) => {
  const { selected_flight, selected_hotel, selected_activities } = travelPackage;

  let grandTotal = 0;
  let currency = "INR";

  if (selected_flight) {
    grandTotal += parseFloat(selected_flight.totalPrice) || 0;
    currency = selected_flight.currencyCode || "INR";
  }
  if (selected_hotel) {
    grandTotal += parseFloat(selected_hotel.offers?.[0]?.price?.total || "0");
  }
  selected_activities.forEach((act) => {
    grandTotal += parseFloat(act.price?.amount || "0");
  });

  return (
    <Paper
      sx={{
        p: 2,
        borderRadius: 3,
        width: "100%",
        border: "1px solid rgba(14, 96, 160, 0.28)",
        background: "linear-gradient(150deg, #f6fbff 0%, #ffffff 80%)",
        boxShadow: "0 9px 22px rgba(8, 40, 70, 0.1)",
      }}
    >
      <Typography
        variant="body1"
        sx={{
          mb: 1.6,
          fontWeight: 900,
          color: "#103153",
          letterSpacing: "0.01em",
        }}
      >
        Package Snapshot
      </Typography>

      {selected_flight && (
        <Box sx={{ mb: 1.4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 0.4 }}>
            <FlightTakeoffRounded sx={{ fontSize: 17, color: "#0f6eae" }} />
            <Typography variant="body2" sx={{ fontWeight: 800, color: "#16385b" }}>
              Flight
            </Typography>
          </Box>
          <Box sx={{ pl: 3 }}>
            <Typography variant="caption" sx={{ display: "block", color: "#4d6480", fontWeight: 600 }}>
              {selected_flight.trips?.[0]?.from}
              {" -> "}
              {selected_flight.trips?.[0]?.to}
            </Typography>
            <Typography variant="caption" sx={{ display: "block", color: "#4d6480" }}>
              {selected_flight.trips?.[0]?.legs?.[0]?.carrierName ||
                selected_flight.trips?.[0]?.legs?.[0]?.operatingCarrierCode ||
                "Carrier"}
            </Typography>
            <Typography variant="caption" sx={{ display: "block", color: "#0f6eae", fontWeight: 800 }}>
              {formatPrice(selected_flight.totalPrice, selected_flight.currencyCode || currency)}
            </Typography>
          </Box>
        </Box>
      )}

      {selected_hotel && (
        <>
          <Divider sx={{ my: 1.1 }} />
          <Box sx={{ mb: 1.4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 0.4 }}>
              <HotelRounded sx={{ fontSize: 17, color: "#0f6eae" }} />
              <Typography variant="body2" sx={{ fontWeight: 800, color: "#16385b" }}>
                Hotel
              </Typography>
            </Box>
            <Box sx={{ pl: 3 }}>
              <Typography variant="caption" sx={{ display: "block", color: "#4d6480", fontWeight: 600 }}>
                {selected_hotel.hotel?.name}
              </Typography>
              <Typography variant="caption" sx={{ display: "block", color: "#4d6480" }}>
                {selected_hotel.offers?.[0]?.checkInDate} to {selected_hotel.offers?.[0]?.checkOutDate}
              </Typography>
              <Typography variant="caption" sx={{ display: "block", color: "#0f6eae", fontWeight: 800 }}>
                {/* {selected_hotel.offers?.[0]?.price?.currency || "USD"}{" "}
                {selected_hotel.offers?.[0]?.price?.total || "N/A"} */}
                {formatPrice(selected_hotel.offers?.[0]?.price?.total || "0", selected_hotel.offers?.[0]?.price?.currency || currency)}
              </Typography>
            </Box>
          </Box>
        </>
      )}

      {selected_activities.length > 0 && (
        <>
          <Divider sx={{ my: 1.1 }} />
          <Box sx={{ mb: 1.4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 0.5 }}>
              <LocalActivityRounded sx={{ fontSize: 17, color: "#0f6eae" }} />
              <Typography variant="body2" sx={{ fontWeight: 800, color: "#16385b" }}>
                Activities ({selected_activities.length})
              </Typography>
            </Box>
            <Box sx={{ pl: 3, display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {selected_activities.slice(0, 4).map((act) => (
                <Chip
                  key={act.id}
                  size="small"
                  label={`${act.name} - ${act.price?.currencyCode || "USD"} ${act.price?.amount}`}
                  sx={{
                    fontSize: "0.67rem",
                    backgroundColor: "rgba(15,110,174,0.1)",
                    border: "1px solid rgba(15,110,174,0.2)",
                  }}
                />
              ))}
            </Box>
          </Box>
        </>
      )}

      <Divider sx={{ mb: 1.2 }} />
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.7 }}>
          <AttachMoneyRounded sx={{ fontSize: 18, color: "#0f6eae" }} />
          <Typography variant="body2" sx={{ color: "#16385b", fontWeight: 900 }}>
            Grand Total
          </Typography>
        </Box>
        <Typography variant="body1" sx={{ color: "#de5f0a", fontWeight: 900 }}>
          {formatPrice(grandTotal, currency)}
        </Typography>
      </Box>

      {!hideContinueButton && (
        <Box sx={{ mt: 1.4, display: "flex", justifyContent: "flex-end" }}>
          <Button
            variant="contained"
            size="small"
            onClick={onContinueToBooking}
            disabled={!canContinueToBooking || isRedirecting}
            sx={{
              borderRadius: 2.4,
              textTransform: "none",
              px: 1.8,
              background: "linear-gradient(135deg, rgba(9,110,180,1) 0%, rgba(14,145,220,1) 100%)",
              fontWeight: 700,
              "&:hover": {
                background: "linear-gradient(135deg, rgba(8,96,157,1) 0%, rgba(10,131,201,1) 100%)",
              },
            }}
          >
            {isRedirecting ? "Redirecting" : "Continue with Package"}
          </Button>
        </Box>
      )}
    </Paper>
  );
};

export default PackageSummaryCard;
