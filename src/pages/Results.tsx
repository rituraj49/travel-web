import { Box, Typography, Container, Stack, Chip, Paper } from "@mui/material";
import { useState, useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import FlightSortAndFilter from "../components/FlightSortAndFilter";
import FetchFlights from "../components/flights/FetchFlights";
import FlightSearchBar from "../components/flights/FlightSearchBar";
import { setOnwardFlights } from "../redux/slices/flightSearchSlice";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import SummarizeIcon from '@mui/icons-material/Summarize';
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
        <Box sx={{alignContent: "center", mt: 2, ml: 3}}>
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
            <Paper 
              elevation={0}
              sx={{
                mx: 3, 
                mt: 2, 
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                gap: 2
              }}
            >
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600, 
                  color: 'text.secondary',
                  mr: 1
                }}
              >
                Select Flight:
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip
                  icon={<FlightTakeoffIcon />}
                  label={t("results.onward")}
                  onClick={() => setStep("onward")}
                  color={step === 'onward' ? 'primary' : 'default'}
                  variant={step === 'onward' ? 'filled' : 'outlined'}
                  sx={{
                    cursor: 'pointer',
                    fontWeight: step === 'onward' ? 600 : 400,
                    px: 1,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: step === 'onward' ? 3 : 1
                    }
                  }}
                />
                <NavigateNextIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                <Chip
                  icon={<FlightLandIcon />}
                  label={t("results.return")}
                  onClick={() => setStep("return")}
                  color={step === 'return' ? 'primary' : 'default'}
                  variant={step === 'return' ? 'filled' : 'outlined'}
                  sx={{
                    cursor: 'pointer',
                    fontWeight: step === 'return' ? 600 : 400,
                    px: 1,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: step === 'return' ? 3 : 1
                    }
                  }}
                />
                <NavigateNextIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                <Chip
                  icon={<SummarizeIcon />}
                  label={t("results.summary")}
                  onClick={() => setStep("summary")}
                  color={step === 'summary' ? 'primary' : 'default'}
                  variant={step === 'summary' ? 'filled' : 'outlined'}
                  sx={{
                    cursor: 'pointer',
                    fontWeight: step === 'summary' ? 600 : 400,
                    px: 1,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: step === 'summary' ? 3 : 1
                    }
                  }}
                />
              </Box>
            </Paper>
            <Container maxWidth="lg" sx={{ py: 2 }}>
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