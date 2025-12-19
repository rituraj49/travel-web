import { Autocomplete, CircularProgress, Box, Typography, Tooltip, Popper } from "@mui/material";
import { TextField } from "@mui/material";
import LocationCityIcon from '@mui/icons-material/LocationCity';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import { useState } from 'react';

interface LocationAutocompleteProps {
    options: any[];
    onChange: (event: React.SyntheticEvent, value: any) => void;
    onInputChange: (event: React.SyntheticEvent, value: string, reason: string) => void;
    inputValue: string;
    value: any;
    loading: boolean;
    inputLabel: string;
    placeholder?: string;
    size?: "small" | "medium";
    fontSize?: string;
}

function LocationAutocomplete({
    options,
    onChange,
    onInputChange,
    inputValue,
    value,
    loading,
    inputLabel,
    placeholder,
    size = "medium",
    fontSize,
}: LocationAutocompleteProps) {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
         <Autocomplete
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
                        style={{ width: "auto", minWidth: props.style?.width }}
                        placement="bottom-start"
                    />
                )
            }}
            // slotProps={{
            //     popper: {
            //         modifiers: [
            //             {
            //             name: "setWidth",
            //             enabled: true,
            //             phase: "beforeWrite",
            //             fn: ({ state }) => {
            //                 state.styles.popper.width = "500px"; // force override
            //             },
            //             },
            //         ],
            //     },
            //     // listbox: {
            //     //     style: {
            //     //         maxHeight: '200px',
            //     //         // minWidth: '280px',
            //     //         width: 500,
            //     //         border: '2px solid red'
            //     // }}
            // }}
            renderOption={(props, option) => {
                const isParentCity = option.subType === "CITY" && option.groupData && option.groupData.length > 0;
                const isChildAirport = option.subType === "AIRPORT";
                
                const { key, ...restProps } = props;
                
                return (
                    <li 
                        key={key}
                        {...restProps} 
                        style={{ 
                            paddingLeft: isChildAirport ? '20px' : '12px',
                            paddingTop: '6px',
                            paddingBottom: '6px',
                            fontSize: '0.875rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            minHeight: '36px'
                        }}
                    >
                        {/* Icon */}
                        <Box sx={{ display: 'flex', alignItems: 'center', minWidth: '20px' }}>
                            {isParentCity ? (
                                <LocationCityIcon sx={{ fontSize: '16px', color: '#666' }} />
                            ) : isChildAirport ? (
                                <FlightTakeoffIcon sx={{ fontSize: '14px', color: '#1976d2' }} />
                            ) : null}
                        </Box>
                        
                        {/* Compact Text */}
                         <Tooltip title={`${option.name}`}>
                            <Box sx={{ flex: 1, overflow: 'hidden' }}>
                                <Typography variant="body2" sx={{ 
                                    fontSize: '0.875rem',
                                    fontWeight: isParentCity ? 'bold' : 'normal',
                                    color: isParentCity ? '#666' : 'inherit',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis'
                                }}>
                                    {isParentCity 
                                        ? `${option.name} (${option.iata})`
                                        : `${option.iata} - ${option.name?.split(',')[0]}`
                                    }
                                </Typography>
                            </Box>
                        </Tooltip>
                    </li>
                );
            }}
            renderInput={(params) => (
                <TextField {...params} 
                    label={inputLabel}
                    placeholder={placeholder}
                    required
                    size={size}
                    sx={{
                        transition: 'all 0.3s ease-in-out',
                        zIndex: isOpen ? 1000 : 1,
                        borderRadius: 1,
                        '& .MuiAutocomplete-inputRoot': {
                            transition: 'all 0.3s ease-in-out',
                            minWidth: 'auto',
                            height: size === 'small' ? { xs: '32px', sm: '40px' } : { xs: '36px', sm: '56px' },
                            '& .MuiInputBase-input': {
                                fontSize: fontSize || { xs: '0.65rem', sm: '1rem' },
                                padding: size === 'small' 
                                    ? { xs: '5px 4px 5px 0', sm: '10px 4px 10px 0' }
                                    : { xs: '8px 4px 8px 0', sm: '16px 4px 16px 0' }
                            }
                        }
                    }}
                    slotProps={{
                        input: {
                            ...params.InputProps,
                            startAdornment: <FlightTakeoffIcon sx={{ 
                                mr: { xs: 0.25, sm: 0.5 }, 
                                color: "action.active", 
                                fontSize: { xs: 16, sm: 18 } 
                            }} />,
                            endAdornment: (
                                <>
                                {loading ? <CircularProgress size={size === 'small' ? 14 : 16} /> : null}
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