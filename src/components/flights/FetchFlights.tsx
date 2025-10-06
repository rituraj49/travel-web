import { Box, Typography, Container, CircularProgress, Alert } from "@mui/material";
import { useAppSelector } from "../../redux/store/hooks";
import FlightCard from "./FlightCard";

interface FetchFlightsProps {
  filteredData?: any[];
}

/**
 * 
 * @param param0 filteredData = the flights to show after applying filters. Initially when no filters are applied, onwardFlights global state is used
 * @returns the flight search results array of FlightCards
 */
function FetchFlights({ filteredData }: FetchFlightsProps) {
  const { onwardFlights, loading, error } = useAppSelector((state) => state.flightSearch);
  
  // Use filtered data if provided, otherwise use original search results
  const displayData = filteredData || onwardFlights;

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

  if (!displayData || displayData.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 2, color: '#666' }}>
          {filteredData ? 'No flights match your filters' : 'No flights found'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {filteredData ? 'Try adjusting your filter criteria' : 'Try adjusting your search criteria'}
        </Typography>
      </Container>
    );
  }

  return (
    <Box>
      {displayData.map((flight: any, index: number) => (
        <FlightCard key={index} flight={flight} />
      ))}
    </Box>
  );
}

export default FetchFlights;
