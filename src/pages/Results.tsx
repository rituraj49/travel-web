import { Box, Typography, Container } from "@mui/material";
import { useState, useEffect, useCallback } from "react";
import { useAppSelector } from "../redux/store/hooks";
import FlightSortAndFilter from "../components/FlightSortAndFilter";
import FetchFlights from "../components/flights/FetchFlights";
import FlightSearchBar from "../components/flights/FlightSearchBar";

function Results() {
  const { searchResults } = useAppSelector((state) => state.flightSearch);
  const [filteredFlights, setFilteredFlights] = useState<any[]>([]);

  useEffect(() => {
    setFilteredFlights(searchResults || []);
  }, [searchResults]);

  const handleFilteredFlightsChange = useCallback((filtered: any[]) => {
    setFilteredFlights(filtered);
  }, []);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Left Sidebar - Filters */}
      {searchResults && searchResults.length > 0 && (
        <Box
          sx={{
            width: 320,
            minWidth: 320,
            bgcolor: 'background.paper',
            borderRight: '1px solid',
            borderColor: 'divider',
            overflowY: 'auto',
            maxHeight: '100vh',
            position: 'sticky',
            top: 0,
            mt: 2,
            borderRadius: '20px',
            ml: 2,
          }}
        >
          <FlightSortAndFilter
            flights={searchResults}
            onFilteredFlightsChange={handleFilteredFlightsChange}
          />
        </Box>
      )}

      {/* Main Content - Results */}
      <Box sx={{ flex: 1, overflow: 'hidden' }}>
        <Container maxWidth="lg" sx={{ py: 4 }}>
      <FlightSearchBar />
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#333' }}>
              Flight Results
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Found {filteredFlights?.length || 0} flight{(filteredFlights?.length || 0) !== 1 ? 's' : ''}
              {searchResults && searchResults.length !== filteredFlights.length && (
                <span> (filtered from {searchResults.length})</span>
              )}
            </Typography>
          </Box>

          <FetchFlights filteredData={filteredFlights} />
        </Container>
      </Box>
    </Box>
  );
}

export default Results;
