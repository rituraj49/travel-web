import { Box, Typography, Container } from "@mui/material";

const Terms = () => (
  <Box sx={{ pt: 14, pb: 8, minHeight: '80vh' }}>
    <Container maxWidth="md">
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mb: 3 }}>
        Terms of Service
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        By using SkyHub's services, you agree to these terms and conditions. Please read them
        carefully before making any bookings or using our platform.
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
        1. Acceptance of Terms
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        By accessing or using our website and services, you acknowledge that you have read,
        understood, and agree to be bound by these Terms of Service and our Privacy Policy.
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
        2. Booking &amp; Cancellation
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        All bookings are subject to availability and the terms set by the respective airline or
        hotel provider. Cancellation policies vary by booking and will be clearly stated at the
        time of purchase.
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
        3. Limitation of Liability
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
        SkyHub acts as an intermediary between you and travel service providers. We are not liable
        for service disruptions, delays, or changes imposed by third-party providers.
      </Typography>
    </Container>
  </Box>
);

export default Terms;
