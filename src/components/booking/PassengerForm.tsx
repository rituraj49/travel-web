import React, { useState, useEffect } from "react";
import { Box, Button, Typography, TextField, FormControl, InputLabel, Select, MenuItem, Autocomplete, Divider } from "@mui/material";
import { Email as EmailIcon, Phone as PhoneIcon } from "@mui/icons-material";
import { DatePicker } from "@mui/x-date-pickers";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { updatePassenger, addPassenger, removePassenger, updateContact } from "../../redux/slices/bookingSlice";
import { validatePassenger, validateContact, validateAllPassengers } from "../../utils/validation";
import { countryCodes } from "../../utils/countryCodes";
import type { Passenger, Contact, PassengerFormErrors } from "../../types/flightTypes";
import { useTranslation } from "react-i18next";

interface PassengerFormProps {
    onNext: () => void;
    showActionButton?: boolean;
    actionLabel?: string;
    totalPassengers?: number;
}

const PassengerForm: React.FC<PassengerFormProps> = ({
    onNext,
    showActionButton = true,
    actionLabel,
    totalPassengers,
}) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    let { passengers, contact } = useAppSelector((state) => state.booking);

    if (totalPassengers !== undefined && totalPassengers > 0) {
        passengers = passengers.slice(0, totalPassengers);
    }

    const [errors, setErrors] = useState<PassengerFormErrors>({
        passengers: [],
        contact: { email: "", phone: "", countryCode: "" },
    });

    useEffect(() => {
        const initialErrors = Array.from({ length: passengers.length }, () => ({
            firstName: "",
            lastName: "",
            dob: "",
            gender: "",
            nationality: "",
            expiryDate: ""
        }));
        setErrors(prev => ({ ...prev, passengers: initialErrors }));
    }, [passengers.length]);

    const handlePassengerChange = (index: number, field: keyof Passenger, value: string) => {
        dispatch(updatePassenger({ index, passenger: { [field]: value } }));
        const updatedPassenger = { ...passengers[index], [field]: value };
        const { errors: passengerErrors } = validatePassenger(updatedPassenger);
        setErrors(prev => ({
            ...prev,
            passengers: prev.passengers.map((err, i) => i === index ? passengerErrors : err)
        }));
    };

    const handleContactChange = (field: keyof Contact, value: string) => {
        dispatch(updateContact({ [field]: value }));
        const updatedContact = { ...contact, [field]: value };
        const { errors: contactErrors } = validateContact(updatedContact);
        setErrors(prev => ({ ...prev, contact: contactErrors }));
    };

    const handleSubmit = () => {
        const passengerErrors = passengers.map(passenger => validatePassenger(passenger).errors);
        const { errors: contactErrors } = validateContact(contact);
        const hasErrors = passengerErrors.some(err => Object.values(err).some(e => e !== "")) ||
            Object.values(contactErrors).some(err => err !== "");
        if (hasErrors) {
            setErrors({ passengers: passengerErrors, contact: contactErrors });
            return;
        }
        onNext();
    };

    const isFormValid = () => {
        return validateAllPassengers(passengers) && validateContact(contact).isValid;
    };

    // Shared style for textfields using theme colors
    const textFieldStyles = {
        '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
            bgcolor: 'background.default',
            '& fieldset': { borderColor: 'divider', borderWidth: '2px' },
            '&:hover fieldset': { borderColor: 'primary.main' },
            '&.Mui-focused fieldset': { borderColor: 'primary.main', borderWidth: '2px' }
        },
        '& .MuiInputLabel-root': { fontWeight: 600, color: 'text.secondary' },
        '& .Mui-focused.MuiInputLabel-root': { color: 'primary.main' }
    };

    return (
        <Box sx={{ p: 0 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: "text.primary", mb: 0.5, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
                Traveler Information
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", mb: 3, fontWeight: 500 }}>
                Enter details exactly as they appear on your passport or ID.
            </Typography>

            {passengers.map((passenger, index) => (
                <Box
                    key={index}
                    sx={{ p: 2.5, mb: 2.5, borderRadius: '16px', bgcolor: "background.paper", border: '2px solid', borderColor: 'divider', transition: 'border 0.2s', '&:hover': { borderColor: 'primary.main' } }}
                >
                    <Box sx={{ mb: 1 }}>
                        <Typography sx={{ fontWeight: 800, fontSize: '1.2rem', color: 'text.primary' }}>
                            {t("booking.traveler")} {index + 1} {index === 0 && <Box component="span" sx={{ fontSize: '0.85rem', fontWeight: 700, ml: 1, color: 'text.secondary', bgcolor: 'action.hover', px: 1, py: 0.5, borderRadius: '6px' }}>PRIMARY CONTACT</Box>}
                        </Typography>
                    </Box>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                            <Box sx={{ minWidth: 120 }}>
                                <FormControl fullWidth sx={textFieldStyles}>
                                    <InputLabel>{t("booking.title")}</InputLabel>
                                    <Select value={passenger.title} onChange={(e) => handlePassengerChange(index, "title", e.target.value)} label={t("booking.title")}>
                                        <MenuItem value="Mr.">Mr.</MenuItem>
                                        <MenuItem value="Ms.">Ms.</MenuItem>
                                        <MenuItem value="Mrs.">Mrs.</MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 200 }}>
                                <TextField sx={textFieldStyles} label={t("booking.firstName")} value={passenger.firstName} onChange={(e) => handlePassengerChange(index, "firstName", e.target.value)} fullWidth required error={!!errors.passengers[index]?.firstName} helperText={errors.passengers[index]?.firstName} />
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 200 }}>
                                <TextField sx={textFieldStyles} label={t("booking.lastName")} value={passenger.lastName} onChange={(e) => handlePassengerChange(index, "lastName", e.target.value)} fullWidth required error={!!errors.passengers[index]?.lastName} helperText={errors.passengers[index]?.lastName} />
                            </Box>
                        </Box>

                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                            <Box sx={{ flex: 1, minWidth: 200 }}>
                                <FormControl fullWidth error={!!errors.passengers[index]?.gender} sx={textFieldStyles}>
                                    <InputLabel>{t("booking.gender")}</InputLabel>
                                    <Select value={passenger.gender} onChange={(e) => handlePassengerChange(index, "gender", e.target.value)} label={t("booking.gender")}>
                                        <MenuItem value="Male">{t("booking.male")}</MenuItem>
                                        <MenuItem value="Female">{t("booking.female")}</MenuItem>
                                        <MenuItem value="Other">{t("booking.other")}</MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 200 }}>
                                <DatePicker 
                                    label={t("booking.dateOfBirth")} 
                                    value={passenger.dob ? new Date(passenger.dob) : null} 
                                    onChange={(newValue) => handlePassengerChange(index, "dob", newValue ? newValue.toISOString().split('T')[0] : "")} 
                                    maxDate={new Date()} 
                                    slotProps={{ textField: { fullWidth: true, required: true, error: !!errors.passengers[index]?.dob, helperText: errors.passengers[index]?.dob, sx: textFieldStyles } }} 
                                />
                            </Box>
                        </Box>
                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                            <Box sx={{ flex: 1, minWidth: 200 }}>
                                <TextField sx={textFieldStyles} label={t("booking.passportNumber")} value={passenger.passport || ""} onChange={(e) => handlePassengerChange(index, "passport", e.target.value)} fullWidth />
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 200 }}>
                                <FormControl fullWidth error={!!errors.passengers[index]?.nationality} sx={textFieldStyles}>
                                    <InputLabel>{t("booking.nationality")}</InputLabel>
                                    <Select value={passenger.nationality} onChange={(e) => handlePassengerChange(index, "nationality", e.target.value)} label={t("booking.nationality")}>
                                        <MenuItem value="IN">India</MenuItem>
                                        <MenuItem value="US">USA</MenuItem>
                                        <MenuItem value="EN">England</MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 200 }}>
                                <DatePicker 
                                    label={t("booking.expiryDate")} 
                                    value={passenger.expiryDate ? new Date(passenger.expiryDate) : null} 
                                    onChange={(newValue) => handlePassengerChange(index, "expiryDate", newValue ? newValue.toISOString().split('T')[0] : "")} 
                                    minDate={new Date()} 
                                    slotProps={{ textField: { fullWidth: true, required: true, error: !!errors.passengers[index]?.expiryDate, helperText: errors.passengers[index]?.expiryDate, sx: textFieldStyles } }} 
                                />
                            </Box>
                        </Box>
                    </Box>
                </Box>
            ))}

            {/* <Divider sx={{ my: 5, borderColor: '#EAEAEA', borderBottomWidth: 2 }} /> */}

            {/* Contact Information Section */}
            <Typography variant="h4" sx={{ fontWeight: 800, color: "text.primary", mb: 0.5, mt: 4, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
                Contact Details
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", mb: 1, fontWeight: 500 }}>
                Tickets and alerts will be sent here.
            </Typography>

            <Box sx={{ p: 2.5, mb: 3, mt: 2, borderRadius: '16px', bgcolor: "background.paper", border: '2px solid', borderColor: 'divider', transition: 'border 0.2s', '&:hover': { borderColor: 'primary.main' } }}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <Box>
                        <TextField sx={textFieldStyles} label={t("booking.emailAddress")} type="email" value={contact.email} onChange={(e) => handleContactChange("email", e.target.value)} fullWidth required error={!!errors.contact.email} helperText={errors.contact.email} InputProps={{ startAdornment: <EmailIcon sx={{ mr: 1, color: "text.secondary" }} /> }} />
                    </Box>

                    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                        <Box sx={{ flex: "0 0 200px", minWidth: 200 }}>
                            <Autocomplete options={countryCodes} getOptionLabel={(option) => option.label} value={countryCodes.find(c => c.code === contact.countryCode) || countryCodes[0]} onChange={(_, value) => handleContactChange("countryCode", value?.code || "+1")} renderInput={(params) => (<TextField {...params} sx={textFieldStyles} label={t("booking.countryCode")} error={!!errors.contact.countryCode} helperText={errors.contact.countryCode} />)} />
                        </Box>
                        <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                            <TextField sx={textFieldStyles} label={t("booking.phoneNumber")} value={contact.phone} onChange={(e) => handleContactChange("phone", e.target.value)} fullWidth required error={!!errors.contact.phone} helperText={errors.contact.phone} InputProps={{ startAdornment: <PhoneIcon sx={{ mr: 1, color: "text.secondary" }} /> }} />
                        </Box>
                    </Box>
                </Box>
            </Box>

            {showActionButton && (
                <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                    <Button variant="contained" onClick={handleSubmit} disabled={!isFormValid()} color="primary" sx={{ color: "primary.contrastText", fontWeight: 800, fontSize: '1.1rem', textTransform: "none", px: 6, py: 2, borderRadius: '50px', boxShadow: 'none', "&.Mui-disabled": { bgcolor: "action.disabledBackground", color: "text.disabled" } }}>
                        {actionLabel || t("booking.reviewContinue")}
                    </Button>
                </Box>
            )}
        </Box>
    );
};

export default PassengerForm;
