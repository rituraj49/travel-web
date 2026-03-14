import { Box, Typography, Container } from "@mui/material";

const Careers = () => (
  <Box sx={{ pt: 14, pb: 8, minHeight: '80vh' }}>
    <Container maxWidth="md">
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mb: 3 }}>
        Careers at SkyHub
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        Join our team of passionate individuals who are transforming the way people travel. At
        SkyHub, we value innovation, collaboration, and a deep commitment to delivering
        extraordinary experiences for our customers.
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        We're always looking for talented engineers, designers, marketers, and travel experts to
        help us build the future of travel technology. If you're ready to make an impact, we'd love
        to hear from you.
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
        Send your resume to <strong>careers@skyhub.com</strong> and let's explore the possibilities
        together.
      </Typography>
    </Container>
  </Box>
);

export default Careers;
