import { Box, Typography, Container, CircularProgress, Alert } from "@mui/material";
import { useAppSelector } from "../../redux/store/hooks";
import FlightCard from "../FlightCard";

function FetchFlights() {
  const { searchResults, loading, error } = useAppSelector((state) => state.flightSearch);

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} sx={{ color: '#EF7722' }} />
        <Typography variant="h6" sx={{ mt: 2, color: '#666' }}>
          Searching for flights...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">
          {error}
        </Alert>
      </Container>
    );
  }

  if (!searchResults || searchResults.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 2, color: '#666' }}>
          No flights found
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Try adjusting your search criteria
        </Typography>
      </Container>
    );
  }

  return (
    <Box>
      {searchResults.map((flight: any, index: number) => (
        <FlightCard key={index} flight={flight} />
      ))}
    </Box>
  );
}

export default FetchFlights;
