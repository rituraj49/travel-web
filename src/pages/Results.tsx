import { Box, Typography, Container, Stack, Chip, Paper } from "@mui/material";
import { useState, useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import FlightSortAndFilter from "../components/FlightSortAndFilter";
import FetchFlights from "../components/flights/FetchFlights";
import FlightSearchBar from "../components/flights/FlightSearchBar";
import { setOnwardFlights } from "../redux/slices/flightSearchSlice";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import AirlineStopsIcon from '@mui/icons-material/AirlineStops';
import SummarizeIcon from '@mui/icons-material/Summarize';
import { useTranslation } from "react-i18next";

function Results() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { onwardFlights } = useAppSelector((state) => state.flightSearch);
  const [filteredFlights, setFilteredFlights] = useState<any[]>([]);
  const [step, setStep] = useState<string>('itinerary');

  if (!onwardFlights || onwardFlights.length === 0) {
    const flights = localStorage.getItem("flights");
    dispatch(setOnwardFlights(flights ? JSON.parse(flights) : []));
  }

  useEffect(() => {
    setFilteredFlights(onwardFlights || []);
  }, [onwardFlights]);

  const handleFilteredFlightsChange = useCallback((filtered: any[]) => {
    setFilteredFlights(filtered);
  }, []);

  const stepConfig = [
    { key: 'itinerary', label: 'Select Itinerary', icon: <AirlineStopsIcon sx={{ fontSize: 15 }} /> },
    { key: 'summary', label: t("results.summary"), icon: <SummarizeIcon sx={{ fontSize: 15 }} /> },
  ];

  return (
    <>
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#F5F6FA',
        }}
      >
        {/* Search Bar Section */}
        <Box
          sx={{
            bgcolor: '#fff',
            boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
            borderBottom: '1px solid #EBEBEB',
            px: { xs: 2, md: 4 },
            py: 2,
          }}
        >
          <FlightSearchBar />
        </Box>

        {/* Main Layout */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', px: { xs: 1, md: 3 }, pt: 3, gap: 2.5 }}>

          {/* Left Sidebar - Filters */}
          {onwardFlights && onwardFlights.length > 0 && (
            <Box
              sx={{
                width: 300,
                minWidth: 300,
                flexShrink: 0,
                bgcolor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
                border: '1px solid #EBEBEB',
                overflowY: 'auto',
                // maxHeight: 'calc(100vh - 10px)',
                // position: 'sticky',
                // top: 75,
              }}
            >
              <FlightSortAndFilter
                flights={onwardFlights}
                onFilteredFlightsChange={handleFilteredFlightsChange}
              />
            </Box>
          )}

          {/* Main Content - Results */}
          <Box sx={{ flex: 1, minWidth: 0 }}>

            {/* Step Selector Bar */}
            <Paper
              elevation={0}
              sx={{
                mb: 2.5,
                px: 2.5,
                py: 1.5,
                bgcolor: '#fff',
                borderRadius: '14px',
                border: '1px solid #EBEBEB',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                flexWrap: 'wrap',
                position: 'sticky',
                top: 75,
                zIndex: 1,
              }}
            >

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                {stepConfig.map((s, idx) => (
                  <Box key={s.key} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <Chip
                      icon={s.icon}
                      label={s.label}
                      onClick={() => setStep(s.key)}
                      sx={{
                        cursor: 'pointer',
                        fontWeight: step === s.key ? 700 : 500,
                        fontSize: '0.78rem',
                        height: '34px',
                        px: 0.5,
                        transition: 'all 0.2s ease-in-out',
                        bgcolor: step === s.key ? '#EF7722' : 'transparent',
                        color: step === s.key ? '#fff' : '#555',
                        border: step === s.key ? '1.5px solid #EF7722' : '1.5px solid #DCDCDC',
                        '& .MuiChip-icon': {
                          color: step === s.key ? '#fff' : '#888',
                        },
                        '&:hover': {
                          bgcolor: step === s.key ? '#D65A0A' : '#FFF5EE',
                          borderColor: step === s.key ? '#D65A0A' : '#EF7722',
                          color: step === s.key ? '#fff' : '#EF7722',
                          transform: 'translateY(-1px)',
                          boxShadow: step === s.key ? '0 4px 12px rgba(239,119,34,0.3)' : '0 2px 6px rgba(0,0,0,0.08)',
                        },
                      }}
                    />
                    {idx < stepConfig.length - 1 && (
                      <NavigateNextIcon sx={{ color: '#CBCBCB', fontSize: 18 }} />
                    )}
                  </Box>
                ))}
              </Box>

              {/* Results count */}
              {filteredFlights.length > 0 && (
                <Box sx={{ ml: 'auto' }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#888',
                      fontWeight: 500,
                      bgcolor: '#F5F6FA',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                    }}
                  >
                    {filteredFlights.length} flight{filteredFlights.length !== 1 ? 's' : ''} found
                  </Typography>
                </Box>
              )}
            </Paper>

            {/* Flight Cards */}
            <Box>
              {step === "itinerary" && <FetchFlights filteredData={filteredFlights} />}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Results;


// readme, component commments, internationalization, interfaces, partials -> commons or utils