import { Box, Button, ClickAwayListener, Popper, TextField, Typography } from "@mui/material";
import LocationAutocomplete from "./LocationAutocomplete";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import axiosInstance from "../config/api/axios.config";
import { useEffect, useMemo, useRef, useState } from "react";
import { setDepartureDate, setFrom, setReturnDate, setTo } from "../redux/slices/flightSearchSlice";
import { createDebouncedFetcher } from "../utils";
import { theme } from "../theme";
import { DatePicker } from "@mui/x-date-pickers";
import { locations } from "../config/api/endpoints";

function FlightSearchBar() {
  const dispatch = useAppDispatch();
  const { params } = useAppSelector((state) => state.flightSearch);
  
  const [fromInput, setFromInput] = useState("");
  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [fromLoading, setFromLoading] = useState(false);

  const [toInput, setToInput] = useState("");
  const [toSuggestions, setToSuggestions] = useState([]);
  const [toLoading, setToLoading] = useState(false);
  
  const [calendarOpen, setCalendarOpen] = useState(false);

  const anchorRef = useRef(null);
  const debouncedFromFetch = useMemo(
    () => createDebouncedFetcher((keyword) => fetchSuggestions("from", keyword)),
    []
  );useMemo

  const debouncedToFetch = useMemo(
    () => createDebouncedFetcher((keyword) => fetchSuggestions("to", keyword)),
    []
  );

  const fetchSuggestions = async (type: string, keyword: string) => {
    console.log("called from suggestions", type, keyword) 
    try {
          type === "from" ? setFromLoading(true) : setToLoading(true);
          // const response = await axiosInstance.get(`/locations/search?keyword=${keyword}`);
          
          const response = await locations.search({keyword});
          console.log(response);
          const suggestions = response.data.flatMap((entry: any) => {
              return entry.groupData.length > 0 ?  [entry, ...entry.groupData] : [entry];
          });
          
          if(type === "from") setFromSuggestions(suggestions);
          
          if(type === "to") setToSuggestions(suggestions);
      } catch (error) {
          console.error(error);
      } finally {
          setFromLoading(false);
          setToLoading(false);
      }
  }

  const handleFromInputChange = (_: React.SyntheticEvent, newVal: string, reason: string) => {
      if(reason === "clear") {
        setFromInput("");
        setFromSuggestions([]);
        return;
      }
      if(reason === 'input') {
        setFromInput(newVal);
      }

      if(newVal?.length === 0) {
        setFromInput("");
        setFromSuggestions([]);
      }
  }
  
  const handleToInputChange = (_: React.SyntheticEvent, newVal: string, reason: string) => {
      if(reason === "clear") {
        setToInput("");
        setToSuggestions([]);
        return;
      }
      if(reason === 'input') {
        setToInput(newVal);
      }

      if(newVal?.length === 0) {
        setToInput("");
        setToSuggestions([]);
      }
  }
  
  function handleLocationChange(location: any, type: string): void {
    console.log("locat in handl: ", location, type)
    if(type === "from") {
      dispatch(setFrom(location.iata))
      setFromInput(location.iata + " " + location.name);
    } else if(type === "to") {
      dispatch(setTo(location.iata))
      setToInput(location.iata + " " + location.name);
    }
  }

  useEffect(() => {
    console.log('use eff from trigged')
    // const fetchFromSuggestions = () => {
    //   console.log("called from fetch suggests")
    //   fetchSuggestions("from", fromInput)
    // }
    // debouncedFetcher(fetchFromSuggestions);
    debouncedFromFetch(fromInput);
  }, [fromInput]);

  useEffect(() => {
    // const fetchToSuggestions = () => {
    //   fetchSuggestions("to", toInput)
    // }
    // debouncedFetcher(fetchToSuggestions);
  }, [toInput]);

  return (
     <Box
      sx={{
        backgroundImage: "url('/flightsearch-1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "5vh",
        px: { xs: 1, md: 2 },
        pt: { xs: 2, md: 3 },
        pb: { xs: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
    <Button onClick={()=>console.log(params)}>params</Button>
    <Button onClick={()=>console.log(fromInput)}>from inpout</Button>
      <LocationAutocomplete 
        options={fromSuggestions}
        onChange={(_: React.SyntheticEvent, newVal: string) => handleLocationChange(newVal, "from")}
        onInputChange={handleFromInputChange}
        inputValue={fromInput}
        value={fromSuggestions.find((s: any) => s.iata === params.from) || null}
        loading={fromLoading}
        inputLabel="From"
      />
      
      <LocationAutocomplete 
        options={toSuggestions}
        onChange={(_: React.SyntheticEvent, newVal: string) => handleLocationChange(newVal, "to")}
        onInputChange={handleToInputChange}
        inputValue={toInput}
        value={toSuggestions.find((s: any) => s.iata === params.to) || null}
        loading={toLoading}
        inputLabel="To"
      />
{/* 
      <TextField
        inputRef={anchorRef}
        label="Departure - Return"
        value={`${params?.departureDate} - ${params?.returnDate}`}
        onClick={() => setCalendarOpen(true)}
        fullWidth
      />
      <Popper
        open={calendarOpen}
        anchorEl={anchorRef.current}
        placement="bottom-start"
      >
        <ClickAwayListener
          onClickAway={() => setCalendarOpen(false)}
        >
          <Box sx={{ display: "flex", gap: 2, p: 2, bgcolor: theme.palette.background.paper, borderRadius: 2, boxShadow: 3 }}>
            <Box>
              <Typography variant="subtitle1">Departure</Typography>
              <DatePicker 
                value={params.departureDate}
                onChange={(newVal) => dispatch(setDepartureDate(newVal))}
                disablePast
              />
            </Box>
            <Box>
              <Typography variant="subtitle1">Return</Typography>
              <DatePicker 
                value={params.returnDate}
                onChange={(newVal) => dispatch(setReturnDate(newVal))}
                disablePast
                minDate={params.departureDate || undefined}
              />
            </Box>
          </Box>
        </ClickAwayListener>
      </Popper> */}
    </Box>
  )
}
export default FlightSearchBar;