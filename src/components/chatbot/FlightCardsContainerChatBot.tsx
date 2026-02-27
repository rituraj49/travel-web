import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import { AirplanemodeActiveRounded as AirplaneIcon } from "@mui/icons-material";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Flight } from "../../types/chatbotTypes";
import FlightCardChatBot from "./FlightCardChatBot";

interface FlightCardsContainerProps {
  flights: Flight[];
  onSelectFlight: (flight: Flight) => void;
}

const FlightCardsContainerChatBot: React.FC<FlightCardsContainerProps> = ({
  flights,
  onSelectFlight,
}) => {
  return (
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
        Flight options ({flights.length})
      </Typography>

      {flights.length > 0 ? (
        <Box
          sx={{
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
          }}
        >
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={flights.length > 1}
            pagination={{ clickable: true, dynamicBullets: true }}
            spaceBetween={12}
            slidesPerView={1.04}
            breakpoints={{
              420: { slidesPerView: 1.12 },
              620: { slidesPerView: 1.26 },
              900: { slidesPerView: 1.5 },
            }}
          >
            {flights.map((flight, i) => (
              <SwiperSlide
                key={`${flight.trips?.[0]?.from || "flight"}-${flight.trips?.[0]?.to || "option"}-${i}`}
              >
                <FlightCardChatBot
                  flight={flight}
                  index={i}
                  onSelectFlight={onSelectFlight}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      ) : (
        <Paper
          sx={{
            p: 2,
            borderRadius: 3,
            border: "1px solid rgba(21, 82, 134, 0.2)",
            background: "linear-gradient(150deg, #f6faff 0%, #f9fcff 100%)",
            textAlign: "center",
          }}
        >
          <AirplaneIcon sx={{ fontSize: 38, color: "rgba(15, 90, 151, 0.7)", mb: 0.6 }} />
          <Typography variant="body2" sx={{ color: "#3c5c7e" }}>
            No flights found. Try adjusting route or dates.
          </Typography>
        </Paper>
      )}
    </Box>
  );
};

export default FlightCardsContainerChatBot;
