import { Box, Typography, Container, Stack } from "@mui/material";
import FlightSearchBar from "../components/flights/FlightSearchBar";
import PopularDestinations from "../components/PopularDestinations";
import { useTranslation } from "react-i18next";

const Home = () => {
  const { t } = useTranslation();

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2.5, md: 5 },
          pt: { xs: 10, md: 15 },
          pb: { xs: 4, md: 10 },
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5)), url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: { xs: "scroll", md: "fixed" },
          borderRadius: "0 0 40px 40px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          mb: 0
        }}
      >
        <Box
          className="fade-in-up"
          sx={{
            textAlign: "center",
            mb: 6,
            maxWidth: '1000px'
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
              color: "white",
              mb: 2.5,
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              textShadow: "0 4px 12px rgba(0,0,0,0.3)"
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
              fontSize: { xs: "1.1rem", md: "1.4rem" },
              lineHeight: 1.6,
              mb: 0
            }}
          >
            Discover the world's most beautiful destinations with exclusive flight deals and seamless booking.
          </Typography>
        </Box>

        <Box
          className="fade-in-up"
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            animationDelay: '0.2s', // Sequential fade-in
            opacity: 0,
            animationFillMode: 'forwards'
          }}
        >
          <FlightSearchBar />
        </Box>
      </Box>

      {/* Popular Destinations */}
      <Box sx={{ pt: 7, pb: 5 }}>
        <PopularDestinations />
      </Box>
      {/* Why Choose Us Section */}
      <Box sx={{ py: 5, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: '#0f172a',
                mb: 2,
                fontSize: { xs: '2rem', md: '3rem' }
              }}
            >
              Why Choose SkyHub?
            </Typography>
            <Typography variant="h6" sx={{ color: '#64748b', maxWidth: '600px', mx: 'auto', fontWeight: 400 }}>
              We provide the most seamless and rewarding travel experience in the industry.
            </Typography>
          </Box>

          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 4
          }}>
            {[
              {
                title: 'Best Price Guarantee',
                desc: 'Find a lower price elsewhere and we will match it, no questions asked.',
                icon: '💰'
              },
              {
                title: 'Global Destination Coverage',
                desc: 'Access to over 5,000 cities and 500 airlines worldwide.',
                icon: '🌍'
              },
              {
                title: '24/7 Premium Support',
                desc: 'Our dedicated travel experts are always here to help you anywhere, anytime.',
                icon: '🤝'
              }
            ].map((feature, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 5,
                  bgcolor: 'white',
                  borderRadius: '24px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.08)'
                  }
                }}
              >
                <Typography sx={{ fontSize: '3rem', mb: 2 }}>{feature.icon}</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1.5, color: '#0f172a' }}>{feature.title}</Typography>
                <Typography sx={{ color: '#64748b', lineHeight: 1.6 }}>{feature.desc}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Footer Section */}
      <Box sx={{ py: 8, bgcolor: '#0f172a', color: 'white' }}>
        <Container maxWidth="lg">
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr 1fr' },
            gap: 6,
            mb: 8
          }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>SkyHub</Typography>
              <Typography sx={{ color: '#94a3b8', maxWidth: '300px', mb: 4 }}>
                The world's leading premium travel booking platform. Making global travel accessible to everyone.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Product</Typography>
              <Stack spacing={1.5}>
                {['Flights', 'Hotels', 'Car Rental', 'Packages'].map(item => (
                  <Typography key={item} sx={{ color: '#94a3b8', cursor: 'pointer', '&:hover': { color: 'white' } }}>{item}</Typography>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Company</Typography>
              <Stack spacing={1.5}>
                {['About Us', 'Careers', 'Press', 'Blog'].map(item => (
                  <Typography key={item} sx={{ color: '#94a3b8', cursor: 'pointer', '&:hover': { color: 'white' } }}>{item}</Typography>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Support</Typography>
              <Stack spacing={1.5}>
                {['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact'].map(item => (
                  <Typography key={item} sx={{ color: '#94a3b8', cursor: 'pointer', '&:hover': { color: 'white' } }}>{item}</Typography>
                ))}
              </Stack>
            </Box>
          </Box>

          <Box sx={{ pt: 6, borderTop: '1px solid #1e293b', textAlign: 'center' }}>
            <Typography sx={{ color: '#475569', fontSize: '0.9rem' }}>
              © 2026 SkyHub Software Solutions. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  )
}
export default Home