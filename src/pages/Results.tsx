import { Box, Typography, Container, Stack, Breadcrumbs, Button } from "@mui/material";
import { useState, useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import FlightSortAndFilter from "../components/FlightSortAndFilter";
import FetchFlights from "../components/flights/FetchFlights";
import FlightSearchBar from "../components/flights/FlightSearchBar";
import { setOnwardFlights } from "../redux/slices/flightSearchSlice";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useTranslation } from "react-i18next";

function Results() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { onwardFlights } = useAppSelector((state) => state.flightSearch);
  const [filteredFlights, setFilteredFlights] = useState<any[]>([]);
  const [step, setStep] = useState<string>('onward');

  if(!onwardFlights || onwardFlights.length === 0) {
    const flights = localStorage.getItem("flights");
    dispatch(setOnwardFlights(flights ? JSON.parse(flights) : []));
  }

  useEffect(() => {
    setFilteredFlights(onwardFlights || []);
  }, [onwardFlights]);

  const handleFilteredFlightsChange = useCallback((filtered: any[]) => {
    setFilteredFlights(filtered);
  }, []);

  return (
    <>
      <Stack direction={"column"} alignContent={"center"}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '' }}>
            {t("results.header")}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {/* Found {filteredFlights?.length || 0} flight{(filteredFlights?.length || 0) !== 1 ? 's' : ''} */}
            {t("results.subHeader", {count: filteredFlights?.length || 0})}
            {onwardFlights && onwardFlights.length !== filteredFlights.length && (
              <span> (filtered from {onwardFlights.length})</span>
            )}
          </Typography>
        </Box>
        <Box sx={{alignContent: "center"}}>
          <FlightSearchBar />
        </Box>
        <Box sx={{ display: 'flex'}}>
          {/* Left Sidebar - Filters */}
          {onwardFlights && onwardFlights.length > 0 && (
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
                flights={onwardFlights}
                onFilteredFlightsChange={handleFilteredFlightsChange}
              />
            </Box>
          )}

          {/* Main Content - Results */}
          <Box sx={{ flex: 1, overflow: 'hidden' }}>
            <Breadcrumbs 
              sx={{ml: 3}}
              separator={<NavigateNextIcon fontSize="small" />}
            >
              <Typography
                color='primary' 
                sx={{ cursor: 'pointer', textDecoration: "underline", ...step === 'onward' && {fontWeight: "bold"} }}
                onClick={()=>setStep("onward")}
              >
                {t("results.onward")}
              </Typography>
              <Typography
                color='primary' 
                sx={{ cursor: 'pointer', textDecoration: "underline", ...step === 'return' && {fontWeight: "bold"} }}
                onClick={()=>setStep("return")}
              >
                {t("results.return")}
              </Typography>
              <Typography
                color='primary' 
                sx={{ cursor: 'pointer', textDecoration: "underline", ...step === 'summary' && {fontWeight: "bold"} }}
                onClick={()=>setStep("summary")}
              >
                {t("results.summary")}
              </Typography>
            </Breadcrumbs>
            <Container maxWidth="lg" sx={{ py: 4 }}>
              { step === "onward" && <FetchFlights filteredData={filteredFlights} /> }
              { step === "return" && <FetchFlights filteredData={filteredFlights} /> }
            </Container>
          </Box>
        </Box>
      </Stack>
    </>
  );
}

export default Results;


// readme, component commments, internationalization, interfaces, partials -> commons or utils