import React, { useRef, useCallback, useState, useEffect } from "react";
import { Box, Typography, Container, Stack, keyframes, useTheme, alpha } from "@mui/material";
import {
  PriceCheckRounded,
  PublicRounded,
  SupportAgentRounded,
  VerifiedRounded,
  ArrowForwardRounded,
  StarRounded,
  FlightTakeoffRounded,
  Groups3Rounded,
  WorkspacePremiumRounded,
  LuggageRounded,
  TravelExploreRounded,
} from "@mui/icons-material";

/* ─── Animations ─── */
const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-14px); }
`;
const floatReverse = keyframes`
  0%, 100% { transform: translateY(0px) rotate(6deg); }
  50% { transform: translateY(10px) rotate(6deg); }
`;
const pulse = keyframes`
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
`;
const slideInUp = keyframes`
  from { opacity: 0; transform: translateY(44px); }
  to { opacity: 1; transform: translateY(0); }
`;
const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;
const marquee = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

/* ─── Unsplash Image Library ─── */
const img = {
  hero: "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=1000&q=80&auto=format",
  heroFloat: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=500&q=80&auto=format",
  heroFloat2: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80&auto=format",
  pricing: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80&auto=format",
  pricingThumb: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=300&q=80&auto=format",
  support: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80&auto=format",
  supportThumb: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80&auto=format",
  trust: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=900&q=80&auto=format",
  // Marquee destinations
  dest1: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80&auto=format", // Paris
  dest2: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80&auto=format", // Bali
  dest3: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&q=80&auto=format", // Santorini
  dest4: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80&auto=format", // Japan
  dest5: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80&auto=format", // Dubai
  dest6: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=400&q=80&auto=format", // Maldives
  dest7: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=400&q=80&auto=format", // NYC
  dest8: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400&q=80&auto=format", // Sydney
  // Avatars
  av1: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  av2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
  av3: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
  av4: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
  av5: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=80",
  // Mosaic
  mos1: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&q=80",
  mos2: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=300&q=80",
  mos3: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=300&q=80",
  mos4: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300&q=80",
};

const destinations = [
  { img: img.dest1, name: "Paris", tag: "FROM $299" },
  { img: img.dest2, name: "Bali", tag: "FROM $449" },
  { img: img.dest3, name: "Santorini", tag: "FROM $379" },
  { img: img.dest4, name: "Tokyo", tag: "FROM $529" },
  { img: img.dest5, name: "Dubai", tag: "FROM $349" },
  { img: img.dest6, name: "Maldives", tag: "FROM $599" },
  { img: img.dest7, name: "New York", tag: "FROM $199" },
  { img: img.dest8, name: "Sydney", tag: "FROM $489" },
];

const stats = [
  { icon: <FlightTakeoffRounded />, count: 5000, decimals: 0, suffix: "+", label: "Cities Worldwide" },
  { icon: <Groups3Rounded />, count: 2, decimals: 0, suffix: "M+", label: "Happy Travelers" },
  { icon: <StarRounded />, count: 4.9, decimals: 1, suffix: "", label: "Average Rating" },
  { icon: <WorkspacePremiumRounded />, count: 500, decimals: 0, suffix: "+", label: "Airline Partners" },
];

const AnimatedNumber = ({ end, decimals, suffix }: { end: number; decimals: number; suffix: string }) => {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const duration = 2000;
          const startTime = performance.now();
          const step = (currentTime: number) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setValue(easeOutQuart * end);
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setValue(end);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {decimals === 0 ? Math.floor(value).toLocaleString() : value.toFixed(decimals)}
      {suffix}
    </span>
  );
};

/* ═══════════════════════════════════════════════
   Component
   ═══════════════════════════════════════════════ */
const WhyChooseUs: React.FC = () => {
  const theme = useTheme();
  const sectionRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!sectionRef.current || !glowRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      glowRef.current.style.background = `radial-gradient(750px circle at ${x}px ${y}px, ${alpha(theme.palette.primary.main, 0.25)}, ${alpha(theme.palette.secondary.main, 0.15)} 40%, transparent 70%)`;
    },
    [theme]
  );
  const handleMouseLeave = useCallback(() => {
    if (glowRef.current) glowRef.current.style.background = "transparent";
  }, []);

  return (
    <Box
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      sx={{
        py: { xs: 10, md: 16 },
        bgcolor: "#E8ECF1",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Cursor glow */}
      <Box
        ref={glowRef}
        sx={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", transition: "background 0.12s ease" }}
      />
      {/* Grid Texture */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15, 23, 42, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      {/* Floating shapes */}
      <Box sx={{ position: "absolute", top: "6%", right: "4%", width: 200, height: 200, borderRadius: "50%", border: "2px solid rgba(14,165,233,0.12)", animation: `${float} 8s ease-in-out infinite`, zIndex: 0, pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", bottom: "8%", left: "3%", width: 130, height: 130, borderRadius: "32px", border: "2px solid rgba(239,119,34,0.1)", transform: "rotate(45deg)", animation: `${float} 10s ease-in-out infinite 2s`, zIndex: 0, pointerEvents: "none" }} />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>

        {/* ════════════ HEADER ════════════ */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "7fr 5fr" },
            gap: { xs: 4, md: 6 },
            mb: { xs: 6, md: 10 },
            alignItems: "end",
          }}
        >
          <Box sx={{ animation: `${slideInUp} 0.8s ease forwards` }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 2.5,
                py: 1,
                borderRadius: "100px",
                bgcolor: "rgba(255,255,255,0.65)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(0,0,0,0.06)",
                mb: 4,
              }}
            >
              <VerifiedRounded sx={{ fontSize: 18, color: "#0EA5E9" }} />
              <Typography variant="overline" sx={{ fontWeight: 800, color: "#111827", letterSpacing: "0.15em", fontSize: "0.72rem", lineHeight: 1 }}>
                WHY TRAVELERS CHOOSE SKYHUB
              </Typography>
            </Box>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                color: "#0F172A",
                fontSize: { xs: "2.6rem", sm: "3.5rem", md: "4.5rem", lg: "5.2rem" },
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
                mb: 3,
                fontFamily: "'Inter', sans-serif",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Box>
                Travel{" "}
                <Box
                  component="span"
                  sx={{
                    display: "inline-block",
                    bgcolor: "#0EA5E9",
                    color: "#FFF",
                    px: { xs: 2, md: 3 },
                    py: { xs: 0, md: 0.5 },
                    borderRadius: { xs: "16px", md: "24px" },
                    transform: "rotate(-3deg) translateY(-8px)",
                    boxShadow: "0 16px 40px rgba(14,165,233,0.35)",
                    mx: { xs: 0.5, md: 1 },
                  }}
                >
                  smarter
                </Box>
                ,
              </Box>
              <Box
                component="span"
                sx={{
                  color: "transparent",
                  WebkitTextStroke: { xs: "1.5px #0F172A", md: "3px #0F172A" },
                  mt: { xs: 1, md: 2 },
                  display: "inline-block",
                }}
              >
                not harder.
              </Box>
            </Typography>
          </Box>

          <Box sx={{ animation: `${slideInUp} 0.8s ease 0.2s forwards`, opacity: 0, animationFillMode: "forwards", pb: { lg: 2 } }}>
            <Typography variant="body1" sx={{ color: "#374151", fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.7, maxWidth: 480 }}>
              We combine cutting-edge technology with personalized service to make every journey effortless — from search to landing.
            </Typography>
            {/* Trust strip with avatars */}
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 3 }}>
              <Stack direction="row" sx={{ ml: -0.5 }}>
                {[img.av1, img.av2, img.av3, img.av4, img.av5].map((src, i) => (
                  <Box key={i} component="img" src={src} alt="" sx={{ width: 36, height: 36, borderRadius: "50%", border: "2.5px solid #E8ECF1", objectFit: "cover", ml: i === 0 ? 0 : -1.2, position: "relative", zIndex: 5 - i }} />
                ))}
              </Stack>
              <Box>
                <Stack direction="row" alignItems="center" spacing={0.3}>
                  {[...Array(5)].map((_, i) => (
                    <StarRounded key={i} sx={{ fontSize: 16, color: "#F59E0B" }} />
                  ))}
                  <Typography sx={{ fontWeight: 800, fontSize: "0.85rem", color: "#1E293B", ml: 0.5 }}>4.9</Typography>
                </Stack>
                <Typography sx={{ fontSize: "0.78rem", color: "#6B7280", fontWeight: 500, mt: -0.2 }}>from 12,000+ reviews</Typography>
              </Box>
            </Stack>
          </Box>
        </Box>

        {/* ════════════ INFINITE MARQUEE DESTINATION STRIP ════════════ */}
        <Box
          sx={{
            mb: { xs: 5, md: 7 },
            overflow: "hidden",
            borderRadius: "20px",
            position: "relative",
            animation: `${scaleIn} 0.8s ease 0.15s forwards`,
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          <Box
            sx={{
              display: "flex",
              width: "max-content",
              animation: `${marquee} 40s linear infinite`,
              "&:hover": { animationPlayState: "paused" },
            }}
          >
            {/* Double the items for seamless loop */}
            {[...destinations, ...destinations].map((dest, i) => (
              <Box
                key={i}
                sx={{
                  position: "relative",
                  width: { xs: 180, md: 240 },
                  height: { xs: 110, md: 140 },
                  mx: 0.8,
                  borderRadius: "16px",
                  overflow: "hidden",
                  flexShrink: 0,
                  cursor: "pointer",
                  transition: "transform 0.4s ease",
                  "&:hover": { transform: "scale(1.04)" },
                  "&:hover .dest-overlay": { opacity: 1 },
                }}
              >
                <Box component="img" src={dest.img} alt={dest.name} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                {/* Dark overlay */}
                <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }} />
                {/* Hover overlay */}
                <Box className="dest-overlay" sx={{ position: "absolute", inset: 0, bgcolor: "rgba(14,165,233,0.25)", opacity: 0, transition: "opacity 0.3s ease" }} />
                {/* Text */}
                <Box sx={{ position: "absolute", bottom: 10, left: 12, right: 12 }}>
                  <Typography sx={{ color: "#FFF", fontWeight: 800, fontSize: "0.9rem", lineHeight: 1.2 }}>{dest.name}</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.7)", fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.06em", fontFamily: "'JetBrains Mono',monospace" }}>{dest.tag}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* ════════════ BENTO GRID ════════════ */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(12, 1fr)" },
            gridTemplateRows: { md: "auto auto" },
            gap: { xs: 3, md: 3.5 },
          }}
        >
          {/* ── CARD 1: Global Connectivity (Large – dark overlay, image-dominant) ── */}
          <Box
            sx={{
              gridColumn: { xs: "span 1", md: "span 7" },
              gridRow: { md: "span 2" },
              borderRadius: "28px",
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              minHeight: { xs: 440, md: 640 },
              transition: "all 0.55s cubic-bezier(0.2,1,0.2,1)",
              boxShadow: "0 12px 44px rgba(0,0,0,0.14)",
              animation: `${slideInUp} 0.8s ease 0.1s forwards`,
              opacity: 0,
              animationFillMode: "forwards",
              "&:hover": {
                boxShadow: "0 30px 80px rgba(0,0,0,0.22)",
                transform: "translateY(-8px)",
                "& .card-img-bg": { transform: "scale(1.06)" },
                "& .card-number": { opacity: 0.78 },
                "& .accent-strip": { width: "100%" },
                "& .card-arrow": { bgcolor: "#FFF", color: "#111827", transform: "rotate(-45deg)" },
                "& .float-img": { transform: "translateY(-50%) scale(1.04)" },
                "& .float-img-2": { transform: "rotate(6deg) scale(1.06)" },
              },
            }}
          >
            {/* Accent strip */}
            <Box className="accent-strip" sx={{ position: "absolute", top: 0, left: 0, width: "40%", height: 4, bgcolor: "#0EA5E9", borderRadius: "0 0 4px 0", transition: "width 0.6s cubic-bezier(0.2,1,0.2,1)", zIndex: 5 }} />

            {/* Full BG image */}
            <Box className="card-img-bg" sx={{ position: "absolute", inset: 0, backgroundImage: `url(${img.hero})`, backgroundSize: "cover", backgroundPosition: "center", transition: "transform 0.7s cubic-bezier(0.2,1,0.2,1)", zIndex: 0 }} />
            {/* Dark bottom overlay */}
            <Box sx={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", background: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.03) 25%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.85) 100%)" }} />

            {/* Number watermark */}
            <Typography className="card-number" sx={{ position: "absolute", top: 16, right: 24, fontSize: { xs: "8rem", md: "13rem" }, fontWeight: 900, color: "#FFF", opacity: 0.3, lineHeight: 1, transition: "all 0.6s ease", zIndex: 2, userSelect: "none", letterSpacing: "-0.05em" }}>01</Typography>

            {/* Content */}
            <Box sx={{ position: "relative", zIndex: 3, display: "flex", flexDirection: "column", height: "100%", p: { xs: 4, md: 5 }, justifyContent: "space-between" }}>
              {/* Top */}
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box sx={{ width: 72, height: 72, borderRadius: "22px", bgcolor: "rgba(255,255,255,0.15)", backdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF", border: "1px solid rgba(255,255,255,0.2)", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
                  <PublicRounded sx={{ fontSize: 36 }} />
                </Box>
                <Box className="card-arrow" sx={{ width: 48, height: 48, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.25)", bgcolor: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF", transition: "all 0.4s cubic-bezier(0.2,1,0.2,1)" }}>
                  <ArrowForwardRounded sx={{ fontSize: 24 }} />
                </Box>
              </Stack>

              {/* Floating images – stacked travel photos */}
              <Box className="float-img" sx={{ position: "absolute", right: { xs: 16, md: 32 }, top: "38%", transform: "translateY(-50%)", width: { xs: 120, md: 170 }, height: { xs: 120, md: 170 }, borderRadius: "22px", overflow: "hidden", border: "3px solid rgba(255,255,255,0.35)", boxShadow: "0 20px 50px rgba(0,0,0,0.3)", animation: `${float} 6s ease-in-out infinite`, transition: "transform 0.5s ease", zIndex: 4 }}>
                <Box component="img" src={img.heroFloat} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <Box sx={{ position: "absolute", bottom: 8, left: 8, px: 1.2, py: 0.4, borderRadius: "8px", bgcolor: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#10B981", animation: `${pulse} 2s infinite` }} />
                  <Typography sx={{ fontSize: "0.6rem", fontWeight: 700, color: "#FFF", letterSpacing: "0.04em" }}>LIVE ROUTES</Typography>
                </Box>
              </Box>
              {/* Second floating image – tilted behind */}
              <Box className="float-img-2" sx={{ position: "absolute", right: { xs: 50, md: 100 }, top: "26%", transform: "rotate(6deg)", width: { xs: 80, md: 110 }, height: { xs: 100, md: 130 }, borderRadius: "18px", overflow: "hidden", border: "3px solid rgba(255,255,255,0.25)", boxShadow: "0 14px 40px rgba(0,0,0,0.25)", animation: `${floatReverse} 8s ease-in-out infinite`, transition: "transform 0.5s ease", zIndex: 3 }}>
                <Box component="img" src={img.heroFloat2} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </Box>

              {/* Route pills */}
              <Stack direction="row" spacing={1.5} sx={{ mt: "auto", mb: 3, flexWrap: "wrap", gap: 1 }}>
                {[
                  { from: "NYC", to: "LON", flag: "🇺🇸 → 🇬🇧" },
                  { from: "TOK", to: "PAR", flag: "🇯🇵 → 🇫🇷" },
                  { from: "DXB", to: "SYD", flag: "🇦🇪 → 🇦🇺" },
                ].map((route, i) => (
                  <Box key={i} sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 2, py: 0.8, borderRadius: "14px", bgcolor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", backdropFilter: "blur(12px)" }}>
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#FFF", fontFamily: "'JetBrains Mono','SF Mono',monospace" }}>{route.from}</Typography>
                    <ArrowForwardRounded sx={{ fontSize: 12, color: "#7DD3FC" }} />
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#FFF", fontFamily: "'JetBrains Mono','SF Mono',monospace" }}>{route.to}</Typography>
                    <Typography sx={{ fontSize: "0.7rem" }}>{route.flag}</Typography>
                  </Box>
                ))}
              </Stack>

              {/* Text */}
              <Box>
                <Typography variant="h3" sx={{ fontWeight: 900, color: "#FFF", mb: 1.5, fontSize: { xs: "1.8rem", md: "2.5rem" }, letterSpacing: "-0.035em", lineHeight: 1.1 }}>
                  Global Connectivity
                </Typography>
                <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.8)", fontSize: "1.08rem", maxWidth: 420, lineHeight: 1.65 }}>
                  Access over 5,000 cities and 500 airlines worldwide with zero friction. Your world, beautifully connected.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* ── CARD 2: Best Price Guarantee ── */}
          <Box
            sx={{
              gridColumn: { xs: "span 1", md: "span 5" },
              borderRadius: "28px",
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              minHeight: { xs: 360, md: 306 },
              transition: "all 0.55s cubic-bezier(0.2,1,0.2,1)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              animation: `${slideInUp} 0.8s ease 0.25s forwards`,
              opacity: 0,
              animationFillMode: "forwards",
              "&:hover": {
                boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
                transform: "translateY(-8px)",
                "& .card-img-bg": { transform: "scale(1.06)" },
                "& .card-number": { opacity: 0.45 },
                "& .accent-strip": { width: "100%" },
                "& .card-arrow": { bgcolor: "#111827", color: "#FFF", transform: "rotate(-45deg)" },
                "& .thumb-img": { transform: "rotate(-3deg) scale(1.06)" },
              },
            }}
          >
            <Box className="accent-strip" sx={{ position: "absolute", top: 0, left: 0, width: "35%", height: 4, bgcolor: "#F59E0B", borderRadius: "0 0 4px 0", transition: "width 0.6s cubic-bezier(0.2,1,0.2,1)", zIndex: 5 }} />
            {/* BG Image */}
            <Box className="card-img-bg" sx={{ position: "absolute", inset: 0, backgroundImage: `url(${img.pricing})`, backgroundSize: "cover", backgroundPosition: "center", transition: "transform 0.7s cubic-bezier(0.2,1,0.2,1)", zIndex: 0 }} />
            <Box sx={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", background: "linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.75) 45%, rgba(255,255,255,0.15) 75%, transparent 100%)" }} />
            <Typography className="card-number" sx={{ position: "absolute", top: 8, right: 18, fontSize: { xs: "6rem", md: "8rem" }, fontWeight: 900, color: "#F59E0B", opacity: 0.3, lineHeight: 1, transition: "all 0.6s ease", zIndex: 2, userSelect: "none", letterSpacing: "-0.05em" }}>02</Typography>

            {/* Thumbnail image – tilted polaroid style */}
            <Box className="thumb-img" sx={{ position: "absolute", bottom: { xs: 14, md: 20 }, right: { xs: 14, md: 24 }, width: { xs: 90, md: 110 }, height: { xs: 90, md: 110 }, borderRadius: "16px", overflow: "hidden", border: "3px solid rgba(255,255,255,0.7)", boxShadow: "0 10px 30px rgba(0,0,0,0.15)", transform: "rotate(-3deg)", transition: "transform 0.5s ease", zIndex: 4 }}>
              <Box component="img" src={img.pricingThumb} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </Box>

            <Box sx={{ position: "relative", zIndex: 3, display: "flex", flexDirection: "column", height: "100%", p: { xs: 3.5, md: 4 }, justifyContent: "space-between" }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
                <Box sx={{ width: 62, height: 62, borderRadius: "20px", bgcolor: "rgba(245,158,11,0.15)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#D97706", border: "1px solid rgba(245,158,11,0.2)" }}>
                  <PriceCheckRounded sx={{ fontSize: 30 }} />
                </Box>
                <Box className="card-arrow" sx={{ width: 44, height: 44, borderRadius: "50%", border: "1.5px solid rgba(0,0,0,0.08)", bgcolor: "rgba(255,255,255,0.55)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF", transition: "all 0.4s cubic-bezier(0.2,1,0.2,1)" }}>
                  <ArrowForwardRounded sx={{ fontSize: 20 }} />
                </Box>
              </Stack>
              <Box sx={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: 0.7, px: 1.5, py: 0.6, borderRadius: "10px", bgcolor: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.18)", mb: 2.5 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 800, color: "#D97706", letterSpacing: "0.06em", fontFamily: "'JetBrains Mono',monospace" }}>SAVE UP TO 40%</Typography>
              </Box>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 900, color: "#0F172A", mb: 1.2, fontSize: { xs: "1.5rem", md: "1.75rem" }, letterSpacing: "-0.03em" }}>Best Price Guarantee</Typography>
                <Typography variant="body1" sx={{ color: "#374151", fontSize: "1rem", lineHeight: 1.65, maxWidth: 280 }}>Find a lower price elsewhere &amp; we'll match it — no questions asked.</Typography>
              </Box>
            </Box>
          </Box>

          {/* ── CARD 3: 24/7 Expert Support ── */}
          <Box
            sx={{
              gridColumn: { xs: "span 1", md: "span 5" },
              borderRadius: "28px",
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              minHeight: { xs: 360, md: 306 },
              transition: "all 0.55s cubic-bezier(0.2,1,0.2,1)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              animation: `${slideInUp} 0.8s ease 0.4s forwards`,
              opacity: 0,
              animationFillMode: "forwards",
              "&:hover": {
                boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
                transform: "translateY(-8px)",
                "& .card-img-bg": { transform: "scale(1.06)" },
                "& .card-number": { opacity: 0.45 },
                "& .accent-strip": { width: "100%" },
                "& .card-arrow": { bgcolor: "#111827", color: "#FFF", transform: "rotate(-45deg)" },
                "& .thumb-img": { transform: "rotate(3deg) scale(1.06)" },
              },
            }}
          >
            <Box className="accent-strip" sx={{ position: "absolute", top: 0, left: 0, width: "35%", height: 4, bgcolor: "#10B981", borderRadius: "0 0 4px 0", transition: "width 0.6s cubic-bezier(0.2,1,0.2,1)", zIndex: 5 }} />
            <Box className="card-img-bg" sx={{ position: "absolute", inset: 0, backgroundImage: `url(${img.support})`, backgroundSize: "cover", backgroundPosition: "center", transition: "transform 0.7s cubic-bezier(0.2,1,0.2,1)", zIndex: 0 }} />
            <Box sx={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", background: "linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.75) 45%, rgba(255,255,255,0.15) 75%, transparent 100%)" }} />
            <Typography className="card-number" sx={{ position: "absolute", top: 8, right: 18, fontSize: { xs: "6rem", md: "8rem" }, fontWeight: 900, color: "#10B981", opacity: 0.3, lineHeight: 1, transition: "all 0.6s ease", zIndex: 2, userSelect: "none", letterSpacing: "-0.05em" }}>03</Typography>

            {/* Thumbnail */}
            <Box className="thumb-img" sx={{ position: "absolute", bottom: { xs: 14, md: 20 }, right: { xs: 14, md: 24 }, width: { xs: 90, md: 110 }, height: { xs: 90, md: 110 }, borderRadius: "16px", overflow: "hidden", border: "3px solid rgba(255,255,255,0.7)", boxShadow: "0 10px 30px rgba(0,0,0,0.15)", transform: "rotate(3deg)", transition: "transform 0.5s ease", zIndex: 4 }}>
              <Box component="img" src={img.supportThumb} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </Box>

            <Box sx={{ position: "relative", zIndex: 3, display: "flex", flexDirection: "column", height: "100%", p: { xs: 3.5, md: 4 }, justifyContent: "space-between" }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
                <Box sx={{ width: 62, height: 62, borderRadius: "20px", bgcolor: "rgba(16,185,129,0.15)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#059669", border: "1px solid rgba(16,185,129,0.2)" }}>
                  <SupportAgentRounded sx={{ fontSize: 30 }} />
                </Box>
                <Box className="card-arrow" sx={{ width: 44, height: 44, borderRadius: "50%", border: "1.5px solid rgba(0,0,0,0.08)", bgcolor: "rgba(255,255,255,0.55)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF", transition: "all 0.4s cubic-bezier(0.2,1,0.2,1)" }}>
                  <ArrowForwardRounded sx={{ fontSize: 20 }} />
                </Box>
              </Stack>
              <Box sx={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: 0.7, px: 1.5, py: 0.6, borderRadius: "10px", bgcolor: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.18)", mb: 2.5 }}>
                <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#10B981", animation: `${pulse} 2s infinite` }} />
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 800, color: "#059669", letterSpacing: "0.06em", fontFamily: "'JetBrains Mono',monospace" }}>ONLINE NOW</Typography>
              </Box>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 900, color: "#0F172A", mb: 1.2, fontSize: { xs: "1.5rem", md: "1.75rem" }, letterSpacing: "-0.03em" }}>24/7 Expert Support</Typography>
                <Typography variant="body1" sx={{ color: "#374151", fontSize: "1rem", lineHeight: 1.65, maxWidth: 280 }}>Our dedicated travel concierges are always available — real humans, real empathy.</Typography>
              </Box>
            </Box>
          </Box>

          {/* ── CARD 4: Trusted by Travelers (Full width) ── */}
          <Box
            sx={{
              gridColumn: { xs: "span 1", md: "span 12" },
              borderRadius: "28px",
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              minHeight: { xs: 300, md: 260 },
              transition: "all 0.55s cubic-bezier(0.2,1,0.2,1)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              animation: `${slideInUp} 0.8s ease 0.55s forwards`,
              opacity: 0,
              animationFillMode: "forwards",
              "&:hover": {
                boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
                transform: "translateY(-8px)",
                "& .card-img-bg": { transform: "scale(1.06)" },
                "& .card-number": { opacity: 0.45 },
                "& .accent-strip": { width: "100%" },
                "& .mosaic-img": { transform: "scale(1.05)" },
              },
            }}
          >
            <Box className="accent-strip" sx={{ position: "absolute", top: 0, left: 0, width: "25%", height: 4, bgcolor: "#8B5CF6", borderRadius: "0 0 4px 0", transition: "width 0.6s cubic-bezier(0.2,1,0.2,1)", zIndex: 5 }} />
            <Box className="card-img-bg" sx={{ position: "absolute", inset: 0, backgroundImage: `url(${img.trust})`, backgroundSize: "cover", backgroundPosition: "center 35%", transition: "transform 0.7s cubic-bezier(0.2,1,0.2,1)", zIndex: 0 }} />
            <Box sx={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", background: "linear-gradient(to right, rgba(255,255,255,0.93) 0%, rgba(255,255,255,0.6) 35%, rgba(255,255,255,0.08) 60%, transparent 100%)" }} />
            <Typography className="card-number" sx={{ position: "absolute", top: 4, right: 24, fontSize: { xs: "6rem", md: "10rem" }, fontWeight: 900, color: "#FFF", opacity: 0.3, lineHeight: 1, transition: "all 0.6s ease", zIndex: 2, userSelect: "none", letterSpacing: "-0.05em" }}>04</Typography>

            <Box sx={{ position: "relative", zIndex: 3, display: "flex", flexDirection: { xs: "column", md: "row" }, height: "100%", p: { xs: 3.5, md: 5 }, alignItems: { md: "center" }, gap: { xs: 3, md: 5 } }}>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <Box sx={{ width: 58, height: 58, borderRadius: "18px", bgcolor: "rgba(139,92,246,0.15)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#7C3AED", border: "1px solid rgba(139,92,246,0.2)" }}>
                    <VerifiedRounded sx={{ fontSize: 28 }} />
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: "#0F172A", fontSize: { xs: "1.5rem", md: "1.75rem" }, letterSpacing: "-0.03em", lineHeight: 1.2 }}>Trusted by Travelers</Typography>
                    <Typography sx={{ color: "#374151", fontSize: "0.95rem", lineHeight: 1.5, mt: 0.3 }}>Rated excellent by millions. Award-winning service, every single trip.</Typography>
                  </Box>
                </Stack>
                {/* Mini avatar strip on this card */}
                <Stack direction="row" spacing={-0.8} sx={{ mt: 1 }}>
                  {[img.av1, img.av2, img.av3, img.av4, img.av5].map((src, i) => (
                    <Box key={i} component="img" src={src} alt="" sx={{ width: 32, height: 32, borderRadius: "50%", border: "2px solid #FFF", objectFit: "cover", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }} />
                  ))}
                  <Box sx={{ width: 32, height: 32, borderRadius: "50%", bgcolor: "#0EA5E9", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #FFF", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
                    <Typography sx={{ color: "#FFF", fontSize: "0.6rem", fontWeight: 800 }}>+2M</Typography>
                  </Box>
                </Stack>
              </Box>

              {/* Image mosaic – 4 images */}
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1.2, flexShrink: 0 }}>
                {[
                  { src: img.mos1, h: { xs: 80, md: 110 } },
                  { src: img.mos2, h: { xs: 100, md: 130 } },
                  { src: img.mos3, h: { xs: 80, md: 110 } },
                  { src: img.mos4, h: { xs: 100, md: 130 } },
                ].map((m, i) => (
                  <Box key={i} className="mosaic-img" component="img" src={m.src} alt="" sx={{ width: { xs: 70, md: 100 }, height: m.h, borderRadius: "14px", objectFit: "cover", border: "2.5px solid rgba(255,255,255,0.7)", boxShadow: "0 6px 20px rgba(0,0,0,0.12)", transition: "transform 0.5s ease", mt: i % 2 === 1 ? -2 : 0 }} />
                ))}
              </Box>
            </Box>
          </Box>
        </Box>

        {/* ════════════ STATS BAR ════════════ */}
        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            p: { xs: 3, md: 0 },
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
            gap: { xs: 2, md: 0 },
            borderRadius: "24px",
            bgcolor: "rgba(255,255,255,0.65)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.5)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
            overflow: "hidden",
            animation: `${scaleIn} 0.8s ease 0.7s forwards`,
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          {stats.map((stat, i) => (
            <Box
              key={i}
              onMouseEnter={() => setHoveredStat(i)}
              onMouseLeave={() => setHoveredStat(null)}
              sx={{
                py: { xs: 3, md: 4.5 },
                px: { xs: 2, md: 4 },
                textAlign: "center",
                cursor: "default",
                transition: "all 0.4s ease",
                bgcolor: hoveredStat === i ? "rgba(14,165,233,0.06)" : "transparent",
                "&:not(:last-child)": { borderRight: { xs: "none", md: "1px solid rgba(0,0,0,0.06)" } },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 1.5, color: hoveredStat === i ? "#0EA5E9" : "#94A3B8", transition: "color 0.3s ease", "& svg": { fontSize: 28 } }}>
                {stat.icon}
              </Box>
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: "2.2rem", md: "3.4rem" },
                  color: hoveredStat === i ? "transparent" : "#0F172A",
                  WebkitTextStroke: hoveredStat === i ? "2px #0EA5E9" : "none",
                  lineHeight: 1,
                  letterSpacing: "-0.05em",
                  fontFamily: "'Outfit', 'Inter', sans-serif",
                  mb: 0.8,
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  textShadow: hoveredStat === i ? "0 4px 12px rgba(14,165,233,0.2)" : "none",
                }}
              >
                <AnimatedNumber end={stat.count} decimals={stat.decimals} suffix={stat.suffix} />
              </Typography>
              <Typography sx={{ fontSize: "0.82rem", fontWeight: 600, color: "#6B7280", letterSpacing: "0.03em", textTransform: "uppercase" }}>
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default WhyChooseUs;
