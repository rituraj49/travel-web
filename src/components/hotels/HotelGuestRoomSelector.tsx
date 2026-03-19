import React, { useState } from "react";
import {
    Box,
    TextField,
    Typography,
    Popover,
    IconButton,
    Button
} from "@mui/material";
import { Add, Remove, Person, MeetingRoom } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { setGuests, setRoomQuantity } from "../../redux/slices/hotelSearchSlice";
import { useTranslation } from "react-i18next";

const HotelGuestRoomSelector = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const { params } = useAppSelector((state) => state.hotelSearch);

    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    const formatText = () => {
        const guests = params.guests || 1;
        const rooms = params.roomQuantity || 1;
        return `${guests} Guest${guests !== 1 ? 's' : ''}, ${rooms} Room${rooms !== 1 ? 's' : ''}`;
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
        <Box sx={{ height: '100%', width: '100%', display: 'flex' }}>
            <TextField
                fullWidth
                size="small"
                value={formatText()}
                onClick={handleOpen}
                variant="standard"
                slotProps={{
                    input: {
                        readOnly: true,
                        startAdornment: (
                            <Person sx={{ mr: 1, color: "#EF7722", fontSize: 24, mb: '2px' }} />
                        ),
                        disableUnderline: true,
                    }
                }}
                sx={{
                    '& .MuiInputBase-root': { height: '100%', cursor: 'pointer', outline: 'none' },
                    '& .MuiInputBase-input': { cursor: 'pointer', fontWeight: 600, color: '#1e293b' },
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    px: 1,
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
                    Guests and Rooms
                </Typography>

                {/* Guests */}
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Person fontSize="small" sx={{ mr: 1 }} />
                    <Typography variant="subtitle2" sx={{ flex: 1 }}>{t("hotelSearch.guests", "Guests")}</Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                            size="small"
                            disabled={(params.guests || 1) <= 1}
                            onClick={() => dispatch(setGuests(Math.max(1, (params.guests || 1) - 1)))}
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
                            {params.guests || 1}
                        </Typography>
                        <IconButton
                            size="small"
                            disabled={(params.guests || 1) >= 10}
                            onClick={() => dispatch(setGuests(Math.min(10, (params.guests || 1) + 1)))}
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

                {/* Rooms */}
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <MeetingRoom fontSize="small" sx={{ mr: 1 }} />
                    <Typography variant="subtitle2" sx={{ flex: 1 }}>{t("hotelSearch.rooms", "Rooms")}</Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                            size="small"
                            disabled={(params.roomQuantity || 1) <= 1}
                            onClick={() => dispatch(setRoomQuantity(Math.max(1, (params.roomQuantity || 1) - 1)))}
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
                            {params.roomQuantity || 1}
                        </Typography>
                        <IconButton
                            size="small"
                            disabled={(params.roomQuantity || 1) >= 9}
                            onClick={() => dispatch(setRoomQuantity(Math.min(9, (params.roomQuantity || 1) + 1)))}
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

export default HotelGuestRoomSelector;
