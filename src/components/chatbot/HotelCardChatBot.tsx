import React from "react";
import { Box, Button, Chip, Divider, Paper, Typography } from "@mui/material";
import {
  CalendarMonthRounded,
  HotelRounded,
  KingBedRounded,
  PlaceRounded,
} from "@mui/icons-material";
import type { Hotel } from "../../types/chatbotTypes";

interface HotelCardProps {
  hotel: Hotel;
  index: number;
  onSelectHotel: (hotel: Hotel) => void;
}

const HotelCardChatBot: React.FC<HotelCardProps> = ({ hotel, index, onSelectHotel }) => {
  const info = hotel.hotel;
  const offer = hotel.offers?.[0];
  if (!offer) return null;

  const room = offer.room;
  const roomType = room?.typeEstimated;
  const roomDescription = (room?.description?.text || "Standard room")
    .replace(/\n/g, " ")
    .trim();
  const isFeatured = index === 0;

  return (
    <Paper
      sx={{
        p: 1.9,
        borderRadius: 3.2,
        border: isFeatured
          ? "1px solid rgba(15, 110, 174, 0.45)"
          : "1px solid rgba(20, 94, 152, 0.2)",
        background: "linear-gradient(165deg, #ffffff 0%, #f4f9ff 100%)",
        boxShadow: isFeatured
          ? "0 10px 24px rgba(9, 68, 114, 0.16)"
          : "0 8px 18px rgba(9, 39, 66, 0.1)",
        minHeight: 260,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.1 }}>
        <Chip
          size="small"
          label={isFeatured ? "Top pick" : "Hotel option"}
          sx={{
            height: 22,
            fontSize: "0.66rem",
            fontWeight: 700,
            color: isFeatured ? "#0f5f95" : "#35526f",
            border: "1px solid rgba(15, 110, 174, 0.22)",
            backgroundColor: isFeatured ? "rgba(15, 110, 174, 0.12)" : "rgba(18, 94, 152, 0.08)",
          }}
        />
        <Typography variant="body1" sx={{ color: "#0f6eae", fontWeight: 900 }}>
          {offer.price?.currency || "USD"} {offer.price?.total || "N/A"}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1 }}>
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: 2,
            background: "linear-gradient(135deg, #0f6eae 0%, #2e90d4 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <HotelRounded sx={{ color: "#fff", fontSize: 20 }} />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 800, color: "#162f4d", lineHeight: 1.2 }}>
            {info.name}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.4, mt: 0.2 }}>
            <PlaceRounded sx={{ fontSize: 13, color: "#637a92" }} />
            <Typography variant="caption" sx={{ color: "#5d728a", fontWeight: 600 }}>
              {info.cityCode || "City not provided"}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: "flex", gap: 0.6, mb: 1.1, flexWrap: "wrap" }}>
        {roomType?.category && (
          <Chip
            size="small"
            label={roomType.category.replace(/_/g, " ")}
            sx={{
              height: 22,
              fontSize: "0.66rem",
              fontWeight: 700,
              border: "1px solid rgba(18, 89, 145, 0.2)",
              backgroundColor: "rgba(18, 89, 145, 0.09)",
            }}
          />
        )}
        {roomType?.beds && roomType?.bedType && (
          <Chip
            size="small"
            icon={<KingBedRounded sx={{ fontSize: 13 }} />}
            label={`${roomType.beds} ${roomType.bedType}`}
            sx={{
              height: 22,
              fontSize: "0.66rem",
              fontWeight: 700,
              border: "1px solid rgba(18, 89, 145, 0.2)",
              backgroundColor: "rgba(18, 89, 145, 0.09)",
            }}
          />
        )}
      </Box>

      <Typography variant="caption" sx={{ color: "#50667f", display: "block", mb: 1.1, lineHeight: 1.45 }}>
        {roomDescription.length > 120 ? `${roomDescription.slice(0, 120)}...` : roomDescription}
      </Typography>

      <Divider sx={{ mb: 1 }} />

      <Box sx={{ display: "flex", alignItems: "center", gap: 0.6, mb: 1.2 }}>
        <CalendarMonthRounded sx={{ fontSize: 15, color: "#637c96" }} />
        <Typography variant="caption" sx={{ color: "#5d728a", fontWeight: 600 }}>
          {offer.checkInDate}
          {" -> "}
          {offer.checkOutDate}
        </Typography>
      </Box>

      <Button
        variant="contained"
        size="small"
        onClick={() => onSelectHotel(hotel)}
        sx={{
          mt: "auto",
          width: "100%",
          textTransform: "none",
          borderRadius: 2.6,
          py: 0.85,
          fontWeight: 700,
          background: "linear-gradient(135deg, #f07a24 0%, #de5f0a 100%)",
          "&:hover": {
            background: "linear-gradient(135deg, #f58d3c 0%, #e26a17 100%)",
          },
        }}
      >
        Select this hotel
      </Button>
    </Paper>
  );
};

export default HotelCardChatBot;
