import React, { useEffect, useState } from "react";
import { Box, Button, Typography, Paper, CircularProgress, TextField, MenuItem, Select, Chip, OutlinedInput, useTheme, useMediaQuery, Autocomplete, Checkbox } from "@mui/material";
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
import { formatDateISO } from "../../utils/dateFormatter";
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
            <form onSubmit={handleSearch}>
                <Box sx={{
                    display: "flex",
                    gap: { xs: 0.75, sm: 1, md: 2 },
                    alignItems: "flex-end",
                    flexWrap: "wrap",
                }}>
                    <Box sx={{
                        flex: { xs: "1 1 100%", sm: "1 1 100px" },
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
                    {/* Amenities */}
                    <Box sx={{
                        flex: { xs: "1 1 100%", sm: "1 1 50px" },
                        minWidth: { xs: "100%", sm: "200px" }
                    }}>
                        <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 1.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                            {t("hotelSearch.amenities")}
                        </Typography>

                        <Autocomplete
                            multiple
                            options={AMENITIES_LIST}
                            disableCloseOnSelect
                            value={params.amenities}
                            onChange={(e, newValue) => dispatch(setAmenities(newValue))}
                            getOptionLabel={(option) => option}
                            renderOption={(props, option, { selected }) => (
                                <li {...props}>
                                    <Checkbox
                                        icon={<CheckBoxOutlineBlankIcon fontSize="small" />}
                                        checkedIcon={<CheckBoxIcon fontSize="small" />}
                                        checked={selected}
                                        sx={{ mr: 1 }}
                                    />
                                    {option}
                                </li>
                            )}
                            renderTags={(selected, getTagProps) =>
                                selected.map((option, index) => (
                                    <Chip
                                        variant="outlined"
                                        label={option}
                                        {...getTagProps({ index })}
                                        size="small"
                                    />
                                ))
                            }
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    size="small"
                                    // label="Amenities"
                                    placeholder="Select amenities"
                                />
                            )}
                            sx={{ width: "100%" }}
                        />
                    </Box>

                    <Box sx={{
                        flex: { xs: "1 1 100%", sm: "1 1 50px" },
                        minWidth: { xs: "100%", sm: "200px" }
                    }}>
                        <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                            {t("hotelSearch.checkIn")} / {t("hotelSearch.checkOut")}
                        </Typography>
                        <DateRangePicker
                            startDate={params.checkInDate ? new Date(params.checkInDate) : null}
                            setStartDate={(e) => {
                                console.log("set check-in date: ", e);
                                return dispatch(setCheckInDate(e ? format(e, "yyyy-MM-dd") : null));
                            }}
                            endDate={params.checkOutDate ? new Date(params.checkOutDate) : null}
                            setEndDate={(e) => {
                                console.log("end date: ", e);
                                return dispatch(setCheckOutDate(e ? format(e, "yyyy-MM-dd") : null));
                            }}
                            fontSize={inputFontSize}
                        // oneWay={false}
                        />
                    </Box>

                    <Box sx={{
                        flex: { xs: "1 1 45%", sm: "0 0 100px" },
                        minWidth: { xs: "45%", sm: "100px" }
                    }}>
                        <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                            {/* {t("Guests")} */}
                            {t("hotelSearch.guests")}
                        </Typography>
                        <TextField
                            type="number"
                            value={params.guests}
                            onChange={(e) => dispatch(setGuests(Number(e.target.value)))}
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

                    <Box sx={{
                        flex: { xs: "1 1 45%", sm: "0 0 100px" },
                        minWidth: { xs: "45%", sm: "100px" }
                    }}>
                        <Typography variant="caption" sx={{ mb: { xs: 0.15, sm: 0.5 }, fontWeight: 500, display: "block", fontSize: { xs: '0.55rem', sm: '0.75rem' } }}>
                            {/* {t("Guests")} */}
                            {t("hotelSearch.rooms")}
                        </Typography>
                        <TextField
                            type="number"
                            value={params.roomsQuantity}
                            onChange={(e) => dispatch(setRoomsQuantity(Number(e.target.value)))}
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

                    <Button
                        variant="contained"
                        size="small"
                        type="submit"
                        // onClick={handleSearch}
                        disabled={!params.cityCode || !params.checkInDate || !params.checkOutDate || buttonLoading}
                        fullWidth={isSmallScreen}
                        sx={{
                            minWidth: { xs: "100%", sm: "120px" },
                            width: { xs: "100%", sm: "auto" },
                            height: { xs: "34px", sm: "40px" },
                            borderRadius: { xs: 1.25, sm: 2 },
                            textTransform: "none",
                            fontSize: { xs: "0.7rem", sm: "0.875rem" },
                            fontWeight: 600,
                            color: { ":disabled": "red" },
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
            </form>
        </Paper>
    );
}

export default HotelSearchBar;
