import { Autocomplete, CircularProgress, Box, Typography, Popper, Paper } from "@mui/material";
import { TextField } from "@mui/material";
import LocationCityIcon from '@mui/icons-material/LocationCity';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SearchIcon from '@mui/icons-material/Search';
import { useState } from 'react';

interface LocationAutocompleteProps {
    options: any[];
    onChange: (event: React.SyntheticEvent, value: any) => void;
    onInputChange: (event: React.SyntheticEvent, value: string, reason: string) => void;
    inputValue: string;
    value: any;
    loading: boolean;
    inputLabel?: string;
    placeholder?: string;
    size?: "small" | "medium";
    sx?: any;
    type?: "from" | "to";
}

function LocationAutocomplete({
    options,
    onChange,
    onInputChange,
    inputValue,
    value,
    loading,
    placeholder,
    sx,
    type = "from"
}: LocationAutocompleteProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Autocomplete
            sx={{
                ...sx,
                '& .MuiAutocomplete-clearIndicator': {
                    color: '#94a3b8',
                    '&:hover': { color: '#ef7722' }
                }
            }}
            fullWidth
            freeSolo
            options={options}
            open={isOpen}
            onOpen={() => setIsOpen(true)}
            onClose={() => setIsOpen(false)}
            getOptionLabel={(option) =>
                !option ? ""
                    : typeof option === "string" ? option
                        : `${option?.iata} - ${option?.name?.split(',')[0]}`
            }
            filterOptions={(x) => x}
            inputValue={inputValue}
            onInputChange={onInputChange}
            onChange={onChange}
            value={value}
            slots={{
                popper: (props: any) => (
                    <Popper
                        {...props}
                        modifiers={[
                            {
                                name: "sameWidth",
                                enabled: false,
                            },
                        ]}
                        style={{
                            width: "auto",
                            minWidth: props.style?.width,
                            zIndex: 1300
                        }}
                        placement="bottom-start"
                    />
                ),
                paper: (props: any) => (
                    <Paper
                        {...props}
                        elevation={0}
                        sx={{
                            mt: 1.5,
                            borderRadius: '20px',
                            border: '1px solid #e2e8f0',
                            boxShadow: 'var(--shadow-xl)',
                            overflow: 'hidden'
                        }}
                    />
                )
            }}
            renderOption={(props, option) => {
                const isParentCity = option.subType === "CITY" && option.groupData && option.groupData.length > 0;
                const isChildAirport = option.subType === "AIRPORT";

                const { key, ...restProps } = props;

                return (
                    <li
                        key={key}
                        {...restProps}
                        style={{
                            paddingLeft: isChildAirport ? '24px' : '16px',
                            paddingTop: '10px',
                            paddingBottom: '10px',
                            fontSize: '0.95rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            borderBottom: '1px solid #f8fafc',
                            transition: 'background 0.2s ease'
                        }}
                    >
                        {/* Icon Container */}
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            bgcolor: isParentCity ? '#f1f5f9' : '#eff6ff'
                        }}>
                            {isParentCity ? (
                                <LocationCityIcon sx={{ fontSize: '18px', color: '#64748b' }} />
                            ) : isChildAirport ? (
                                <FlightTakeoffIcon sx={{ fontSize: '18px', color: '#3b82f6' }} />
                            ) : (
                                <LocationOnIcon sx={{ fontSize: '18px', color: '#ef7722' }} />
                            )}
                        </Box>

                        {/* Text Content */}
                        <Box sx={{ flex: 1, overflow: 'hidden' }}>
                            <Typography variant="body2" sx={{
                                fontSize: '0.95rem',
                                fontWeight: isParentCity ? 700 : 500,
                                color: '#1e293b',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                            }}>
                                {isParentCity
                                    ? option.name
                                    : option.name?.split(',')[0]
                                }
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                                {option.iata} {option.countryName ? `• ${option.countryName}` : ''}
                            </Typography>
                        </Box>
                    </li>
                );
            }}
            renderInput={(params) => (
                <TextField
                    {...params}
                    placeholder={placeholder || (type === 'from' ? "Where from?" : "Where to?")}
                    variant="outlined"
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            height: '60px',
                            borderRadius: '100px',
                            px: 2.5,
                            bgcolor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            '&:hover': {
                                bgcolor: '#f1f5f9',
                                borderColor: '#cbd5e1',
                                transform: 'translateY(-1px)'
                            },
                            '&.Mui-focused': {
                                bgcolor: 'white',
                                borderColor: '#ef7722',
                                boxShadow: '0 0 0 4px rgba(239, 119, 34, 0.1)',
                                transform: 'translateY(-2px)'
                            },
                            '& fieldset': { border: 'none' }
                        },
                        '& .MuiInputBase-input': {
                            fontWeight: 600,
                            color: '#1e293b',
                            fontSize: '1.05rem',
                            '&::placeholder': {
                                color: '#94a3b8',
                                opacity: 1,
                                fontWeight: 500
                            }
                        }
                    }}
                    InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                            <Box sx={{ display: 'flex', alignItems: 'center', mr: 1.5 }}>
                                {type === 'from' ? (
                                    <SearchIcon sx={{ color: '#94a3b8', fontSize: 24 }} />
                                ) : (
                                    <LocationOnIcon sx={{ color: '#ef7722', fontSize: 24 }} />
                                )}
                            </Box>
                        ),
                        endAdornment: (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                {loading && <CircularProgress size={20} sx={{ color: '#ef7722' }} />}
                                {params.InputProps.endAdornment}
                            </Box>
                        ),
                    }}
                />
            )}
        />
    );
}
export default LocationAutocomplete;