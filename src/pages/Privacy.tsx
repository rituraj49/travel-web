import { Box, Typography, Container } from "@mui/material";

const Privacy = () => (
  <Box sx={{ pt: 14, pb: 8, minHeight: '80vh' }}>
    <Container maxWidth="md">
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mb: 3 }}>
        Privacy Policy
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        Your privacy is important to us. This policy outlines how SkyHub collects, uses, and
        protects your personal information when you use our services.
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
        Information We Collect
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        We collect information you provide directly, such as your name, email address, and payment
        details when making a booking. We also collect usage data to improve our services.
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
        How We Use Your Information
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        Your information is used to process bookings, provide customer support, send relevant
        updates, and improve our platform. We never sell your personal data to third parties.
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
        Data Security
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
        We use industry-standard encryption and security measures to protect your data. All
        payment transactions are processed through secure, PCI-compliant payment gateways.
      </Typography>
    </Container>
  </Box>
);

export default Privacy;
