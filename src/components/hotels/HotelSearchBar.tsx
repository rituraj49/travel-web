import React, { useEffect, useState } from "react";
import { Box, Button, Typography, Paper, CircularProgress, TextField, MenuItem, Select, Chip, OutlinedInput, useTheme, useMediaQuery, Autocomplete, Checkbox, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationCityIcon from '@mui/icons-material/LocationCity';
import {
    FlightRounded,
    HotelRounded,
    DirectionsCarRounded,
    LuggageRounded,
    LocalActivityRounded,
    AssignmentRounded,
} from "@mui/icons-material";
import LocationAutocomplete from "../commons/LocationAutocomplete";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import {
    fetchHotelLocationSuggestions,
    searchHotels,
    setCityCode,
    setCityInput,
    setCitySuggestions,
    setRadius,
    setRadiusUnit,
    setAmenities,
    setLoading,
    setError,
    setCheckInDate,
    setCheckOutDate,
    setLang,
    setCurrency,
    setResidenceCountry,
    setGuests,
    setRoomsQuantity
} from "../../redux/slices/hotelSearchSlice";
import { useNavigate } from "react-router-dom";
import { createDebouncedFetcher } from "../../utils";
import { useTranslation } from "react-i18next";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import DateRangePicker from "../commons/DateRangePicker";
import { format } from "date-fns";

const AMENITIES_LIST = [
    "SWIMMING_POOL",
    "SPA",
    "FITNESS_CENTER",
    "AIR_CONDITIONING",
    "RESTAURANT",
    "PARKING",
    "PETS_ALLOWED",
    "FREE_WIFI",
    "BUSINESS_CENTER",
    "MEETING_ROOMS"
];

function HotelSearchBar() {
    const { t } = useTranslation();
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { params, cityInput, citySuggestions, cityLoading } =
        useAppSelector((state) => state.hotelSearch);
    const { language, currency } =
        useAppSelector((state) => state.preferences);

    const [buttonLoading, setButtonLoading] = useState(false);
    const [searchCompleted, setSearchCompleted] = useState(false);
    const inputFontSize = "0.75rem";

    const debouncedCitySearch = createDebouncedFetcher((keyword: string) => {
        dispatch(fetchHotelLocationSuggestions(keyword));
    }, 100);

    const handleCityInputChange = (_: React.SyntheticEvent, newVal: string, reason: string) => {
        if (reason === 'input') {
            dispatch(setCityInput(newVal));
            if (newVal && newVal.length >= 2) {
                debouncedCitySearch(newVal);
            } else {
                dispatch(setCitySuggestions([]));
            }
        } else if (reason === 'clear') {
            dispatch(setCityInput(""));
            dispatch(setCitySuggestions([]));
        }
    };

    const handleCityChange = (_: React.SyntheticEvent, location: any) => {
        if (location) {
            dispatch(setCityCode(location.iata));
            dispatch(setCityInput(`${location.iata} - ${location.name}`));
        }

        dispatch(setLang(language));
        dispatch(setCurrency(currency));
        dispatch(setResidenceCountry("US"));
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!params.cityCode) return;

        setButtonLoading(true);
        dispatch(setLoading(true));
        dispatch(setError(null));

        dispatch(searchHotels(params)).unwrap()
            .then(() => {
                console.log('hotel search completed');
                setButtonLoading(false);
            })
            .catch((err: any) => {
                console.error("something went wrong with hotel search: ", err);
            })
            .finally(() => {
                dispatch(setLoading(false));
                navigate("/hotels/results");
                // setSearchCompleted(true);
            });
    };

    // useEffect(() => {
    //     if (searchCompleted) {
    //         navigate("/hotels/results");
    //     }
    // }, [searchCompleted]);

    return (
        <Box sx={{ width: "100%", maxWidth: "1200px", mx: "auto", position: "relative", zIndex: 2 }}>
            <Paper
                elevation={0}
                sx={{
                    borderRadius: { xs: "24px", md: "32px" },
                    bgcolor: "white",
                    width: "100%",
                    boxShadow: "0 24px 48px rgba(0,0,0,0.08)",
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                {/* Main Navigation Tabs */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: { xs: "flex-start", md: "center" },
                        overflowX: "auto",
                        "&::-webkit-scrollbar": { display: "none" },
                        borderBottom: "1px solid #e2e8f0",
                    }}
                >
                    {[
                        { id: "flights", path: "/", label: "navbar.searchFlight", icon: <FlightRounded sx={{ fontSize: 26, transform: 'rotate(45deg)' }} /> },
                        { id: "hotels", path: "/hotels", label: "navbar.hotelSearch", icon: <HotelRounded sx={{ fontSize: 26 }} /> },
                        { id: "cars", path: "/cars", label: "navbar.carRental", icon: <DirectionsCarRounded sx={{ fontSize: 26 }} /> },
                        { id: "packages", path: "/packages", label: "navbar.packages", icon: <LuggageRounded sx={{ fontSize: 26 }} /> },
                        { id: "activities", path: "/activities", label: "navbar.activities", icon: <LocalActivityRounded sx={{ fontSize: 26 }} /> },
                        { id: "bookings", path: "/check-booking", label: "navbar.fetchBooking", icon: <AssignmentRounded sx={{ fontSize: 26 }} /> },
                    ].map((tab) => {
                        const isActive = tab.id === "hotels";
                        return (
                            <Box
                                key={tab.id}
                                onClick={() => navigate(tab.path)}
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    px: { xs: 3, md: 4 },
                                    pt: 2.5,
                                    pb: 1.5,
                                    cursor: "pointer",
                                    color: isActive ? "#007BFF" : "#64748b",
                                    position: "relative",
                                    "&:after": {
                                        content: '""',
                                        position: "absolute",
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        height: "3px",
                                        bgcolor: isActive ? "#007BFF" : "transparent",
                                        transition: "background-color 0.2s ease",
                                    },
                                    "&:hover": {
                                        color: isActive ? "#007BFF" : "#0f172a",
                                    },
                                    transition: "color 0.2s ease",
                                }}
                            >
                                <Box sx={{ mb: 0.5, display: 'flex' }}>{tab.icon}</Box>
                                <Typography sx={{ fontWeight: isActive ? 700 : 500, fontSize: "1rem", whiteSpace: "nowrap" }}>
                                    {t(tab.label)}
                                </Typography>
                            </Box>
                        );
                    })}
                </Box>

                <form onSubmit={handleSearch}>
                    <Stack spacing={2.5} sx={{ p: { xs: 3, md: 4 } }}>

                        {/* ── Top bar: Amenities selector (right-aligned, compact) ── */}
                        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                            <Box
                                sx={{
                                    bgcolor: "#f8fafc",
                                    p: 0.5,
                                    px: 2,
                                    borderRadius: "16px",
                                    border: "1px solid #e2e8f0",
                                    transition: "all 0.2s ease",
                                    height: "56px",
                                    display: "flex",
                                    alignItems: "center",
                                    width: { xs: "100%", sm: 320 },
                                    "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                                }}
                            >
                                <Autocomplete
                                    multiple
                                    options={AMENITIES_LIST}
                                    disableCloseOnSelect
                                    size="small"
                                    value={params.amenities}
                                    onChange={(_e, newValue) => dispatch(setAmenities(newValue))}
                                    getOptionLabel={(option) => option.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={<CheckBoxOutlineBlankIcon fontSize="small" />}
                                                checkedIcon={<CheckBoxIcon fontSize="small" />}
                                                checked={selected}
                                                sx={{ mr: 1 }}
                                            />
                                            {option.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                        </li>
                                    )}
                                    renderTags={(selected, getTagProps) =>
                                        selected.map((option, index) => (
                                            <Chip
                                                label={option.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                                {...getTagProps({ index })}
                                                size="small"
                                                sx={{
                                                    bgcolor: "rgba(239,119,34,0.08)",
                                                    color: "#EF7722",
                                                    fontWeight: 700,
                                                    fontSize: "1rem",
                                                    borderRadius: "6px",
                                                    height: 24,
                                                }}
                                            />
                                        ))
                                    }
                                    renderInput={(autocompleteParams) => (
                                        <TextField
                                            {...autocompleteParams}
                                            size="small"
                                            placeholder={params.amenities.length === 0 ? "Amenities (optional)" : ""}
                                            variant="standard"
                                            InputProps={{
                                                ...autocompleteParams.InputProps,
                                                disableUnderline: true,
                                            }}
                                            sx={{
                                                '& .MuiInputBase-input': {
                                                    fontSize: '0.85rem',
                                                    fontWeight: 600,
                                                },
                                            }}
                                        />
                                    )}
                                    sx={{ width: "100%" }}
                                />
                            </Box>
                        </Box>

                        {/* ── Main row: City + Radius + Dates + Guests + Rooms + Search ── */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "2fr 0.8fr 1.5fr 0.7fr 0.7fr auto" },
                                gap: { xs: 2, lg: 1.5 },
                                alignItems: "center",
                            }}
                        >
                            {/* City / Destination */}
                            <Box
                                sx={{
                                    bgcolor: "#f8fafc",
                                    p: 0.5,
                                    borderRadius: "16px",
                                    border: "1px solid #e2e8f0",
                                    transition: "all 0.2s ease",
                                    "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                                }}
                            >
                                <LocationAutocomplete
                                    options={citySuggestions}
                                    onChange={handleCityChange}
                                    onInputChange={handleCityInputChange}
                                    inputValue={cityInput}
                                    value={citySuggestions.find((s: any) => s.iata === params.cityCode) || null}
                                    loading={cityLoading}
                                    inputLabel=""
                                    placeholder={t("hotelSearch.cityPlaceholder")}
                                    size="small"
                                />
                            </Box>

                            {/* Radius */}
                            <Box
                                sx={{
                                    bgcolor: "#f8fafc",
                                    p: 0.5,
                                    borderRadius: "16px",
                                    border: "1px solid #e2e8f0",
                                    height: "56px",
                                    display: "flex",
                                    alignItems: "center",
                                    px: 2,
                                    transition: "all 0.2s ease",
                                    "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                                }}
                            >
                                <TextField
                                    type="number"
                                    value={params.radius}
                                    onChange={(e) => dispatch(setRadius(Number(e.target.value)))}
                                    size="small"
                                    fullWidth
                                    placeholder="Radius (km)"
                                    variant="standard"
                                    InputProps={{ disableUnderline: true }}
                                    sx={{
                                        '& .MuiInputBase-input': {
                                            fontSize: '0.95rem',
                                            fontWeight: 600,
                                            color: '#0f172a',
                                        },
                                    }}
                                />
                            </Box>

                            {/* Check-in / Check-out */}
                            <Box
                                sx={{
                                    bgcolor: "#f8fafc",
                                    p: { xs: 1.5, md: 0.5 },
                                    borderRadius: "16px",
                                    border: "1px solid #e2e8f0",
                                    height: { xs: "auto", md: "56px" },
                                    display: "flex",
                                    alignItems: "center",
                                    transition: "all 0.2s ease",
                                    "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                                }}
                            >
                                <DateRangePicker
                                    startDate={params.checkInDate ? new Date(params.checkInDate) : null}
                                    setStartDate={(e) => dispatch(setCheckInDate(e ? format(e, "yyyy-MM-dd") : null))}
                                    endDate={params.checkOutDate ? new Date(params.checkOutDate) : null}
                                    setEndDate={(e) => dispatch(setCheckOutDate(e ? format(e, "yyyy-MM-dd") : null))}
                                />
                            </Box>

                            {/* Guests */}
                            <Box
                                sx={{
                                    bgcolor: "#f8fafc",
                                    p: 0.5,
                                    borderRadius: "16px",
                                    border: "1px solid #e2e8f0",
                                    height: "56px",
                                    display: "flex",
                                    alignItems: "center",
                                    px: 2,
                                    transition: "all 0.2s ease",
                                    "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                                }}
                            >
                                <TextField
                                    type="number"
                                    value={params.guests}
                                    onChange={(e) => dispatch(setGuests(Number(e.target.value)))}
                                    size="small"
                                    fullWidth
                                    placeholder={t("hotelSearch.guests")}
                                    variant="standard"
                                    InputProps={{ disableUnderline: true }}
                                    sx={{
                                        '& .MuiInputBase-input': {
                                            fontSize: '0.95rem',
                                            fontWeight: 600,
                                            color: '#0f172a',
                                        },
                                    }}
                                />
                            </Box>

                            {/* Rooms */}
                            <Box
                                sx={{
                                    bgcolor: "#f8fafc",
                                    p: 0.5,
                                    borderRadius: "16px",
                                    border: "1px solid #e2e8f0",
                                    height: "56px",
                                    display: "flex",
                                    alignItems: "center",
                                    px: 2,
                                    transition: "all 0.2s ease",
                                    "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                                }}
                            >
                                <TextField
                                    type="number"
                                    value={params.roomsQuantity}
                                    onChange={(e) => dispatch(setRoomsQuantity(Number(e.target.value)))}
                                    size="small"
                                    fullWidth
                                    placeholder={t("hotelSearch.rooms")}
                                    variant="standard"
                                    InputProps={{ disableUnderline: true }}
                                    sx={{
                                        '& .MuiInputBase-input': {
                                            fontSize: '0.95rem',
                                            fontWeight: 600,
                                            color: '#0f172a',
                                        },
                                    }}
                                />
                            </Box>

                            {/* Search Button */}
                            <Button
                                variant="contained"
                                type="submit"
                                disabled={!params.cityCode || !params.checkInDate || !params.checkOutDate || buttonLoading}
                                sx={{
                                    height: { xs: "56px", md: "56px" },
                                    px: 4,
                                    borderRadius: "16px",
                                    textTransform: "none",
                                    fontSize: "1.05rem",
                                    fontWeight: 800,
                                    bgcolor: "#EF7722",
                                    color: "#fff",
                                    boxShadow: "0 8px 24px rgba(239, 119, 34, 0.3)",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        bgcolor: "#d6651a",
                                        boxShadow: "0 12px 32px rgba(239, 119, 34, 0.4)",
                                        transform: "translateY(-2px)",
                                    },
                                    "&:disabled": {
                                        bgcolor: "#cbd5e1",
                                        color: "#94a3b8",
                                        boxShadow: "none",
                                    },
                                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                }}
                            >
                                {buttonLoading ? <CircularProgress size={24} color="inherit" /> : t("hotelSearch.searchHotels")}
                            </Button>
                        </Box>
                    </Stack>
                </form>
            </Paper>
        </Box>
    );
}

export default HotelSearchBar;
