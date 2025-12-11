import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Popover,
  FormControl,
  Select,
  MenuItem,
  IconButton,
  Divider,
  Button
} from "@mui/material";
import { Add, Remove, Person } from "@mui/icons-material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import {
  setAdults,
  setChildren,
  setInfants,
  setFlightClass
} from "../../redux/slices/flightSearchSlice";
import { useTranslation } from "react-i18next";
import { addPassenger, removePassenger } from "../../redux/slices/bookingSlice";

interface TravelerAndClassSelectorProps {
  fontSize?: string;
}

const TravelerAndClassSelector = ({ fontSize }: TravelerAndClassSelectorProps) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { params, flightClasses, maxAdults, minAdults, maxChildren, minChildren, maxInfants, minInfants } =
    useAppSelector((state) => state.flightSearch);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const totalTravelers = params.adults + params.children + params.infants;

  const formatTravelerText = () => {
    const count = totalTravelers;
    const classText = params.flightClass.replace('_', ' ');
    return `${count} traveler${count !== 1 ? 's' : ''}, ${classText}`;
  };

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDone = () => {
    setAnchorEl(null);
  };

  return (
    <Box>
      <TextField
        fullWidth
        size="small"
        value={formatTravelerText()}
        onClick={handleOpen}
        InputProps={{
          readOnly: true,
          startAdornment: (
            <Person sx={{
              mr: { xs: 0.5, sm: 1 },
              color: "action.active",
              fontSize: { xs: 18, sm: 20 }
            }} />
          ),
        }}
        sx={{
          '& .MuiInputBase-root': {
            height: { xs: '32px', sm: '40px' },
            '& fieldset': { border: 'none' } // Remove border
          },
          '& .MuiInputBase-input': {
            cursor: 'pointer',
            fontSize: fontSize || { xs: '0.65rem', sm: '1rem' },
            padding: { xs: '5px 8px', sm: '10px 14px' }
          },
        }}
      />

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{
          paper: {
            sx: {
              p: 3,
              borderRadius: "12px",
              minWidth: 280,
              boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            }
          }
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Travelers and Cabin class
        </Typography>

        {/* Adults */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Person fontSize="small" sx={{ mr: 1 }} />
          <Typography variant="subtitle2" sx={{ flex: 1 }}>Adults</Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              size="small"
              disabled={params.adults <= minAdults}
              onClick={() => {
                dispatch(removePassenger({ travelerType: "ADULT" }));
                dispatch(setAdults(Math.max(minAdults, params.adults - 1)))
              }}
              sx={{
                borderRadius: "50%",
                bgcolor: "#f5f5f5",
                color: "#666",
                border: "1px solid #e0e0e0",
                width: 32,
                height: 32,
                "&:hover": { bgcolor: "#f0f0f0" },
                "&:disabled": { opacity: 0.3 },
              }}
            >
              <Remove fontSize="small" />
            </IconButton>
            <Typography sx={{ minWidth: 24, textAlign: "center", fontWeight: 600 }}>
              {params.adults}
            </Typography>
            <IconButton
              size="small"
              disabled={params.adults >= maxAdults}
              onClick={() => {
                dispatch(addPassenger({ travelerType: "ADULT" }));
                dispatch(setAdults(Math.min(maxAdults, params.adults + 1)))
              }}
              sx={{
                borderRadius: "50%",
                bgcolor: "#e3ebfa",
                color: "#2857ec",
                border: "1px solid #b2c1ec",
                width: 32,
                height: 32,
                "&:hover": { bgcolor: "#dbe9fa" },
                "&:disabled": { opacity: 0.3 },
              }}
            >
              <Add fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {/* Children */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Person fontSize="small" sx={{ mr: 1 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2">Children</Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Ages 2 to 17
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              size="small"
              disabled={params.children <= minChildren}
              onClick={() => {
                dispatch(removePassenger({ travelerType: "CHILD" }));
                dispatch(setChildren(Math.max(minChildren, params.children - 1)))
              }}
              sx={{
                borderRadius: "50%",
                bgcolor: "#f5f5f5",
                color: "#666",
                border: "1px solid #e0e0e0",
                width: 32,
                height: 32,
                "&:hover": { bgcolor: "#f0f0f0" },
                "&:disabled": { opacity: 0.3 },
              }}
            >
              <Remove fontSize="small" />
            </IconButton>
            <Typography sx={{ minWidth: 24, textAlign: "center", fontWeight: 600 }}>
              {params.children}
            </Typography>
            <IconButton
              size="small"
              disabled={params.children >= maxChildren}
              onClick={() => {
                dispatch(addPassenger({ travelerType: "CHILD" }));
                dispatch(setChildren(Math.min(maxChildren, params.children + 1)));
              }}
              sx={{
                borderRadius: "50%",
                bgcolor: "#e3ebfa",
                color: "#2857ec",
                border: "1px solid #b2c1ec",
                width: 32,
                height: 32,
                "&:hover": { bgcolor: "#dbe9fa" },
                "&:disabled": { opacity: 0.3 },
              }}
            >
              <Add fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {/* Infants */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <Person fontSize="small" sx={{ mr: 1 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2">Infants</Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Younger than 2
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              size="small"
              disabled={params.infants <= minInfants}
              onClick={() => {
                dispatch(removePassenger({ travelerType: "INFANT" }));
                dispatch(setInfants(Math.max(minInfants, params.infants - 1)))
              }}
              sx={{
                borderRadius: "50%",
                bgcolor: "#f5f5f5",
                color: "#666",
                border: "1px solid #e0e0e0",
                width: 32,
                height: 32,
                "&:hover": { bgcolor: "#f0f0f0" },
                "&:disabled": { opacity: 0.3 },
              }}
            >
              <Remove fontSize="small" />
            </IconButton>
            <Typography sx={{ minWidth: 24, textAlign: "center", fontWeight: 600 }}>
              {params.infants}
            </Typography>
            <IconButton
              size="small"
              disabled={params.infants >= maxInfants}
              onClick={() => {
                dispatch(addPassenger({ travelerType: "INFANT" }));
                dispatch(setInfants(Math.min(maxInfants, params.infants + 1)))
              }}
              sx={{
                borderRadius: "50%",
                bgcolor: "#e3ebfa",
                color: "#2857ec",
                border: "1px solid #b2c1ec",
                width: 32,
                height: 32,
                "&:hover": { bgcolor: "#dbe9fa" },
                "&:disabled": { opacity: 0.3 },
              }}
            >
              <Add fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {/* Cabin class */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Cabin class
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={params.flightClass}
              onChange={(e) => dispatch(setFlightClass(e.target.value))}
              startAdornment={<FlightTakeoffIcon sx={{ mr: 1, color: "action.active", fontSize: 18 }} />}
              sx={{
                borderRadius: "8px",
                "& .MuiSelect-select": {
                  py: 1.5,
                }
              }}
            >
              {flightClasses.map((flightClass: string) => (
                <MenuItem key={flightClass} value={flightClass}>
                  {flightClass.replace('_', ' ')}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Done button */}
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            variant="contained"
            onClick={handleDone}
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
            }}
          >
            Done
          </Button>
        </Box>
      </Popover>
    </Box>
  );
};

export default TravelerAndClassSelector;
