import React, { useState } from "react";
import { Box, Button, Typography, Paper, CircularProgress, TextField, MenuItem, Select, Chip, OutlinedInput, useTheme, useMediaQuery } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationCityIcon from '@mui/icons-material/LocationCity';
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
    setError
} from "../../redux/slices/hotelSearchSlice";
import { useNavigate } from "react-router-dom";
import { createDebouncedFetcher } from "../../utils";
import { useTranslation } from "react-i18next";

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

    const [buttonLoading, setButtonLoading] = useState(false);
    const [amenitiesOpen, setAmenitiesOpen] = useState(false);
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
    };

    const handleSearch = async () => {
        if (!params.cityCode) return;

        setButtonLoading(true);
        dispatch(setLoading(true));
        dispatch(setError(null));

        // Navigate to results page if needed, for now just search
        // navigate("/hotel-results");

        dispatch(searchHotels(params)).unwrap()
            .then(() => {
                console.log('hotel search completed');
            })
            .catch((err: any) => {
                console.error("something went wrong with hotel search: ", err);
            })
            .finally(() => {
                setButtonLoading(false);
                dispatch(setLoading(false));
            });
    };

    return (
        <Paper
            elevation={0}
            sx={{
                p: { xs: 0.75, sm: 3, md: 4 },
                borderRadius: { xs: 1.5, sm: 3 },
                bgcolor: "white",
                maxWidth: "1400px",
                width: "100%",
                boxShadow: 'none',
                border: '1px solid',
                borderColor: 'grey.300',
            }}
        >
            <Box sx={{
                display: "flex",
                gap: { xs: 0.75, sm: 2, md: 3 },
                alignItems: "flex-end",
                flexWrap: "wrap",
            }}>
                {/* City Search */}
                <Box sx={{
                    flex: { xs: "1 1 100%", sm: "1 1 300px" },
                    minWidth: { xs: "100%", sm: "200px" }
                }}>
                    <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                        {t("hotelSearch.city")}
                    </Typography>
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
                        fontSize={inputFontSize}
                        icon={<LocationCityIcon sx={{ mr: { xs: 0.25, sm: 0.5 }, color: "action.active", fontSize: { xs: 16, sm: 18 } }} />}
                    />
                </Box>

                {/* Radius */}
                <Box sx={{
                    flex: { xs: "1 1 45%", sm: "0 0 100px" },
                    minWidth: { xs: "45%", sm: "100px" }
                }}>
                    <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                        {t("hotelSearch.radius")}
                    </Typography>
                    <TextField
                        type="number"
                        value={params.radius}
                        onChange={(e) => dispatch(setRadius(Number(e.target.value)))}
                        size="small"
                        fullWidth
                        sx={{
                            '& .MuiInputBase-input': {
                                fontSize: inputFontSize,
                                padding: { xs: '5px 8px', sm: '10px 14px' }
                            }
                        }}
                    />
                </Box>

                {/* Radius Unit */}
                <Box sx={{
                    flex: { xs: "1 1 45%", sm: "0 0 100px" },
                    minWidth: { xs: "45%", sm: "100px" }
                }}>
                    <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                        {t("hotelSearch.unit")}
                    </Typography>
                    <Select
                        value={params.radiusUnit}
                        onChange={(e) => dispatch(setRadiusUnit(e.target.value as 'KM' | 'MILE'))}
                        size="small"
                        fullWidth
                        sx={{
                            fontSize: inputFontSize,
                            '& .MuiSelect-select': {
                                padding: { xs: '5px 8px', sm: '10px 14px' }
                            }
                        }}
                    >
                        <MenuItem value="KM">KM</MenuItem>
                        <MenuItem value="MILE">MILE</MenuItem>
                    </Select>
                </Box>

                {/* Amenities */}
                <Box sx={{
                    flex: { xs: "1 1 100%", sm: "1 1 300px" },
                    minWidth: { xs: "100%", sm: "200px" }
                }}>
                    <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                        {t("hotelSearch.amenities")}
                    </Typography>


                    <Select
                        multiple
                        open={amenitiesOpen}
                        onOpen={() => setAmenitiesOpen(true)}
                        onClose={() => setAmenitiesOpen(false)}
                        value={params.amenities}
                        onChange={(e) => {
                            const value = e.target.value;
                            dispatch(setAmenities(typeof value === 'string' ? value.split(',') : value));
                            setAmenitiesOpen(false);
                        }}
                        input={<OutlinedInput size="small" />}
                        renderValue={(selected) => (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {selected.map((value) => (
                                    <Chip
                                        key={value}
                                        label={value}
                                        size="small"
                                        onDelete={() => {
                                            dispatch(setAmenities(params.amenities.filter((item) => item !== value)));
                                        }}
                                        onMouseDown={(event) => {
                                            event.stopPropagation();
                                        }}
                                        sx={{ height: 20, fontSize: '0.65rem' }}
                                    />
                                ))}
                            </Box>
                        )}
                        fullWidth
                        sx={{
                            '& .MuiSelect-select': {
                                padding: { xs: '5px 8px', sm: '10px 14px' },
                                minHeight: { xs: '32px', sm: '40px' }
                            }
                        }}
                    >
                        {AMENITIES_LIST.map((amenity) => (
                            <MenuItem key={amenity} value={amenity} sx={{ fontSize: '0.875rem' }}>
                                {amenity}
                            </MenuItem>
                        ))}
                    </Select>
                </Box>

                {/* Search Button */}
                <Button
                    variant="contained"
                    size="small"
                    onClick={handleSearch}
                    disabled={!params.cityCode || buttonLoading}
                    fullWidth={isSmallScreen}
                    sx={{
                        minWidth: { xs: "100%", sm: "120px" },
                        width: { xs: "100%", sm: "auto" },
                        height: { xs: "34px", sm: "40px" },
                        borderRadius: { xs: 1.25, sm: 2 },
                        textTransform: "none",
                        fontSize: { xs: "0.7rem", sm: "0.875rem" },
                        fontWeight: 600,
                        flex: { xs: "1 1 100%", sm: "0 0 auto" },
                        mt: { xs: 0.25, sm: 0 },
                        px: { xs: 1.25, sm: 2 },
                        py: { xs: 0.25, sm: 0.5 }
                    }}
                    startIcon={
                        buttonLoading ? (
                            <CircularProgress size={isSmallScreen ? 12 : 16} color="inherit" />
                        ) : (
                            <SearchIcon sx={{ fontSize: { xs: 14, sm: 18 } }} />
                        )
                    }
                >
                    {buttonLoading ? t("hotelSearch.searching") : t("hotelSearch.searchHotels")}
                </Button>
            </Box>
        </Paper>
    );
}

export default HotelSearchBar;
