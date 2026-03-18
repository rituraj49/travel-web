import React, { useState } from "react";
import { Box, Typography, Container, Button, Stack, IconButton } from "@mui/material";
import {
  AccessTimeRounded,
  FlightTakeoffRounded,
  HotelRounded,
  LocationOnRounded,
  StarRounded,
  LocalOfferRounded,
  ArrowForwardRounded,
  ArrowOutwardRounded
} from "@mui/icons-material";

interface Package {
  id: number;
  title: string;
  location: string;
  duration: string;
  price: number;
  originalPrice: number;
  image: string;
  tags: string[];
  popular: boolean;
  rating: number;
  reviews: number;
  highlight: string;
}

const packages: Package[] = [
  {
    id: 1,
    title: "Bali Bliss Retreat",
    location: "Bali, Indonesia",
    duration: "7D/6N",
    price: 1299,
    originalPrice: 1800,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    tags: ["Flights", "5-Star Hotel"],
    popular: true,
    rating: 4.9,
    reviews: 2847,
    highlight: "Most Popular",
  },
  {
    id: 2,
    title: "Alpine Adventure",
    location: "Swiss Alps",
    duration: "6D/5N",
    price: 2499,
    originalPrice: 3100,
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200&auto=format&fit=crop",
    tags: ["Ski Pass", "Resort"],
    popular: false,
    rating: 4.8,
    reviews: 1563,
    highlight: "Winter Special",
  },
  {
    id: 3,
    title: "Tokyo Tech & Temples",
    location: "Tokyo, Japan",
    duration: "8D/7N",
    price: 1899,
    originalPrice: 2300,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200&auto=format&fit=crop",
    tags: ["Tours", "Flights"],
    popular: false,
    rating: 4.9,
    reviews: 2104,
    highlight: "Editor's Choice",
  },
  {
    id: 4,
    title: "Santorini Sunset",
    location: "Santorini, Greece",
    duration: "5D/4N",
    price: 1699,
    originalPrice: 2200,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200&auto=format&fit=crop",
    tags: ["Boutique", "Wine Tour"],
    popular: false,
    rating: 4.7,
    reviews: 1932,
    highlight: "Romantic Getaway",
  },
];

const ExclusiveTravelPackages: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Box sx={{ py: { xs: 6, md:7 }, bgcolor: "#fff", position: "relative" }}>
      <Container maxWidth="xl">
        {/* Compact Header Section */}
        <Stack 
          direction={{ xs: "column", md: "row" }} 
          justifyContent="space-between" 
          alignItems={{ xs: "flex-start", md: "flex-end" }}
          spacing={2}
          sx={{ mb: 2 }}
        >
          <Box>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0 }}>
              <Typography
                variant="overline"
                sx={{
                  color: "#EF7722",
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  fontSize: "20px",
                  lineHeight: 1,
                  // mt: -3,
                }}
              >
                Exclusive Deals
              </Typography>
            </Stack>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                color: "#0f172a",
                fontSize: { xs: "2rem", md: "2.8rem" },
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                mt: -0.5,
              }}
            >
              Premium Packages
            </Typography>
          </Box>
          <Button
            endIcon={<ArrowForwardRounded />}
            sx={{
              color: "#64748b",
              fontWeight: 700,
              fontSize: "0.95rem",
              textTransform: "none",
              p: 0,
              "&:hover": { color: "#EF7722", bgcolor: "transparent" },
            }}
          >
            Explore All Packages
          </Button>
        </Stack>

        {/* Horizontal Expanding Accordion - Highly Compact & Modern */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            height: { xs: "750px", md: "370px"}, // Very compact height
            gap: 2,
          }}
        >
          {packages.map((pkg, index) => {
            const isActive = activeIndex === index;

            return (
              <Box
                key={pkg.id}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                sx={{
                  flex: isActive ? { xs: 5, md: 5 } : 1,
                  position: "relative",
                  borderRadius: "28px",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                  boxShadow: isActive ? "0 20px 40px rgba(15, 23, 42, 0.15)" : "none",
                  "&:hover": {
                    "& .pkg-bg": {
                      transform: isActive ? "scale(1.05)" : "scale(1.02)",
                    }
                  }
                }}
              >
                {/* Background Image */}
                <Box
                  className="pkg-bg"
                  component="img"
                  src={pkg.image}
                  alt={pkg.title}
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 1s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />

                {/* Overlays */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: isActive
                      ? "linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.3) 50%, rgba(15, 23, 42, 0.1) 100%)"
                      : "linear-gradient(to top, rgba(15, 23, 42, 0.7) 0%, rgba(15, 23, 42, 0.4) 100%)",
                    transition: "background 0.6s ease",
                  }}
                />

                {/* Collapsed State Content */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    p: 3,
                    display: "flex",
                    flexDirection: { xs: "row", md: "column" },
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: isActive ? 0 : 1,
                    visibility: isActive ? "hidden" : "visible",
                    transition: "opacity 0.4s ease",
                    zIndex: 2,
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      color: "white",
                      fontWeight: 800,
                      whiteSpace: "nowrap",
                      writingMode: { xs: "horizontal-tb", md: "vertical-rl" },
                      transform: { xs: "none", md: "rotate(180deg)" },
                      letterSpacing: "0.05em",
                      fontSize: { xs: "1.1rem", md: "1.2rem" },
                    }}
                  >
                    {pkg.location}
                  </Typography>
                </Box>

                {/* Expanded State Content */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    p: { xs: 3, md: 4 },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: isActive ? 1 : 0,
                    visibility: isActive ? "visible" : "hidden",
                    transition: "opacity 0.4s ease 0.2s",
                    zIndex: 3,
                  }}
                >
                  {/* Top Row: Tags & Rating */}
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ maxWidth: '70%' }}>
                      <Box
                        sx={{
                          bgcolor: "rgba(255, 255, 255, 0.2)",
                          backdropFilter: "blur(10px)",
                          color: "white",
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "8px",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          border: "1px solid rgba(255,255,255,0.3)"
                        }}
                      >
                        <AccessTimeRounded sx={{ fontSize: 14 }} /> {pkg.duration}
                      </Box>
                      {pkg.tags.map((tag, i) => (
                        <Box
                          key={i}
                          sx={{
                            bgcolor: "rgba(15, 23, 42, 0.4)",
                            backdropFilter: "blur(10px)",
                            color: "white",
                            px: 1.5,
                            py: 0.5,
                            borderRadius: "8px",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            display: { xs: 'none', sm: 'flex' },
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          {tag.includes("Flight") ? <FlightTakeoffRounded sx={{ fontSize: 14 }} /> : <HotelRounded sx={{ fontSize: 14 }} />}
                          {tag}
                        </Box>
                      ))}
                    </Stack>
                    
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        bgcolor: "rgba(15, 23, 42, 0.6)",
                        backdropFilter: "blur(10px)",
                        px: 1.5,
                        py: 0.5,
                        borderRadius: "100px",
                        border: "1px solid rgba(255,255,255,0.1)"
                      }}
                    >
                      <StarRounded sx={{ fontSize: 16, color: "#FBBF24" }} />
                      <Typography sx={{ color: "white", fontWeight: 800, fontSize: "0.85rem" }}>
                        {pkg.rating}
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Bottom Content: Info & Price */}
                  <Stack 
                    direction={{ xs: "column", sm: "row" }} 
                    justifyContent="space-between" 
                    alignItems={{ xs: "flex-start", sm: "flex-end" }}
                    spacing={3}
                  >
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                        <LocationOnRounded sx={{ fontSize: 18, color: "rgba(255,255,255,0.7)" }} />
                        <Typography sx={{ color: "rgba(255,255,255,0.9)", fontWeight: 600, fontSize: "1rem" }}>
                          {pkg.location}
                        </Typography>
                      </Stack>
                      <Typography
                        variant="h3"
                        sx={{
                          color: "white",
                          fontWeight: 900,
                          fontSize: { xs: "1.75rem", md: "2.5rem" },
                          lineHeight: 1.1,
                          letterSpacing: "-0.02em",
                          mb: 1
                        }}
                      >
                        {pkg.title}
                      </Typography>
                    </Box>

                    {/* Price and CTA Ticket */}
                    <Box
                      sx={{
                        bgcolor: "white",
                        borderRadius: "20px",
                        p: 2.5,
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                        minWidth: { xs: "100%", sm: "240px" },
                        flexShrink: 0
                      }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ color: "#64748b", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", mb: 0.5 }}>
                          Total Price
                        </Typography>
                        <Stack direction="row" alignItems="baseline" spacing={1}>
                          <Typography sx={{ color: "#0f172a", fontWeight: 900, fontSize: "1.75rem", lineHeight: 1 }}>
                            ${pkg.price}
                          </Typography>
                          <Typography sx={{ color: "#94a3b8", fontSize: "0.9rem", fontWeight: 600, textDecoration: "line-through" }}>
                            ${pkg.originalPrice}
                          </Typography>
                        </Stack>
                      </Box>
                      <IconButton
                        sx={{
                          bgcolor: "#EF7722",
                          color: "white",
                          width: 48,
                          height: 48,
                          borderRadius: "14px",
                          "&:hover": {
                            bgcolor: "#d65a0a",
                            transform: "scale(1.05) rotate(-10deg)"
                          },
                          transition: "all 0.3s ease"
                        }}
                      >
                        <ArrowOutwardRounded />
                      </IconButton>
                    </Box>
                  </Stack>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default ExclusiveTravelPackages;
