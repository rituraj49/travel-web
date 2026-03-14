import { Box, Typography, Container } from "@mui/material";

const Blog = () => (
  <Box sx={{ pt: 14, pb: 8, minHeight: '80vh' }}>
    <Container maxWidth="md">
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#0f172a", mb: 3 }}>
        SkyHub Blog
      </Typography>
      <Typography sx={{ color: "#475569", lineHeight: 1.8, mb: 3 }}>
        Travel tips, destination guides, and industry insights — all in one place. Our blog is
        your go-to resource for planning the perfect trip.
      </Typography>
      <Typography sx={{ color: "#94a3b8", fontStyle: "italic" }}>
        New articles coming soon. Stay tuned!
      </Typography>
    </Container>
  </Box>
);

export default Blog;
