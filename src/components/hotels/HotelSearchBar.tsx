import React, { useState } from "react";
import { Box, Button, Typography, Paper, CircularProgress, TextField, Chip, useTheme, Autocomplete, Checkbox, Stack } from "@mui/material";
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
    setAmenities,
    setLoading,
    setError,
    setCheckInDate,
    setCheckOutDate,
    setLang,
    setCurrency,
    setResidenceCountry,
} from "../../redux/slices/hotelSearchSlice";
import { useNavigate } from "react-router-dom";
import { createDebouncedFetcher } from "../../utils";
import { useTranslation } from "react-i18next";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import DateRangePicker from "../commons/DateRangePicker";
import { format } from "date-fns";
import HotelGuestRoomSelector from "./HotelGuestRoomSelector";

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
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { params, cityInput, citySuggestions, cityLoading } =
        useAppSelector((state) => state.hotelSearch);
    const { language, currency } =
        useAppSelector((state) => state.preferences);

    const [buttonLoading, setButtonLoading] = useState(false);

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

    const handleSearch = async () => {
        if (!params.cityCode) return;

        setButtonLoading(true);
        dispatch(setLoading(true));
        dispatch(setError(null));

        dispatch(searchHotels(params)).unwrap()
            .then(() => {
                setButtonLoading(false);
            })
            .catch((err: any) => {
                console.error("something went wrong with hotel search: ", err);
                setButtonLoading(false);
            })
            .finally(() => {
                dispatch(setLoading(false));
                navigate("/hotels/results");
            });
    };

    return (
        <Box sx={{ width: "100%", maxWidth: "1400px", mx: "auto", position: "relative", zIndex: 2 }}>
            <Paper
                elevation={0}
                sx={{
                    borderRadius: { xs: "24px", md: "20px" },
                    bgcolor: "#ffffff40",
                    width: "100%",
                    boxShadow: "0 24px 48px rgba(0,0,0,0.08)",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Main Navigation Tabs */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: { xs: "flex-start", md: "center" },
                        overflowX: "auto",
                        "&::-webkit-scrollbar": { display: "none" },
                        position: "relative",
                        paddingBottom: "1px",
                        "&:after": {
                            content: '""',
                            position: "absolute",
                            bottom: 0,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "80%",
                            height: "1px",
                            bgcolor: "#e2e8f0",
                        },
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
                                    pt: 1,
                                    pb: 1,
                                    cursor: "pointer",
                                    color: isActive ? theme.palette.primary.main : "#ededed",
                                    position: "relative",
                                    "&:after": {
                                        content: '""',
                                        position: "absolute",
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        height: "3px",
                                        bgcolor: isActive ? theme.palette.primary.main : "transparent",
                                        transition: "background-color 0.2s ease",
                                    },
                                    "&:hover": {
                                        color: isActive ? theme.palette.primary.dark : theme.palette.primary.main,
                                    },
                                    transition: "color 0.2s ease",
                                }}
                            >
                                <Box sx={{ mb: 0, display: 'flex' }}>{tab.icon}</Box>
                                <Typography sx={{ fontWeight: isActive ? 700 : 500, fontSize: "1rem", whiteSpace: "nowrap" }}>
                                    {t(tab.label)}
                                </Typography>
                            </Box>
                        );
                    })}
                </Box>

                <Stack spacing={1} sx={{ px: { xs: 2 }, py: { xs: 2, md: 2 } }}>
                    {/* Search Inputs Grid */}
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", lg: "4.5fr 2fr 2fr 1.5fr auto" },
                            gap: { xs: 0.5, md: 1 },
                            alignItems: "center",
                        }}
                    >
                        {/* Destination */}
                        <Box
                            sx={{
                                bgcolor: "#f8fafc",
                                p: 0.5,
                                borderRadius: "16px",
                                border: "1px solid #e2e8f0",
                                height: { xs: "auto", md: "56px" },
                                display: "flex",
                                alignItems: "center",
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
                                placeholder={t("hotelSearch.cityPlaceholder", "Destination")}
                                size="small"
                                sx={{ flex: 1 }}
                            />
                        </Box>

                        {/* Dates */}
                        <Box
                            sx={{
                                bgcolor: "#f8fafc",
                                p: { xs: 1.5, md: 0 },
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

                        {/* Travelers & Rooms */}
                        <Box
                            sx={{
                                bgcolor: "#f8fafc",
                                borderRadius: "16px",
                                border: "1px solid #e2e8f0",
                                height: { xs: "56px", md: "56px" },
                                display: "flex",
                                alignItems: "center",
                                transition: "all 0.2s ease",
                                "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                            }}
                        >
                            <HotelGuestRoomSelector />
                        </Box>

                        {/* Radius */}
                        <Box
                            sx={{
                                bgcolor: "#f8fafc",
                                p: 0.5,
                                borderRadius: "16px",
                                border: "1px solid #e2e8f0",
                                height: { xs: "56px", md: "56px" },
                                display: "flex",
                                alignItems: "center",
                                transition: "all 0.2s ease",
                                px: 2,
                                "&:focus-within": { borderColor: "#EF7722", bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)" },
                            }}
                        >
                            <Typography sx={{ fontSize: "1rem", lineHeight: 1, flexShrink: 0, mr: 1 }}>📍</Typography>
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
                                    "& .MuiInputBase-input": {
                                        fontSize: "0.875rem",
                                        fontWeight: 600,
                                        color: "#0f172a",
                                    },
                                }}
                            />
                        </Box>

                        <Button
                            variant="contained"
                            onClick={handleSearch}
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
                            {buttonLoading ? <CircularProgress size={24} color="inherit" /> : t("hotelSearch.searchHotels", "Search")}
                        </Button>
                    </Box>

                    {/* Amenities Row */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            bgcolor: "#f8fafc",
                            borderRadius: "16px",
                            border: "1px solid #e2e8f0",
                            minHeight: "48px",
                            px: 1.75,
                            gap: 1,
                            transition: "all 0.2s ease",
                            "&:focus-within": {
                                borderColor: "#EF7722",
                                bgcolor: "#fff",
                                boxShadow: "0 0 0 4px rgba(239, 119, 34, 0.1)",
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
                            renderOption={(props, option, { selected }) => {
                                const { key, ...optionProps } = props;
                                return (
                                    <li key={key} {...optionProps}>
                                        <Checkbox
                                            icon={<CheckBoxOutlineBlankIcon fontSize="small" />}
                                            checkedIcon={<CheckBoxIcon fontSize="small" />}
                                            style={{ marginRight: 8 }}
                                            checked={selected}
                                        />
                                        {option.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                    </li>
                                )
                            }}
                            renderTags={(selected, getTagProps) =>
                                selected.map((option, index) => {
                                    const { key, ...tagProps } = getTagProps({ index });
                                    return (
                                        <Chip
                                            key={key}
                                            label={option.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                            {...tagProps}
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
                                    )
                                })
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
                </Stack>
            </Paper>
        </Box>
    );
}

export default HotelSearchBar;
