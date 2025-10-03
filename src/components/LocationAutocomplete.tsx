import { Autocomplete, CircularProgress, Box, Typography } from "@mui/material";
import { TextField } from "@mui/material";
import axiosInstance from "../config/api/axios.config";
import { useState } from "react";
import LocationCityIcon from '@mui/icons-material/LocationCity';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

interface LocationAutocompleteProps {
    options: any[];
    onChange: (event: React.SyntheticEvent, value: any) => void;
    onInputChange: (event: React.SyntheticEvent, value: string, reason: string) => void;
    inputValue: string;
    value: any;
    loading: boolean;
    inputLabel: string;
}

function LocationAutocomplete({
    options,
    onChange,
    onInputChange,
    inputValue,
    value,
    loading,
    inputLabel,
}: LocationAutocompleteProps) {
    return (
         <Autocomplete
            fullWidth
            freeSolo
            options={options}
            // groupBy={(option) => <Typography variant="subtitle1">{option.city}</Typography>}
            getOptionLabel={(option) => 
                !option ? "" 
                : typeof option === "string" ? option 
                : `${option?.iata} - ${option?.name}`
            }
            filterOptions={(x) => x}
            inputValue={inputValue}
            onInputChange={onInputChange}
            onChange={onChange}
            value={value}
            renderOption={(props, option) => {
                const isParentCity = option.subType === "CITY" && option.groupData && option.groupData.length > 0;
                const isChildAirport = option.subType === "AIRPORT";
                
                return (
                    <li 
                        {...props} 
                        style={{ 
                            paddingLeft: isChildAirport ? '40px' : '16px',
                            paddingTop: isParentCity ? '12px' : '8px',
                            paddingBottom: isParentCity ? '8px' : '8px',
                            fontWeight: isParentCity ? 'bold' : 'normal',
                            fontSize: isParentCity ? '0.9rem' : '0.875rem',
                            color: isParentCity ? '#666' : 'inherit',
                            backgroundColor: isParentCity ? '#f5f5f5' : 'transparent',
                            borderBottom: isParentCity ? '1px solid #e0e0e0' : 'none',
                            cursor: isParentCity ? 'default' : 'pointer',
                            pointerEvents: isParentCity ? 'none' : 'auto',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        {/* Icon */}
                        <Box sx={{ display: 'flex', alignItems: 'center', minWidth: '24px' }}>
                            {isParentCity ? (
                                <LocationCityIcon sx={{ fontSize: '18px', color: '#666' }} />
                            ) : isChildAirport ? (
                                <FlightTakeoffIcon sx={{ fontSize: '16px', color: '#1976d2' }} />
                            ) : null}
                        </Box>
                        
                        {/* Text Content */}
                        <Box sx={{ flex: 1 }}>
                            {isParentCity ? (
                                <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#666' }}>
                                    {option.name} ({option.iata})
                                </Typography>
                            ) : (
                                <Typography variant="body2">
                                    {option.name} ({option.iata})
                                    {option.city && ` - ${option.city}`}
                                </Typography>
                            )}
                        </Box>
                    </li>
                );
            }}
            renderInput={(params) => (
                <TextField {...params} 
                    label={inputLabel}
                    required
                    slotProps={{
                        input: {
                            ...params.InputProps,
                            endAdornment: (
                                <>
                                {loading ? <CircularProgress size={20} /> : null}
                                {params.InputProps.endAdornment}
                                </>
                            ),
                        }
                    }}         
                />
            )}
        />
    );
}

export default LocationAutocomplete;