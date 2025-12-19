import { Box, Container, Typography, useTheme, alpha, Stack, Chip } from "@mui/material"
import FlightSearchBar from "../components/flights/FlightSearchBar"
import PopularDestinations from "../components/PopularDestinations"
import en from "../config/languages/en.json"
import { useTranslation } from "react-i18next"
import useClientConfig from "../config/clients/useClientConfig"
import { useEffect } from "react"
import { useAppDispatch } from "../redux/store/hooks"
import { resetBooking } from "../redux/slices/bookingSlice"
import { TrendingUp, Security, SupportAgent } from "@mui/icons-material"

function Home() {
  const { t } = useTranslation();
  const { name, backgroundImage } = useClientConfig();
  const theme = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    // reset previous booking data
    dispatch(resetBooking());
  }, []);

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          minHeight: "20vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          background: `linear-gradient(160deg, ${alpha(theme.palette.primary.main, 0.97)} 0%, ${alpha(theme.palette.primary.dark, 0.92)} 100%)`,
        }}
      >
        {/* Background Image with Overlay */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url('${backgroundImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: { xs: "scroll", md: "fixed" },
            opacity: 0.08,
            zIndex: 0,
            filter: "blur(2px)",
          }}
        />

        {
          name === 'zenath' && (
            <>
              {/* Subtle Grid Pattern Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundImage: `linear-gradient(${alpha(theme.palette.common.white, 0.03)} 1px, transparent 1px), linear-gradient(90deg, ${alpha(theme.palette.common.white, 0.03)} 1px, transparent 1px)`,
                  backgroundSize: "50px 50px",
                  zIndex: 1,
                }}
              />

            </>
          )
        }

        {/* Floating Gradient Orbs */}
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            right: "15%",
            width: { xs: "200px", md: "400px" },
            height: { xs: "20px", md: "40px" },
            borderRadius: "50%",
            background: `radial-gradient(circle, ${alpha(theme.palette.secondary.light, 0.15)} 0%, transparent 70%)`,
            filter: "blur(60px)",
            animation: "float 20s ease-in-out infinite",
            zIndex: 1,
            "@keyframes float": {
              "0%, 100%": { transform: "translate(0, 0)" },
              "50%": { transform: "translate(30px, -30px)" },
            },
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: "20%",
            left: "10%",
            width: { xs: "150px", md: "300px" },
            height: { xs: "15px", md: "30px" },
            borderRadius: "50%",
            background: `radial-gradient(circle, ${alpha(theme.palette.info.light, 0.12)} 0%, transparent 70%)`,
            filter: "blur(50px)",
            animation: "float 15s ease-in-out infinite reverse",
            zIndex: 1,
          }}
        />

        {/* Content Container */}
        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 2,
            py: { xs: 4, md: 4 },
            px: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {/* Hero Content */}
          <Box
            sx={{
              textAlign: "center",
              mb: { xs: 5, md: 1 },
              animation: "fadeInUp 1s ease-out",
              "@keyframes fadeInUp": {
                from: {
                  opacity: 0,
                  transform: "translateY(40px)",
                },
                to: {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >

            {/* Main Heading - Ultra Minimal */}
            <Typography
              variant="h1"
              sx={{
                color: theme.palette.common.white,
                fontSize: { xs: "2.75rem", sm: "4rem", md: "5.5rem", lg: "3.5rem" },
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
                mb: 3,
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                "& strong": {
                  fontWeight: 700,
                  background: `linear-gradient(135deg, ${theme.palette.common.white} 0%, ${alpha(theme.palette.common.white, 0.8)} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                },
              }}
            >
              {t("headerHome").split(" ").map((word, index) => (
                index === t("headerHome").split(" ").length - 1 ? (
                  <strong key={index}>{word}</strong>
                ) : (
                  <span key={index}>{word} </span>
                )
              ))}
            </Typography>

            {/* Refined Subtitle */}
            {/* <Typography
              variant="h6"
              sx={{
                color: alpha(theme.palette.common.white, 0.85),
                fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" },
                fontWeight: 400,
                lineHeight: 1.7,
                maxWidth: "650px",
                mx: "auto",
                mb: 0,
                letterSpacing: "0.01em",
              }}
            >
              Experience seamless travel booking with exclusive deals and 24/7 support
            </Typography> */}
          </Box>

          {/* Search Bar Container with Enhanced Shadow */}
          <Box
            sx={{
              maxWidth: "1400px",
              mx: "auto",
              mb: { xs: 2, md: 4 },
              // border: "2px solid",
              // borderRadius: 10,
              animation: "fadeInUp 1s ease-out 0.4s both",
              "& > *": {
                boxShadow: `0 20px 60px ${alpha(theme.palette.common.black, 0.25)}, 0 0 0 3px ${alpha(theme.palette.common.white, 0.05)}`,
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                borderRadius: 4,
                "&:hover": {
                  boxShadow: `0 30px 80px ${alpha(theme.palette.common.black, 0.3)}, 0 0 0 3px ${alpha(theme.palette.common.white, 0.1)}`,
                  transform: "translateY(-4px)",
                },
              },
            }}
          >
            <FlightSearchBar />
          </Box>

          {/* Feature Pills - Minimal Icons */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 2, sm: 4 }}
            justifyContent="center"
            alignItems="center"
            sx={{
              animation: "fadeIn 1.2s ease-out 0.8s both",
              "@keyframes fadeIn": {
                from: { opacity: 0 },
                to: { opacity: 1 },
              },
            }}
          >
            {[
              { icon: TrendingUp, label: "Best Price Guarantee" },
              { icon: Security, label: "Secure Payments" },
              { icon: SupportAgent, label: "24/7 Support" },
            ].map((feature, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: 3,
                  py: 1.5,
                  borderRadius: "100px",
                  background: alpha(theme.palette.common.white, 0.08),
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${alpha(theme.palette.common.white, 0.12)}`,
                  transition: "all 0.3s ease",
                  cursor: "default",
                  "&:hover": {
                    background: alpha(theme.palette.common.white, 0.12),
                    transform: "translateY(-3px)",
                    boxShadow: `0 10px 30px ${alpha(theme.palette.common.black, 0.15)}`,
                  },
                }}
              >
                <feature.icon
                  sx={{
                    fontSize: 20,
                    color: theme.palette.common.white,
                    opacity: 0.9,
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.common.white,
                    fontSize: { xs: "0.8rem", sm: "0.875rem" },
                    fontWeight: 500,
                    letterSpacing: "0.3px",
                    opacity: 0.95,
                  }}
                >
                  {feature.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Container>

        {/* Minimal Bottom Separator */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: `linear-gradient(90deg, transparent 0%, ${alpha(theme.palette.common.white, 0.1)} 50%, transparent 100%)`,
            zIndex: 2,
          }}
        />
      </Box>

      {/* Popular Destinations Section */}
      <Box
        sx={{
          bgcolor: theme.palette.background.default,
          position: "relative",
        }}
      >
        <PopularDestinations />
      </Box>
    </>
  )
}
export default Home