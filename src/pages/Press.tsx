import { Box, Typography, Container } from "@mui/material";

const Press = () => (
  <Box sx={{ pt: 14, pb: 8, minHeight: '80vh' }}>
    <Container maxWidth="md">
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mb: 3 }}>
        Press &amp; Media
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        For press inquiries, interviews, and media resources, please reach out to our
        communications team at <strong>press@skyhub.com</strong>.
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
        We're happy to provide brand assets, executive quotes, and company information for your
        coverage. Our press kit is available upon request.
      </Typography>
    </Container>
  </Box>
);

export default Press;
