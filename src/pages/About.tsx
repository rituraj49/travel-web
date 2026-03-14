import { Box, Typography, Container } from "@mui/material";

const About = () => (
  <Box sx={{ pt: 14, pb: 8, minHeight: '80vh' }}>
    <Container maxWidth="md">
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mb: 3 }}>
        About SkyHub
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        SkyHub is the world's leading premium travel booking platform. Our mission is to make global
        travel accessible, affordable, and enjoyable for everyone. With access to over 500 airlines,
        5,000 cities, and millions of hotel rooms worldwide, we connect travellers with their dream
        destinations at unbeatable prices.
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        Founded with a passion for travel and technology, our team of industry experts works
        tirelessly to bring you curated deals, seamless booking experiences, and 24/7 customer
        support. Whether you're planning a weekend getaway or a round-the-world adventure, SkyHub
        is your trusted travel partner.
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
        We believe that every journey should start with excitement — not stress. That's why we've
        built a platform that's intuitive, transparent, and designed to put you first.
      </Typography>
    </Container>
  </Box>
);

export default About;
