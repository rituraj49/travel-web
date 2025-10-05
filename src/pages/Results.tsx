import { Box, Typography, Container, CircularProgress, Alert, Button } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import FlightCard from "../components/FlightCard";
import { setSearchResults } from "../redux/slices/flightSearchSlice";
import SearchEdit from "../components/SearchEdit";
import SidebarFilters from "../components/SidebarFilters";

function Results() {
  const dispatch = useAppDispatch();
  const { searchResults, loading, error, params } = useAppSelector((state) => state.flightSearch);
   if(searchResults.length === 0) {
      const results: any[] = JSON.parse(localStorage.getItem("flights") || "[]");
      dispatch(setSearchResults(results));
  }
  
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
        <Button onClick={()=>console.log(searchResults)}>searchResults</Button>
        <Button onClick={()=>console.log(params)}>params</Button>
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
    <>
      <SearchEdit />
      <SidebarFilters priceRange={true}/>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Button onClick={()=>console.log(params)}>params</Button>
          <Button onClick={()=>console.log(searchResults)}>searchResults</Button>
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
    </>
  );
}

export default Results;
