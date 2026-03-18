import React from "react";
import { Box, Typography, Container, Chip, Button, Stack } from "@mui/material";
import {
  HotelRounded,
  StarRounded,
  LocationOnRounded,
  ArrowForwardRounded,
  FavoriteBorderRounded,
  VerifiedRounded,
} from "@mui/icons-material";

/* ─────────────────── HOTEL DATA ─────────────────── */
const hotels = [
  {
    id: 1,
    name: "Four Seasons Resort Maldives",
    location: "Baa Atoll, Maldives",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80",
    stars: 5,
    rating: 9.6,
    reviews: 2_847,
    pricePerNight: 450,
    originalPrice: 680,
    amenities: ["Private pool", "Spa", "Fine dining", "Water sports"],
    tag: "Luxury Pick",
  },
  {
    id: 2,
    name: "The Ritz-Carlton, Santorini",
    location: "Oia, Santorini, Greece",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    stars: 5,
    rating: 9.4,
    reviews: 1_923,
    pricePerNight: 380,
    originalPrice: 550,
    amenities: ["Caldera view", "Infinity pool", "Restaurant", "Sunset bar"],
    tag: "Guest Favourite",
  },
  {
    id: 3,
    name: "Mandarin Oriental, Bangkok",
    location: "Riverside, Bangkok, Thailand",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
    stars: 5,
    rating: 9.2,
    reviews: 3_412,
    pricePerNight: 195,
    originalPrice: 310,
    amenities: ["River view", "Spa", "3 pools", "Cooking class"],
    tag: "Value Pick",
  },
  {
    id: 4,
    name: "Burj Al Arab Jumeirah",
    location: "Jumeirah Beach, Dubai, UAE",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    stars: 5,
    rating: 9.7,
    reviews: 4_156,
    pricePerNight: 890,
    originalPrice: 1_200,
    amenities: ["Butler service", "Helipad", "9 restaurants", "Private beach"],
    tag: "Iconic",
  },
];

/* ─────────────────── TAG COLOURS ─────────────────── */
const tagStyles: Record<string, { bg: string; color: string; glow: string }> = {
  "Luxury Pick": {
    bg: "rgba(236, 72, 153, 0.15)",
    color: "#ec4899",
    glow: "0 0 20px rgba(236, 72, 153, 0.25)",
  },
  "Guest Favourite": {
    bg: "rgba(251, 146, 60, 0.15)",
    color: "#fb923c",
    glow: "0 0 20px rgba(251, 146, 60, 0.25)",
  },
  "Value Pick": {
    bg: "rgba(52, 211, 153, 0.15)",
    color: "#34d399",
    glow: "0 0 20px rgba(52, 211, 153, 0.25)",
  },
  Iconic: {
    bg: "rgba(167, 139, 250, 0.15)",
    color: "#a78bfa",
    glow: "0 0 20px rgba(167, 139, 250, 0.25)",
  },
};

/* ═══════════════════════════════════════════════════════
   TOP HOTEL DEALS — 2026 Immersive Design
   ═══════════════════════════════════════════════════════ */
const TopHotelDeals: React.FC = () => {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 3 },
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F0F4F8 40%, #E8EDF5 100%)",
      }}
    >
      {/* ── Ambient Background Orbs ── */}
      <Box
        sx={{
          position: "absolute",
          top: "5%",
          left: "-8%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(11, 166, 223, 0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          right: "-5%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(239, 119, 34, 0.06) 0%, transparent 70%)",
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="xl">
        {/* ── Section Header ── */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "flex-end" }}
          spacing={2}
          sx={{ mb: { xs: 4, md: 2 } }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{
                color: "#0BA6DF",
                fontWeight: 900,
                letterSpacing: "0.3em",
                display: "block",
                fontSize: "20px",
                mb: 1,
              }}
            >
              HANDPICKED HOTELS
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                color: "#0f172a",
                letterSpacing: "-0.04em",
                lineHeight: 0.95,
                fontSize: { xs: "2.2rem", lg: "3.2rem" },
                maxWidth: "600px",
                mt: -3,
              }}
            >
              Top Hotel{" "}
              <Box
                component="span"
                sx={{
                  background:
                    "linear-gradient(135deg, #EF7722 0%, #0BA6DF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Deals
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#64748b",
                maxWidth: "500px",
                mt: 1.5,
                fontWeight: 500,
                fontSize: "1.05rem",
              }}
            >
              Stay at the world's finest properties at prices you won't find
              anywhere else.
            </Typography>
          </Box>
          <Button
            variant="text"
            endIcon={<ArrowForwardRounded />}
            sx={{
              color: "#64748b",
              fontWeight: 800,
              fontSize: "0.95rem",
              textTransform: "none",
              "&:hover": {
                color: "#EF7722",
                bgcolor: "transparent",
                transform: "translateX(5px)",
              },
              transition: "all 0.3s ease",
            }}
          >
            View All Hotels
          </Button>
        </Stack>

        {/* ── Hotel Grid ── */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              lg: "repeat(4, 1fr)",
            },
            gap: { xs: 2.5, md: 3 },
          }}
        >
          {hotels.map((hotel, idx) => {
            const discount = Math.round(
              ((hotel.originalPrice - hotel.pricePerNight) /
                hotel.originalPrice) *
                100
            );
            const tag =
              tagStyles[hotel.tag] || {
                bg: "rgba(148,163,184,0.15)",
                color: "#94a3b8",
                glow: "none",
              };

            return (
              <Box
                key={hotel.id}
                className={`fade-in-up stagger-${idx + 1}`}
                sx={{
                  borderRadius: "28px",
                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                  transition: "all 0.6s cubic-bezier(0.2, 1, 0.2, 1)",
                  "&:hover": {
                    transform: "translateY(-12px) scale(1.02)",
                    boxShadow:
                      "0 30px 60px -15px rgba(15, 23, 42, 0.2)",
                    "& .hotel-img": {
                      transform: "scale(1.12)",
                    },
                    "& .hotel-overlay": {
                      opacity: 1,
                    },
                    "& .hotel-details": {
                      transform: "translateY(0)",
                      opacity: 1,
                    },
                    "& .hotel-wishlist": {
                      opacity: 1,
                      transform: "scale(1)",
                    },
                    "& .hotel-shine": {
                      left: "130%",
                    },
                  },
                }}
              >
                {/* ── Full-Bleed Image ── */}
                <Box
                  sx={{
                    position: "relative",
                    height: { xs: 320, md: 380 },
                    overflow: "hidden",
                    bgcolor: "#1e293b",
                  }}
                >
                  <Box
                    className="hotel-img"
                    component="img"
                    src={hotel.image}
                    alt={hotel.name}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition:
                        "transform 1.2s cubic-bezier(0.2, 1, 0.2, 1)",
                    }}
                  />

                  {/* ── Shine sweep ── */}
                  <Box
                    className="hotel-shine"
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "60%",
                      height: "100%",
                      background:
                        "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)",
                      transform: "skewX(-25deg)",
                      transition: "left 0.8s ease",
                      pointerEvents: "none",
                      zIndex: 3,
                    }}
                  />

                  {/* ── Gradient overlay ── */}
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.35) 45%, transparent 100%)",
                      zIndex: 1,
                    }}
                  />

                  {/* ── Top Bar: Tag + Wishlist ── */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      p: 2,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      zIndex: 2,
                    }}
                  >
                    {/* Glassmorphic Tag */}
                    <Box
                      sx={{
                        backdropFilter: "blur(16px)",
                        background: tag.bg,
                        border: `1px solid ${tag.color}30`,
                        borderRadius: "100px",
                        px: 2,
                        py: 0.6,
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        boxShadow: tag.glow,
                      }}
                    >
                      <VerifiedRounded
                        sx={{ fontSize: 13, color: tag.color }}
                      />
                      <Typography
                        sx={{
                          color: tag.color,
                          fontWeight: 800,
                          fontSize: "0.7rem",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {hotel.tag.toUpperCase()}
                      </Typography>
                    </Box>

                    {/* Wishlist Button */}
                    <Box
                      className="hotel-wishlist"
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        backdropFilter: "blur(12px)",
                        background: "rgba(255,255,255,0.15)",
                        border: "1px solid rgba(255,255,255,0.25)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: 0,
                        transform: "scale(0.8)",
                        transition: "all 0.4s ease",
                        "&:hover": {
                          background: "rgba(239, 68, 68, 0.2)",
                          border: "1px solid rgba(239, 68, 68, 0.4)",
                        },
                      }}
                    >
                      <FavoriteBorderRounded
                        sx={{ fontSize: 18, color: "white" }}
                      />
                    </Box>
                  </Box>

                  {/* ── Bottom Content (on image) ── */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 2,
                      zIndex: 2,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                    }}
                  >
                    {/* Stars row */}
                    <Box sx={{ display: "flex", gap: 0.2, mb: 0.5 }}>
                      {Array.from({ length: hotel.stars }).map((_, i) => (
                        <StarRounded
                          key={i}
                          sx={{
                            fontSize: 14,
                            color: "#facc15",
                            filter: "drop-shadow(0 0 2px rgba(250,204,21,0.3))",
                          }}
                        />
                      ))}
                    </Box>

                    {/* Hotel Name */}
                    <Typography
                      sx={{
                        color: "white",
                        fontWeight: 900,
                        fontSize: "1.05rem",
                        lineHeight: 1.2,
                        letterSpacing: "-0.01em",
                        mb: 0.3,
                      }}
                    >
                      {hotel.name}
                    </Typography>

                    {/* Location */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.4,
                        mb: 1,
                      }}
                    >
                      <LocationOnRounded
                        sx={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}
                      />
                      <Typography
                        sx={{
                          color: "rgba(255,255,255,0.55)",
                          fontWeight: 600,
                          fontSize: "0.72rem",
                        }}
                      >
                        {hotel.location}
                      </Typography>
                    </Box>

                    {/* Amenity Pills — compact single row */}
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 0.5,
                        mb: 1.2,
                      }}
                    >
                      {hotel.amenities.slice(0, 3).map((a) => (
                        <Box
                          key={a}
                          sx={{
                            backdropFilter: "blur(6px)",
                            background: "rgba(255,255,255,0.08)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: "100px",
                            px: 1,
                            py: 0.2,
                          }}
                        >
                          <Typography
                            sx={{
                              color: "rgba(255,255,255,0.75)",
                              fontSize: "0.6rem",
                              fontWeight: 700,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {a}
                          </Typography>
                        </Box>
                      ))}
                      {hotel.amenities.length > 3 && (
                        <Box
                          sx={{
                            background: "rgba(255,255,255,0.06)",
                            borderRadius: "100px",
                            px: 0.8,
                            py: 0.2,
                          }}
                        >
                          <Typography
                            sx={{
                              color: "rgba(255,255,255,0.5)",
                              fontSize: "0.6rem",
                              fontWeight: 700,
                            }}
                          >
                            +{hotel.amenities.length - 3}
                          </Typography>
                        </Box>
                      )}
                    </Box>

                    {/* ── Price + Rating Bar ── */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        pt: 1,
                        borderTop: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {/* Price */}
                      <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.6, flexWrap: "wrap" }}>
                        <Typography
                          sx={{
                            color: "white",
                            fontWeight: 900,
                            fontSize: "1.3rem",
                            lineHeight: 1,
                          }}
                        >
                          ${hotel.pricePerNight}
                        </Typography>
                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.3)",
                            fontSize: "0.78rem",
                            textDecoration: "line-through",
                            fontWeight: 600,
                          }}
                        >
                          ${hotel.originalPrice}
                        </Typography>
                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.4)",
                            fontSize: "0.7rem",
                            fontWeight: 600,
                          }}
                        >
                          / night
                        </Typography>
                        <Box
                          sx={{
                            background: "rgba(52, 211, 153, 0.15)",
                            border: "1px solid rgba(52, 211, 153, 0.25)",
                            borderRadius: "100px",
                            px: 0.8,
                            py: 0.1,
                            ml: 0.2,
                          }}
                        >
                          <Typography
                            sx={{
                              color: "#34d399",
                              fontWeight: 900,
                              fontSize: "0.6rem",
                            }}
                          >
                            {discount}% OFF
                          </Typography>
                        </Box>
                      </Box>

                      {/* Rating Pill */}
                      <Box
                        sx={{
                          backdropFilter: "blur(12px)",
                          background: "rgba(255,255,255,0.1)",
                          border: "1px solid rgba(255,255,255,0.15)",
                          borderRadius: "12px",
                          px: 1.2,
                          py: 0.5,
                          display: "flex",
                          alignItems: "center",
                          gap: 0.4,
                          flexShrink: 0,
                        }}
                      >
                        <StarRounded sx={{ fontSize: 14, color: "#facc15" }} />
                        <Typography
                          sx={{
                            color: "white",
                            fontWeight: 900,
                            fontSize: "0.85rem",
                            lineHeight: 1,
                          }}
                        >
                          {hotel.rating}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default TopHotelDeals;
