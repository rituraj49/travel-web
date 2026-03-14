import { Box, Typography, Container } from "@mui/material";

const Contact = () => (
  <Box sx={{ pt: 14, pb: 8, minHeight: '80vh' }}>
    <Container maxWidth="md">
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mb: 3 }}>
        Contact Us
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        We'd love to hear from you. Whether you have a question about features, pricing, or
        anything else, our team is ready to answer all your questions.
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 1 }}>
        <strong>General Inquiries:</strong> hello@skyhub.com
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 1 }}>
        <strong>Customer Support:</strong> support@skyhub.com
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 1 }}>
        <strong>Phone:</strong> +1 (800) 555-SKYH
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
        <strong>Office:</strong> 123 Travel Street, Suite 400, San Francisco, CA 94105
      </Typography>
    </Container>
  </Box>
);

export default Contact;
