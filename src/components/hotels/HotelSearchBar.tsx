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
    setRoomQuantity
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

// Shared pill container style for every input field
const pillSx = {
    display: "flex",
    alignItems: "center",
    bgcolor: "#f8fafc",
    borderRadius: "14px",
    border: "1.5px solid #e2e8f0",
    height: "52px",
    px: 1.5,
    gap: 0.75,
    transition: "all 0.2s ease",
    "&:focus-within": {
        borderColor: "#EF7722",
        bgcolor: "#fff",
        boxShadow: "0 0 0 3px rgba(239,119,34,0.12)",
    },
};

const inputSx = {
    "& .MuiInputBase-input": {
        fontSize: "0.875rem",
        fontWeight: 600,
        color: "#0f172a",
    },
};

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
            });
    };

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
                    overflow: "hidden",
                }}
            >
                {/* ── Navigation Tabs ── */}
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
                        { id: "flights", path: "/", label: "navbar.searchFlight", icon: <FlightRounded sx={{ fontSize: 22, transform: "rotate(45deg)" }} /> },
                        { id: "hotels", path: "/hotels", label: "navbar.hotelSearch", icon: <HotelRounded sx={{ fontSize: 22 }} /> },
                        { id: "cars", path: "/cars", label: "navbar.carRental", icon: <DirectionsCarRounded sx={{ fontSize: 22 }} /> },
                        { id: "packages", path: "/packages", label: "navbar.packages", icon: <LuggageRounded sx={{ fontSize: 22 }} /> },
                        { id: "activities", path: "/activities", label: "navbar.activities", icon: <LocalActivityRounded sx={{ fontSize: 22 }} /> },
                        { id: "bookings", path: "/check-booking", label: "navbar.fetchBooking", icon: <AssignmentRounded sx={{ fontSize: 22 }} /> },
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
                                    px: { xs: 2.5, md: 3.5 },
                                    pt: 2,
                                    pb: 1.25,
                                    cursor: "pointer",
                                    color: isActive ? "#007BFF" : "#64748b",
                                    position: "relative",
                                    "&:after": {
                                        content: '""',
                                        position: "absolute",
                                        bottom: 0, left: 0, right: 0,
                                        height: "3px",
                                        bgcolor: isActive ? "#007BFF" : "transparent",
                                        transition: "background-color 0.2s ease",
                                    },
                                    "&:hover": { color: isActive ? "#007BFF" : "#0f172a" },
                                    transition: "color 0.2s ease",
                                }}
                            >
                                <Box sx={{ mb: 0.4, display: "flex" }}>{tab.icon}</Box>
                                <Typography sx={{ fontWeight: isActive ? 700 : 500, fontSize: "0.875rem", whiteSpace: "nowrap" }}>
                                    {t(tab.label)}
                                </Typography>
                            </Box>
                        );
                    })}
                </Box>

                {/* ── Search Form ── */}
                <form onSubmit={handleSearch}>
                    <Box sx={{ p: { xs: 2.5, md: 3 } }}>

                        {/* ── Row 1: City | Dates | Guests | Rooms | Radius | Search ── */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "1fr 1fr",
                                    lg: "2fr 1.8fr 0.7fr 0.7fr 0.8fr auto",
                                },
                                gap: { xs: 1.5, lg: 1.25 },
                                alignItems: "center",
                                mb: 1.5,
                            }}
                        >
                            {/* City */}
                            <Box sx={{ ...pillSx, gap: 1 }}>
                                <LocationCityIcon sx={{ color: "#94a3b8", fontSize: 18, flexShrink: 0 }} />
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

                            {/* Check-in / Check-out */}
                            <Box sx={{ ...pillSx, overflow: "hidden", gap: 0 }}>
                                <DateRangePicker
                                    startDate={params.checkInDate ? new Date(params.checkInDate) : null}
                                    setStartDate={(e) => dispatch(setCheckInDate(e ? format(e, "yyyy-MM-dd") : null))}
                                    endDate={params.checkOutDate ? new Date(params.checkOutDate) : null}
                                    setEndDate={(e) => dispatch(setCheckOutDate(e ? format(e, "yyyy-MM-dd") : null))}
                                />
                            </Box>

                            {/* Guests */}
                            <Box sx={pillSx}>
                                <Typography sx={{ fontSize: "1rem", lineHeight: 1, flexShrink: 0 }}>👤</Typography>
                                <TextField
                                    type="number"
                                    value={params.guests}
                                    onChange={(e) => dispatch(setGuests(Number(e.target.value)))}
                                    size="small"
                                    fullWidth
                                    placeholder={t("hotelSearch.guests")}
                                    variant="standard"
                                    InputProps={{ disableUnderline: true }}
                                    sx={inputSx}
                                />
                            </Box>

                            {/* Rooms */}
                            <Box sx={pillSx}>
                                <Typography sx={{ fontSize: "1rem", lineHeight: 1, flexShrink: 0 }}>🛏</Typography>
                                <TextField
                                    type="number"
                                    value={params.roomQuantity}
                                    onChange={(e) => dispatch(setRoomQuantity(Number(e.target.value)))}
                                    size="small"
                                    fullWidth
                                    placeholder={t("hotelSearch.rooms")}
                                    variant="standard"
                                    InputProps={{ disableUnderline: true }}
                                    sx={inputSx}
                                />
                            </Box>

                            {/* Radius */}
                            <Box sx={pillSx}>
                                <Typography sx={{ fontSize: "1rem", lineHeight: 1, flexShrink: 0 }}>📍</Typography>
                                <TextField
                                    type="number"
                                    value={params.radius}
                                    onChange={(e) => dispatch(setRadius(Number(e.target.value)))}
                                    size="small"
                                    fullWidth
                                    placeholder="Radius (km)"
                                    variant="standard"
                                    InputProps={{ disableUnderline: true }}
                                    sx={inputSx}
                                />
                            </Box>

                            {/* Search Button */}
                            <Button
                                variant="contained"
                                type="submit"
                                disabled={!params.cityCode || !params.checkInDate || !params.checkOutDate || buttonLoading}
                                startIcon={!buttonLoading && <SearchIcon />}
                                sx={{
                                    height: "52px",
                                    px: { xs: 4, lg: 3 },
                                    borderRadius: "14px",
                                    textTransform: "none",
                                    fontSize: "0.925rem",
                                    fontWeight: 700,
                                    bgcolor: "#EF7722",
                                    color: "#fff",
                                    boxShadow: "0 6px 20px rgba(239,119,34,0.28)",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        bgcolor: "#D65A0A",
                                        boxShadow: "0 10px 28px rgba(239,119,34,0.38)",
                                        transform: "translateY(-1px)",
                                    },
                                    "&:disabled": {
                                        bgcolor: "#cbd5e1",
                                        color: "#94a3b8",
                                        boxShadow: "none",
                                    },
                                    transition: "all 0.25s ease",
                                }}
                            >
                                {buttonLoading ? <CircularProgress size={22} color="inherit" /> : t("hotelSearch.searchHotels")}
                            </Button>
                        </Box>

                        {/* ── Row 2: Amenities (full-width) ── */}
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                bgcolor: "#f8fafc",
                                borderRadius: "14px",
                                border: "1.5px solid #e2e8f0",
                                minHeight: "48px",
                                px: 1.75,
                                gap: 1,
                                transition: "all 0.2s ease",
                                "&:focus-within": {
                                    borderColor: "#EF7722",
                                    bgcolor: "#fff",
                                    boxShadow: "0 0 0 3px rgba(239,119,34,0.12)",
                                },
                            }}
                        >
                            <Typography sx={{ fontSize: "1rem", lineHeight: 1, flexShrink: 0 }}>✨</Typography>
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
                                                bgcolor: "rgba(239,119,34,0.09)",
                                                color: "#EF7722",
                                                fontWeight: 700,
                                                fontSize: "0.72rem",
                                                borderRadius: "6px",
                                                height: 22,
                                                border: "1px solid rgba(239,119,34,0.2)",
                                            }}
                                        />
                                    ))
                                }
                                renderInput={(autocompleteParams) => (
                                    <TextField
                                        {...autocompleteParams}
                                        placeholder={params.amenities.length === 0 ? "Amenities (optional)" : ""}
                                        variant="standard"
                                        InputProps={{ ...autocompleteParams.InputProps, disableUnderline: true }}
                                        sx={{
                                            "& .MuiInputBase-input": {
                                                fontSize: "0.875rem",
                                                fontWeight: 500,
                                                color: "#0f172a",
                                            },
                                        }}
                                    />
                                )}
                                sx={{ flex: 1 }}
                            />
                        </Box>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
}

export default HotelSearchBar;
