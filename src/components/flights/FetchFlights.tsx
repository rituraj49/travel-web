import { Box, Typography, Container, CircularProgress, Alert, useMediaQuery, useTheme } from "@mui/material";
import { useAppSelector } from "../../redux/store/hooks";
import FlightCardNew from "./FlightCardNew";
import Lottie from "lottie-react";
import animationData from "../../assets/animation.json";

interface FetchFlightsProps {
  filteredData?: any[];
}

/**
 * 
 * @param param0 filteredData = the flights to show after applying filters. Initially when no filters are applied, onwardFlights global state is used
 * @returns the flight search results array of FlightCards
 */
function FetchFlights({ filteredData }: FetchFlightsProps) {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const { onwardFlights, returnFlights, currentStep, loading, error } = useAppSelector((state) => state.flightSearch);
  
  // Determine which flights to display based on current step
  const getDisplayData = () => {
    if (filteredData) return filteredData;
    return currentStep === 'return' ? returnFlights : onwardFlights;
  };
  
  const displayData = getDisplayData();

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: { xs: 2, sm: 4 }, px: { xs: 1, sm: 2 }, textAlign: 'center' }}>
        <Box sx={{ width: { xs: 300, sm: 400 }, height: { xs: 300, sm: 400 }, mx: 'auto', mb: 2 }}>
          <Lottie animationData={animationData} loop={true} />
        </Box>
        <Typography variant="h6" sx={{ mt: 2, color: 'text.secondary', fontSize: { xs: '1rem', sm: '1.25rem' }, fontWeight: 500 }}>
          Searching for flights...
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary', fontSize: { xs: '0.875rem', sm: '1rem' } }}>
          Please wait while we find the best flights for you
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: { xs: 2, sm: 4 }, px: { xs: 1, sm: 2 } }}>
        <Alert severity="error" sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
          {error}
        </Alert>
      </Container>
    );
  }

  if (!displayData || displayData.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: { xs: 2, sm: 4 }, px: { xs: 1, sm: 2 }, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 2, color: 'text.secondary', fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
          {filteredData ? 'No flights match your filters' : 'No flights found'}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
          {filteredData ? 'Try adjusting your filter criteria' : 'Try adjusting your search criteria'}
        </Typography>
        {/* Debug information */}
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontSize: { xs: '0.7rem', sm: '0.8rem' } }}>
          Debug: Step={currentStep}, Outbound={onwardFlights?.length || 0}, Return={returnFlights?.length || 0}, Filtered={filteredData?.length || 0}
        </Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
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
