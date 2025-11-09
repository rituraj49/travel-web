import { Box, Typography, Container, CircularProgress, Alert } from "@mui/material";
import { useAppSelector } from "../../redux/store/hooks";
import FlightCard from "./FlightCard";
import FlightCardNew from "./FlightCardNew";

interface FetchFlightsProps {
  filteredData?: any[];
}

/**
 * 
 * @param param0 filteredData = the flights to show after applying filters. Initially when no filters are applied, onwardFlights global state is used
 * @returns the flight search results array of FlightCards
 */
function FetchFlights({ filteredData }: FetchFlightsProps) {
  const { onwardFlights, returnFlights, currentStep, loading, error } = useAppSelector((state) => state.flightSearch);
  
  // Determine which flights to display based on current step
  const getDisplayData = () => {
    if (filteredData) return filteredData;
    return currentStep === 'return' ? returnFlights : onwardFlights;
  };
  
  const displayData = getDisplayData();

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} sx={{ color: 'primary.main' }} />
        <Typography variant="h6" sx={{ mt: 2, color: 'text.secondary' }}>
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
        <Typography variant="h5" sx={{ mb: 2, color: 'text.secondary' }}>
          {filteredData ? 'No flights match your filters' : 'No flights found'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {filteredData ? 'Try adjusting your filter criteria' : 'Try adjusting your search criteria'}
        </Typography>
        {/* Debug information */}
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontSize: '0.8rem' }}>
          Debug: Step={currentStep}, Outbound={onwardFlights?.length || 0}, Return={returnFlights?.length || 0}, Filtered={filteredData?.length || 0}
        </Typography>
      </Container>
    );
  }

  return (
    <Box>
      {displayData.map((flight: any, index: number) => (
        <FlightCardNew
          key={index} 
          flight={flight} 
          flightType={currentStep === 'return' ? 'return' : 'outbound'} 
        />
      ))}
    </Box>
  );
}

export default FetchFlights;
