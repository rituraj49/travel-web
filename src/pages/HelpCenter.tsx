import { Box, Typography, Container } from "@mui/material";

const HelpCenter = () => (
  <Box sx={{ pt: 14, pb: 8, minHeight: '80vh' }}>
    <Container maxWidth="md">
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mb: 3 }}>
        Help Center
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        Need assistance? Our support team is available 24/7 to help you with bookings,
        cancellations, refunds, and any other enquiries.
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        <strong>Email:</strong> support@skyhub.com<br />
        <strong>Phone:</strong> +1 (800) 555-SKYH<br />
        <strong>Live Chat:</strong> Available on every page via the chat icon
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
        Browse our frequently asked questions below or reach out directly — we're here to help.
      </Typography>
    </Container>
  </Box>
);

export default HelpCenter;
