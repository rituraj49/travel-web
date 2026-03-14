import { useState, useEffect, useCallback } from "react";
import { Box, Typography, Container, Stack, Chip, Button } from "@mui/material";
import {
  FlightTakeoffRounded,
  HotelRounded,
  StarRounded,
  LocalOfferRounded,
  ArrowForwardRounded,
  AccessTimeRounded,
  LuggageRounded,
  LocationOnRounded,
  BeachAccessRounded,
  RedeemRounded,
  TravelExploreRounded,
  PriceCheckRounded,
  PublicRounded,
  SupportAgentRounded,
} from "@mui/icons-material";
import FlightSearchBar from "../components/flights/FlightSearchBar";
import HotelSearchBar from "../components/hotels/HotelSearchBar";
import PopularDestinations from "../components/PopularDestinations";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

/* ───────────────────────────── DUMMY DATA ───────────────────────────── */

const packages = [
  {
    id: 1,
    title: "Romantic Paris Getaway",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    from: "New York (JFK)",
    to: "Paris (CDG)",
    hotel: "Le Grand Hôtel Paris",
    nights: 5,
    price: 1_299,
    originalPrice: 1_899,
    tag: "Best Seller",
    includes: ["Round-trip flight", "5-star hotel", "Airport transfer", "Breakfast"],
  },
  {
    id: 2,
    title: "Dubai Luxury Escape",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    from: "London (LHR)",
    to: "Dubai (DXB)",
    hotel: "Atlantis The Royal",
    nights: 4,
    price: 1_549,
    originalPrice: 2_199,
    tag: "Premium",
    includes: ["Direct flight", "5-star resort", "Desert safari", "City tour"],
  },
  {
    id: 3,
    title: "Bali Tropical Paradise",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    from: "Singapore (SIN)",
    to: "Bali (DPS)",
    hotel: "The Mulia Resort",
    nights: 7,
    price: 989,
    originalPrice: 1_450,
    tag: "Most Popular",
    includes: ["Return flight", "Beach villa", "Spa package", "Snorkeling tour"],
  },
  {
    id: 4,
    title: "Tokyo Cultural Journey",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
    from: "Los Angeles (LAX)",
    to: "Tokyo (NRT)",
    hotel: "Aman Tokyo",
    nights: 6,
    price: 1_799,
    originalPrice: 2_500,
    tag: "New",
    includes: ["Non-stop flight", "Luxury hotel", "Rail pass", "Temple tour"],
  },
];

const hotels = [
  {
    id: 1,
    name: "Four Seasons Resort Maldives",
    location: "Baa Atoll, Maldives",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    stars: 5,
    rating: 9.7,
    reviews: 4_156,
    pricePerNight: 890,
    originalPrice: 1_200,
    amenities: ["Butler service", "Helipad", "9 restaurants", "Private beach"],
    tag: "Iconic",
  },
];

const offers = [
  {
    id: 1,
    title: "Early Summer Sale",
    subtitle: "Book flights before April 30 and save big on summer destinations",
    discount: "Up to 35% OFF",
    code: "SUMMER35",
    gradient: "linear-gradient(135deg, #FF6B6B 0%, #EE5253 100%)",
    validUntil: "April 30, 2026",
    iconType: "summer",
  },
  {
    id: 2,
    title: "Hotel + Flight Bundle",
    subtitle: "Combine your flight and hotel booking for exclusive package pricing",
    discount: "Save ₹12,000",
    code: "BUNDLE12K",
    gradient: "linear-gradient(135deg, #4834D4 0%, #686DE0 100%)",
    validUntil: "March 31, 2026",
    iconType: "bundle",
  },
  {
    id: 3,
    title: "First Booking Reward",
    subtitle: "New to SkyHub? Get an instant discount on your very first booking",
    discount: "Flat 20% OFF",
    code: "WELCOME20",
    gradient: "linear-gradient(135deg, #6AB04C 0%, #BADB33 100%)",
    validUntil: "Ongoing",
    iconType: "welcome",
  },
];

/* ───────────────── TAG COLOUR MAPPING ───────────────── */
const tagColor: Record<string, { bg: string; color: string }> = {
  "Best Seller": { bg: "#fef3c7", color: "#92400e" },
  Premium: { bg: "#ede9fe", color: "#5b21b6" },
  "Most Popular": { bg: "#dcfce7", color: "#166534" },
  New: { bg: "#dbeafe", color: "#1e40af" },
  "Luxury Pick": { bg: "#fce4ec", color: "#880e4f" },
  "Guest Favourite": { bg: "#fff3e0", color: "#e65100" },
  "Value Pick": { bg: "#e0f2f1", color: "#00695c" },
  Iconic: { bg: "#f3e5f5", color: "#6a1b9a" },
};

/* ───────────── HERO BACKGROUND IMAGES ───────────── */
const heroImages = [
  "/assets/common/herosection1.jpg",
  "/assets/common/herosection2.jpg",
  "/assets/common/herosection3.jpg",
  "/assets/common/herosection4.jpg",
  "/assets/common/flightsearch-2.jpg",
];

const SLIDE_DURATION = 10000;  // how long each image stays fully visible (ms)
const FADE_DURATION  = 1800;   // CSS transition duration (ms)

/* ═══════════════════════════════ COMPONENT ═══════════════════════════════ */

const Home = ({ searchType = 'flights' }: { searchType?: string }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  /* ── hero slideshow state ── */
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <>
      {/* ─── Hero Section ─── */}
      <Box
        sx={{
          minHeight: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2.5, md: 5 },
          pt: { xs: 12, md: 14 },
          pb: { xs: 3, md: 4 },
          position: "relative",
          overflow: "hidden",
          borderRadius: "0 0 40px 40px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          mb: 0,
        }}
      >
        {/* ── Slideshow background layer ── */}
        {heroImages.map((src, idx) => (
          <Box
            key={src}
            component="img"
            src={src}
            alt=""
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              opacity: idx === currentSlide ? 1 : 0,
              transition: `opacity ${FADE_DURATION}ms ease-in-out`,
              zIndex: 0,
              pointerEvents: "none",
              willChange: "opacity",
              // subtle slow zoom while visible
              transform: idx === currentSlide ? "scale(1.05)" : "scale(1)",
              transitionProperty: "opacity, transform",
              transitionDuration: `${FADE_DURATION}ms, ${SLIDE_DURATION}ms`,
              transitionTimingFunction: "ease-in-out, ease-out",
            }}
          />
        ))}

        {/* ── Dark overlay for readability ── */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 100%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* ── Foreground content (text + search bar) ── */}
        <Box className="fade-in-up" sx={{ textAlign: "center", mb: 2, maxWidth: "1000px", position: "relative", zIndex: 2 }}>
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2rem", sm: "2.8rem", md: "3.5rem" },
              color: "white",
              mb: 1.5,
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              textShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            {t("headerHome")}
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: "rgba(255,255,255,0.95)",
              maxWidth: "700px",
              mx: "auto",
              fontWeight: 500,
              fontSize: { xs: "0.95rem", md: "1.15rem" },
              lineHeight: 1.5,
              mb: 0,
            }}
          >
            Discover the world's most beautiful destinations with exclusive flight deals and seamless
            booking.
          </Typography>
        </Box>

        <Box
          className="fade-in-up"
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            animationDelay: "0.2s",
            opacity: 0,
            animationFillMode: "forwards",
            position: "relative",
            zIndex: 2,
          }}
        >
          {searchType === 'hotels' ? <HotelSearchBar /> : <FlightSearchBar />}
        </Box>
      </Box>

      {/* ─── Popular Destinations ─── */}
      <Box sx={{ pt: 3, pb: 1 }}>
        <PopularDestinations />
      </Box>

      {/* ═══════════════ EXCLUSIVE TRAVEL PACKAGES ═══════════════ */}
      <Box sx={{ py: { xs: 4, md: 6 }, bgcolor: "#f8fafc" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 3, md: 4 } }}>
            <Chip
              icon={<LuggageRounded sx={{ fontSize: 16 }} />}
              label="Curated Packages"
              sx={{
                mb: 0.5,
                fontWeight: 700,
                fontSize: "0.78rem",
                bgcolor: "rgba(239,119,34,0.1)",
                color: "#c2610f",
                border: "1px solid rgba(239,119,34,0.25)",
              }}
            />
            <Typography
              variant="h3"
              sx={{ fontWeight: 800, color: "#0f172a", mb: 0.5, fontSize: { xs: "1.5rem", md: "1.8rem" } }}
            >
              Exclusive Travel Packages
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#64748b", maxWidth: "600px", mx: "auto", fontWeight: 400 }}
            >
              Flight + Hotel combos hand-picked by our travel experts at unbeatable prices.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            {packages.map((pkg) => {
              const discount = Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100);
              const colors = tagColor[pkg.tag] || { bg: "#e2e8f0", color: "#334155" };
              return (
                <Box
                  key={pkg.id}
                  sx={{
                    borderRadius: "16px",
                    overflow: "hidden",
                    bgcolor: "white",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                    },
                  }}
                >
                  {/* Image */}
                  <Box sx={{ position: "relative", height: 130, overflow: "hidden" }}>
                    <Box
                      component="img"
                      src={pkg.image}
                      alt={pkg.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                        "&:hover": { transform: "scale(1.08)" },
                      }}
                    />
                    <Chip
                      label={pkg.tag}
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        fontWeight: 700,
                        fontSize: "0.65rem",
                        bgcolor: colors.bg,
                        color: colors.color,
                      }}
                    />
                    <Chip
                      label={`${discount}% OFF`}
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        fontWeight: 800,
                        fontSize: "0.7rem",
                        bgcolor: "#ef4444",
                        color: "#fff",
                      }}
                    />
                  </Box>

                  {/* Content */}
                  <Box sx={{ p: 1.5, flex: 1, display: "flex", flexDirection: "column" }}>
                    <Typography sx={{ fontWeight: 800, fontSize: "0.92rem", color: "#0f172a", mb: 0.4 }}>
                      {pkg.title}
                    </Typography>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.4, mb: 0.3, color: "#64748b" }}>
                      <FlightTakeoffRounded sx={{ fontSize: 15 }} />
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {pkg.from} → {pkg.to}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.4, mb: 0.8, color: "#64748b" }}>
                      <HotelRounded sx={{ fontSize: 15 }} />
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {pkg.hotel} · {pkg.nights} nights
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.3, mb: 0.8 }}>
                      {pkg.includes.map((item) => (
                        <Chip
                          key={item}
                          label={item}
                          size="small"
                          sx={{
                            height: 22,
                            fontSize: "0.65rem",
                            fontWeight: 600,
                            bgcolor: "#f1f5f9",
                            color: "#475569",
                          }}
                        />
                      ))}
                    </Box>

                    <Box sx={{ mt: "auto", display: "flex", alignItems: "baseline", gap: 1 }}>
                      <Typography sx={{ fontWeight: 800, fontSize: "1.15rem", color: "#0f172a" }}>
                        ${pkg.price.toLocaleString()}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.85rem",
                          color: "#94a3b8",
                          textDecoration: "line-through",
                        }}
                      >
                        ${pkg.originalPrice.toLocaleString()}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#64748b" }}>
                        / person
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* ═══════════════ TOP HOTEL DEALS ═══════════════ */}
      <Box sx={{ py: { xs: 3, md: 4 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 2, md: 3 } }}>
            <Chip
              icon={<HotelRounded sx={{ fontSize: 16 }} />}
              label="Handpicked Hotels"
              sx={{
                mb: 0.5,
                fontWeight: 700,
                fontSize: "0.78rem",
                bgcolor: "rgba(59,130,246,0.1)",
                color: "#1d4ed8",
                border: "1px solid rgba(59,130,246,0.25)",
              }}
            />
            <Typography
              variant="h3"
              sx={{ fontWeight: 800, color: "#0f172a", mb: 0.5, fontSize: { xs: "1.5rem", md: "1.8rem" } }}
            >
              Top Hotel Deals
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#64748b", maxWidth: "600px", mx: "auto", fontWeight: 400 }}
            >
              Stay at the world's finest properties at prices you won't find anywhere else.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            {hotels.map((hotel) => {
              const discount = Math.round(
                ((hotel.originalPrice - hotel.pricePerNight) / hotel.originalPrice) * 100
              );
              const colors = tagColor[hotel.tag] || { bg: "#e2e8f0", color: "#334155" };
              return (
                <Box
                  key={hotel.id}
                  sx={{
                    borderRadius: "16px",
                    overflow: "hidden",
                    bgcolor: "white",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                    },
                  }}
                >
                  <Box sx={{ position: "relative", height: 130, overflow: "hidden" }}>
                    <Box
                      component="img"
                      src={hotel.image}
                      alt={hotel.name}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                        "&:hover": { transform: "scale(1.08)" },
                      }}
                    />
                    <Chip
                      label={hotel.tag}
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        fontWeight: 700,
                        fontSize: "0.65rem",
                        bgcolor: colors.bg,
                        color: colors.color,
                      }}
                    />
                    {/* Rating badge */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 8,
                        right: 8,
                        bgcolor: "rgba(15,23,42,0.82)",
                        backdropFilter: "blur(6px)",
                        borderRadius: "8px",
                        px: 1,
                        py: 0.3,
                        display: "flex",
                        alignItems: "center",
                        gap: 0.4,
                      }}
                    >
                      <StarRounded sx={{ fontSize: 15, color: "#facc15" }} />
                      <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: "0.8rem" }}>
                        {hotel.rating}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ p: 1.5, flex: 1, display: "flex", flexDirection: "column" }}>
                    {/* Stars */}
                    <Box sx={{ display: "flex", gap: 0.15, mb: 0.3 }}>
                      {Array.from({ length: hotel.stars }).map((_, i) => (
                        <StarRounded key={i} sx={{ fontSize: 14, color: "#f59e0b" }} />
                      ))}
                    </Box>

                    <Typography sx={{ fontWeight: 800, fontSize: "0.9rem", color: "#0f172a", mb: 0.2 }}>
                      {hotel.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#64748b", fontWeight: 500, mb: 0.8, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <LocationOnRounded sx={{ fontSize: 14 }} /> {hotel.location}
                    </Typography>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.3, mb: 0.8 }}>
                      {hotel.amenities.map((a) => (
                        <Chip
                          key={a}
                          label={a}
                          size="small"
                          sx={{
                            height: 22,
                            fontSize: "0.65rem",
                            fontWeight: 600,
                            bgcolor: "#f1f5f9",
                            color: "#475569",
                          }}
                        />
                      ))}
                    </Box>

                    <Box sx={{ mt: "auto" }}>
                      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mb: 0.3 }}>
                        <Typography sx={{ fontWeight: 800, fontSize: "1.1rem", color: "#0f172a" }}>
                          ${hotel.pricePerNight}
                        </Typography>
                        <Typography
                          sx={{ fontSize: "0.82rem", color: "#94a3b8", textDecoration: "line-through" }}
                        >
                          ${hotel.originalPrice}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#64748b" }}>
                          / night
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Chip
                          label={`${discount}% OFF`}
                          size="small"
                          sx={{
                            height: 20,
                            fontWeight: 800,
                            fontSize: "0.65rem",
                            bgcolor: "#dcfce7",
                            color: "#166534",
                          }}
                        />
                        <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                          {hotel.reviews.toLocaleString()} reviews
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* ═══════════════ SPECIAL OFFERS ═══════════════ */}
      <Box sx={{ py: { xs: 4, md: 6 }, bgcolor: "#f8fafc" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 3, md: 4 } }}>
            <Chip
              icon={<LocalOfferRounded sx={{ fontSize: 16 }} />}
              label="Limited Time"
              sx={{
                mb: 0.5,
                fontWeight: 700,
                fontSize: "0.78rem",
                bgcolor: "rgba(239,68,68,0.1)",
                color: "#dc2626",
                border: "1px solid rgba(239,68,68,0.25)",
              }}
            />
            <Typography
              variant="h3"
              sx={{ fontWeight: 800, color: "#0f172a", mb: 0.5, fontSize: { xs: "1.5rem", md: "1.8rem" } }}
            >
              Special Offers
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#64748b", maxWidth: "600px", mx: "auto", fontWeight: 400 }}
            >
              Grab these exclusive deals before they expire.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 2,
            }}
          >
            {offers.map((offer) => {
              const Icon = offer.iconType === 'summer' ? BeachAccessRounded : 
                           offer.iconType === 'bundle' ? TravelExploreRounded : 
                           RedeemRounded;
              
              return (
                <Box
                  key={offer.id}
                  sx={{
                    borderRadius: "24px",
                    overflow: "hidden",
                    bgcolor: "white",
                    border: "1px solid rgba(0,0,0,0.04)",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.04)",
                    transition: "all 0.4s cubic-bezier(.4,0,.2,1)",
                    cursor: "pointer",
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "0 40px 80px rgba(0,0,0,0.12)",
                    },
                  }}
                >
                  {/* Decorative header */}
                  <Box
                    sx={{
                      background: offer.gradient,
                      px: 3,
                      pt: 4,
                      pb: 3,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1 }}>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: '12px',
                          bgcolor: 'rgba(255,255,255,0.2)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          backdropFilter: 'blur(4px)',
                        }}
                      >
                        <Icon sx={{ fontSize: 24 }} />
                      </Box>
                      {/* Abstract decoration */}
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: 'rgba(255,255,255,0.1)',
                          position: 'absolute',
                          top: -20,
                          right: -20,
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{ fontWeight: 800, fontSize: "1.25rem", color: "#fff", mb: 0.8, lineHeight: 1.2 }}
                    >
                      {offer.title}
                    </Typography>
                    <Typography sx={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.92)", lineHeight: 1.4, maxWidth: '90%' }}>
                      {offer.subtitle}
                    </Typography>
                  </Box>

                  {/* Details */}
                  <Box sx={{ p: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
                      <Box>
                        <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#0f172a", letterSpacing: '-0.02em', mb: 0.5 }}>
                          {offer.discount}
                        </Typography>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                          <AccessTimeRounded sx={{ fontSize: 14, color: "var(--slate-400)" }} />
                          <Typography variant="caption" sx={{ color: "var(--slate-400)", fontWeight: 600 }}>
                            Ends {offer.validUntil}
                          </Typography>
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          px: 2,
                          py: 1,
                          borderRadius: '12px',
                          bgcolor: "#f8fafc",
                          color: "#334155",
                          border: "2px dashed #e2e8f0",
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center'
                        }}
                      >
                        <Typography sx={{ fontSize: '0.6rem', fontWeight: 800, opacity: 0.5, textTransform: 'uppercase', mb: 0.2 }}>
                          Code
                        </Typography>
                        <Typography sx={{ fontWeight: 800, fontSize: "0.95rem", letterSpacing: "0.05em" }}>
                          {offer.code}
                        </Typography>
                      </Box>
                    </Box>

                    <Button
                      fullWidth
                      variant="contained"
                      disableElevation
                      endIcon={<ArrowForwardRounded />}
                      sx={{
                        borderRadius: "14px",
                        textTransform: "none",
                        fontWeight: 700,
                        py: 1.4,
                        bgcolor: "var(--primary)",
                        color: "#fff",
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 12px rgba(239, 119, 34, 0.2)',
                        "&:hover": {
                          bgcolor: "var(--primary-dark)",
                          transform: "translateY(-2px)",
                          boxShadow: '0 8px 20px rgba(239, 119, 34, 0.4)',
                        },
                        "&:active": {
                          transform: "translateY(0)",
                        }
                      }}
                    >
                      Claim This Deal
                    </Button>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* ─── Why Choose Us Section ─── */}
      <Box sx={{ py: { xs: 3, md: 4 }, bgcolor: "white" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Typography
              variant="h3"
              sx={{ fontWeight: 800, color: "#0f172a", mb: 0.5, fontSize: { xs: "1.5rem", md: "1.8rem" } }}
            >
              Why Choose SkyHub?
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#64748b", maxWidth: "600px", mx: "auto", fontWeight: 400 }}
            >
              We provide the most seamless and rewarding travel experience in the industry.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 2,
            }}
          >
            {[
              {
                title: "Best Price Guarantee",
                desc: "Find a lower price elsewhere and we will match it, no questions asked.",
                icon: <PriceCheckRounded sx={{ fontSize: 40, color: 'var(--primary)' }} />,
              },
              {
                title: "Global Destination Coverage",
                desc: "Access to over 5,000 cities and 500 airlines worldwide.",
                icon: <PublicRounded sx={{ fontSize: 40, color: 'var(--primary)' }} />,
              },
              {
                title: "24/7 Premium Support",
                desc: "Our dedicated travel experts are always here to help you anywhere, anytime.",
                icon: <SupportAgentRounded sx={{ fontSize: 40, color: 'var(--primary)' }} />,
              },
            ].map((feature, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 4,
                  bgcolor: "white",
                  borderRadius: "24px",
                  border: "1px solid rgba(0,0,0,0.03)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 30px 60px rgba(0,0,0,0.08)",
                  },
                }}
              >
                <Box sx={{ mb: 3 }}>{feature.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, color: "#0f172a" }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748b", lineHeight: 1.7, fontSize: '0.95rem' }}>
                  {feature.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ─── Footer Section ─── */}
      <Box sx={{ py: 4, bgcolor: "#0f172a", color: "white" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "2fr 1fr 1fr 1fr" },
              gap: 3,
              mb: 4,
            }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
                SkyHub
              </Typography>
              <Typography sx={{ color: "#94a3b8", maxWidth: "300px", mb: 2 }}>
                The world's leading premium travel booking platform. Making global travel accessible to
                everyone.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Product
              </Typography>
              <Stack spacing={1}>
                {[
                  { label: "Flights", path: "/" },
                  { label: "Hotels", path: "/hotels" },
                  { label: "Activities", path: "/activities" },
                  { label: "Check Booking", path: "/check-booking" },
                ].map((item) => (
                  <Typography
                    key={item.label}
                    onClick={() => { navigate(item.path); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    sx={{ color: "#94a3b8", cursor: "pointer", transition: 'color 0.2s', "&:hover": { color: "white" } }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Company
              </Typography>
              <Stack spacing={1}>
                {[
                  { label: "About Us", path: "/about" },
                  { label: "Careers", path: "/careers" },
                  { label: "Press", path: "/press" },
                  { label: "Blog", path: "/blog" },
                ].map((item) => (
                  <Typography
                    key={item.label}
                    onClick={() => { navigate(item.path); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    sx={{ color: "#94a3b8", cursor: "pointer", transition: 'color 0.2s', "&:hover": { color: "white" } }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Support
              </Typography>
              <Stack spacing={1}>
                {[
                  { label: "Help Center", path: "/help" },
                  { label: "Terms of Service", path: "/terms" },
                  { label: "Privacy Policy", path: "/privacy" },
                  { label: "Contact", path: "/contact" },
                ].map((item) => (
                  <Typography
                    key={item.label}
                    onClick={() => { navigate(item.path); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    sx={{ color: "#94a3b8", cursor: "pointer", transition: 'color 0.2s', "&:hover": { color: "white" } }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </Box>

          <Box sx={{ pt: 3, borderTop: "1px solid #1e293b", textAlign: "center" }}>
            <Typography sx={{ color: "#475569", fontSize: "0.9rem" }}>
              © 2026 SkyHub Software Solutions. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
};
export default Home;