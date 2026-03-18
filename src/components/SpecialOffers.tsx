import React from "react";
import { Box, Typography, Container, Chip, Button, Stack } from "@mui/material";
import {
  LocalOfferRounded,
  ArrowForwardRounded,
  AccessTimeRounded,
} from "@mui/icons-material";

const offers = [
  {
    id: 1,
    title: "Early Summer Sale",
    subtitle: "Book flights before April 30 and unlock lower fares for top summer routes.",
    discount: "Up to 35% OFF",
    code: "SUMMER35",
    gradient: "linear-gradient(135deg, #ff7a59 0%, #ff4d6d 100%)",
    validUntil: "April 30, 2026",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    color: "#ff4d6d",
  },
  {
    id: 2,
    title: "Hotel + Flight Bundle",
    subtitle: "Bundle hotel and flights together for better package savings.",
    discount: "Save ₹12,000",
    code: "BUNDLE12K",
    gradient: "linear-gradient(135deg, #5b5fef 0%, #7b61ff 100%)",
    validUntil: "March 31, 2026",
    image: "https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&w=800&q=80",
    color: "#7b61ff",
  },
  {
    id: 3,
    title: "First Booking Reward",
    subtitle: "Create your first booking on SkyHub and get an instant welcome discount.",
    discount: "Flat 20% OFF",
    code: "WELCOME20",
    gradient: "linear-gradient(135deg, #0ea5a4 0%, #22c55e 100%)",
    validUntil: "Ongoing",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    color: "#22c55e",
  },
];

const SpecialOffers = () => {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: "#f4f7f9",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Soft background elements */}
      <Box
        sx={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.1) 0%, rgba(99,102,241,0) 70%)",
          filter: "blur(40px)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -150,
          left: -150,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,77,109,0.08) 0%, rgba(255,77,109,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        {/* Header content */}
        <Box sx={{ textAlign: "center", mb: { xs: 5, md: 8 } }}>
          <Typography
            sx={{
              mb: -2,
              fontWeight: 700,
              fontSize: "0.75rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "#0f172a",
              opacity: 0.75,
              fontSize: "1.4rem",

            }}
          >
            Handpicked Deals
          </Typography>

          < Typography
            sx={{
              mb: 2,
              height: 34,
              px: 1,
              fontWeight: 700,
              fontSize: "0.75rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              bgcolor: "rgba(15,23,42,0.05)",
              color: "#0f172a",
              border: "1px solid rgba(15,23,42,0.08)",
              backdropFilter: "blur(12px)",
              "& .MuiChip-icon": { color: "#4f46e5" },
            }}
            sx={{
              fontWeight: 800,
              color: "#0f172a",
              mb: 2,
              fontSize: { xs: "2rem", md: "3rem" },
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
            }}
          >
            Travel more,
            <Box component="span" sx={{ color: "#4f46e5", ml: 1.5 }}>
              spend less
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#64748b",
              maxWidth: 600,
              mx: "auto",
              fontWeight: 500,
              fontSize: { xs: "1rem", md: "1.05rem" },
              lineHeight: 1.6,
            }}
          >
            Unlock exclusive discounts and packages designed to make your next vacation unforgettable without breaking the bank.
          </Typography>
        </Box>

        {/* Offers Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" },
            gap: { xs: 3, md: 4 },
          }}
        >
          {offers.map((offer) => (
            <Box
              key={offer.id}
              sx={{
                position: "relative",
                borderRadius: "28px",
                overflow: "hidden",
                bgcolor: "#fff",
                boxShadow: "0 10px 40px rgba(0,0,0,0.04)",
                transition: "all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
                  "& .offer-img": {
                    transform: "scale(1.08)",
                  },
                },
              }}
            >
              {/* Image Hero Section */}
              <Box sx={{ position: "relative", height: 260, overflow: "hidden" }}>
                <Box
                  component="img"
                  className="offer-img"
                  src={offer.image}
                  alt={offer.title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s ease",
                  }}
                />
                {/* Gradient Overlay for Text Readability */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.3) 50%, rgba(15,23,42,0) 100%)",
                  }}
                />

                {/* Top Floating Elements */}
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  sx={{ position: "absolute", top: 20, left: 20, right: 20 }}
                >
                  <Chip
                    label="Active"
                    size="small"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.25)",
                      color: "#fff",
                      backdropFilter: "blur(12px)",
                      fontWeight: 700,
                      fontSize: "0.7rem",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      border: "1px solid rgba(255,255,255,0.4)",
                    }}
                  />
                  <Box
                    sx={{
                      px: 2,
                      py: 0.75,
                      borderRadius: "14px",
                      background: offer.gradient,
                      color: "#fff",
                      fontWeight: 800,
                      fontSize: "0.85rem",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                    }}
                  >
                    {offer.discount}
                  </Box>
                </Stack>

                {/* Bottom Image Text */}
                <Box sx={{ position: "absolute", bottom: 20, left: 20, right: 20 }}>
                  <Typography
                    sx={{
                      color: "#fff",
                      fontWeight: 800,
                      fontSize: "1.5rem",
                      lineHeight: 1.2,
                      mb: 0.75,
                      textShadow: "0 2px 10px rgba(0,0,0,0.3)",
                    }}
                  >
                    {offer.title}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <AccessTimeRounded sx={{ fontSize: 16, color: "rgba(255,255,255,0.85)" }} />
                    <Typography
                      sx={{
                        color: "rgba(255,255,255,0.85)",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        letterSpacing: "0.02em",
                      }}
                    >
                      Valid till {offer.validUntil}
                    </Typography>
                  </Stack>
                </Box>
              </Box>

              {/* Detail Section */}
              <Box sx={{ p: 3, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <Typography
                  sx={{
                    color: "#475569",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                    mb: 3,
                    flexGrow: 1,
                    fontWeight: 500,
                  }}
                >
                  {offer.subtitle}
                </Typography>

                <Stack direction="row" alignItems="center" spacing={2}>
                  {/* Coupon Code Element */}
                  <Box
                    sx={{
                      flex: 1,
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 2,
                      py: 1.2,
                      borderRadius: "14px",
                      border: `2px dashed ${offer.color}`,
                      bgcolor: `${offer.color}15`,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        color: "#64748b",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Use Code
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: offer.color,
                        fontSize: "1.1rem",
                        letterSpacing: "1px",
                      }}
                    >
                      {offer.code}
                    </Typography>
                  </Box>

                  {/* Action Button */}
                  <Button
                    variant="contained"
                    sx={{
                      minWidth: "auto",
                      width: 54,
                      height: 54,
                      borderRadius: "16px",
                      background: offer.gradient,
                      boxShadow: `0 8px 20px ${offer.color}40`,
                      "&:hover": {
                        boxShadow: `0 12px 28px ${offer.color}60`,
                        transform: "scale(1.05)",
                      },
                      transition: "all 0.2s",
                    }}
                  >
                    <ArrowForwardRounded sx={{ color: "#fff" }} />
                  </Button>
                </Stack>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default SpecialOffers;