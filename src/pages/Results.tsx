import { Box, Typography, Container, Button } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import FetchFlights from "../components/flights/FetchFlights";
import FlightSearchBar from "../components/flights/FlightSearchBar";

function Results() {
  const { searchResults } = useAppSelector((state) => state.flightSearch);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <FlightSearchBar />
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#333' }}>
          Flight Results
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Found {searchResults?.length || 0} flight{(searchResults?.length || 0) !== 1 ? 's' : ''}
        </Typography>
      </Box>
      {/* other new components like sort and filter, breadcrumps */}

      <FetchFlights />
    </Container>
  );
}

export default Results;
