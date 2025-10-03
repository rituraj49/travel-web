import { Box, Typography, Container, CircularProgress, Alert } from "@mui/material";
import { useAppSelector } from "../redux/store/hooks";
import FlightCard from "../components/FlightCard";

function Results() {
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
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#333' }}>
          Flight Results
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Found {searchResults.length} flight{searchResults.length !== 1 ? 's' : ''}
        </Typography>
      </Box>

      <Box>
        {searchResults.map((flight: any, index: number) => (
          <FlightCard key={index} flight={flight} />
        ))}
      </Box>
    </Container>
  );
}

export default Results;
