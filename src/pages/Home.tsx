import React, { useState, useEffect, useCallback, useRef, memo } from "react";
import { Box, Typography, Container, Stack } from "@mui/material";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import FlightSearchBar from "../components/flights/FlightSearchBar";
import HotelSearchBar from "../components/hotels/HotelSearchBar";
import PopularDestinations from "../components/PopularDestinations";
import ExclusiveTravelPackages from "../components/ExclusiveTravelPackages";
import TopHotelDeals from "../components/TopHotelDeals";
import SpecialOffers from "../components/SpecialOffers";
import WhyChooseUs from "../components/WhyChooseUs";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/common/ScrollReveal";


/* ───────────────────────────── DUMMY DATA ───────────────────────────── */

/* ───────────────── TAG COLOUR MAPPING ───────────────── */

/* ───────────── HERO BACKGROUND IMAGES ───────────── */
const heroImages = [
  "/assets/common/herosection1.jpg",
  "/assets/common/herosection2.jpg",
  "/assets/common/herosection3.jpg",
  "/assets/common/herosection4.jpg",
  "/assets/common/flightsearch-2.jpg",
];

const SLIDE_DURATION = 10000;  // how long each image stays fully visible (ms)
const FADE_DURATION = 1800;   // CSS transition duration (ms)

/* ═══════════════════════════════ COMPONENT ═══════════════════════════════ */

const HeroParallaxBackground = ({ currentSlide }: { currentSlide: number }) => {
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 400, damping: 90 });
  const y = useTransform(smoothY, [0, 800], [0, 350]); // Increased power

  return (
    <Box
      sx={{
        position: "absolute",
        top: -150,
        bottom: -150,
        left: 0,
        right: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden"
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          y,
          willChange: "transform",
        }}
      >
        <AnimatePresence mode="popLayout">
          <motion.img
            key={heroImages[currentSlide]}
            src={heroImages[currentSlide]}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ 
              opacity: { duration: FADE_DURATION / 1000, ease: "easeInOut" },
              scale: { duration: SLIDE_DURATION / 1000, ease: "easeOut" } 
            }}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </AnimatePresence>
      </motion.div>
    </Box>
  );
};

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
          borderRadius: "0 0 10px 10px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          mb: 0,
        }}
      >
        {/* ── Slideshow background layer with Parallax ── */}
        <HeroParallaxBackground currentSlide={currentSlide} />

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
        <ScrollReveal animation="fade-in-up" sx={{ mt: -5, textAlign: "center", mb: 2, maxWidth: "1000px", position: "relative", zIndex: 2 }}>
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
        </ScrollReveal>

        <ScrollReveal
          animation="fade-in-up"
          delay={0.2}
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            position: "relative",
            zIndex: 2,
          }}
        >
          {searchType === 'hotels' ? <HotelSearchBar /> : <FlightSearchBar />}
        </ScrollReveal>
      </Box>

      <MemoizedPopularDestinations />
      <MemoizedExclusiveTravelPackages />
      <MemoizedTopHotelDeals />
      <MemoizedSpecialOffers />
      <MemoizedWhyChooseUs />

      {/* ─── Footer Section ─── */}
      <Box sx={{ py: 6, bgcolor: "#0f172a", color: "white" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "2fr 1fr 1fr 1fr" },
              gap: 4,
              mb: 6,
            }}
          >
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 900, mb: 3, letterSpacing: "-0.02em" }}>
                SkyHub
              </Typography>
              <Typography sx={{ color: "#94a3b8", maxWidth: "300px", mb: 3, lineHeight: 1.7 }}>
                The world's leading premium travel booking platform. Making global travel accessible to
                everyone through innovation and expert service.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Product
              </Typography>
              <Stack spacing={1.5}>
                {[
                  { label: "Flights", path: "/" },
                  { label: "Hotels", path: "/hotels" },
                  { label: "Activities", path: "/activities" },
                  { label: "Check Booking", path: "/check-booking" },
                ].map((item) => (
                  <Typography
                    key={item.label}
                    onClick={() => { navigate(item.path); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    sx={{ color: "#94a3b8", cursor: "pointer", transition: 'all 0.2s', "&:hover": { color: "white", transform: 'translateX(5px)' } }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Company
              </Typography>
              <Stack spacing={1.5}>
                {[
                  { label: "About Us", path: "/about" },
                  { label: "Careers", path: "/careers" },
                  { label: "Press", path: "/press" },
                  { label: "Blog", path: "/blog" },
                ].map((item) => (
                  <Typography
                    key={item.label}
                    onClick={() => { navigate(item.path); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    sx={{ color: "#94a3b8", cursor: "pointer", transition: 'all 0.2s', "&:hover": { color: "white", transform: 'translateX(5px)' } }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Support
              </Typography>
              <Stack spacing={1.5}>
                {[
                  { label: "Help Center", path: "/help" },
                  { label: "Terms of Service", path: "/terms" },
                  { label: "Privacy Policy", path: "/privacy" },
                  { label: "Contact", path: "/contact" },
                ].map((item) => (
                  <Typography
                    key={item.label}
                    onClick={() => { navigate(item.path); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    sx={{ color: "#94a3b8", cursor: "pointer", transition: 'all 0.2s', "&:hover": { color: "white", transform: 'translateX(5px)' } }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </Box>

          <Box sx={{ pt: 4, borderTop: "1px solid rgba(255,255,255,0.05)", textAlign: "center" }}>
            <Typography sx={{ color: "#475569", fontSize: "0.95rem", fontWeight: 500 }}>
              © 2026 SkyHub Software Solutions. All rights reserved. Built for the modern traveler.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
};

const MemoizedPopularDestinations = memo(PopularDestinations);
const MemoizedExclusiveTravelPackages = memo(ExclusiveTravelPackages);
const MemoizedTopHotelDeals = memo(TopHotelDeals);
const MemoizedSpecialOffers = memo(SpecialOffers);
const MemoizedWhyChooseUs = memo(WhyChooseUs);

export default Home;