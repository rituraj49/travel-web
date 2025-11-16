import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Autocomplete,
  IconButton,
  Divider,
} from "@mui/material";
import { PersonAdd as PersonAddIcon, Delete as DeleteIcon, Email as EmailIcon, Phone as PhoneIcon } from "@mui/icons-material";
import { DatePicker } from "@mui/x-date-pickers";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { updatePassenger, addPassenger, removePassenger, updateContact } from "../../redux/slices/bookingSlice";
import { validatePassenger, validateContact, validateAllPassengers } from "../../utils/validation";
import { countryCodes } from "../../utils/countryCodes";
import type { Passenger, Contact, PassengerFormErrors } from "../../types/flightTypes";
import { useTranslation } from "react-i18next";

interface PassengerFormProps {
  onNext: () => void;
}

const PassengerForm: React.FC<PassengerFormProps> = ({ onNext }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { passengers, contact, selectedFlight } = useAppSelector((state) => state.booking);

  const [errors, setErrors] = useState<PassengerFormErrors>({
    passengers: [],
    contact: { email: "", phone: "", countryCode: "", addressLine1: "", city: "", postalCode: "", country: "" },
  });

  // Initialize errors array
  useEffect(() => {
    const initialErrors = Array.from({ length: passengers.length }, () => ({
      firstName: "",
      lastName: "",
      dob: "",
      passport: "",
      gender: "",
      nationality: "",
      expiryDate: "",
      addressLine1: "",
      city: "",
      country: "",
      countryCode: "",
    }));
    setErrors((prev) => ({ ...prev, passengers: initialErrors }));
  }, [passengers.length]);

  const handlePassengerChange = (index: number, field: keyof Passenger, value: string) => {
    dispatch(updatePassenger({ index, passenger: { [field]: value } }));

    const updatedPassenger = { ...passengers[index], [field]: value };
    const { errors: passengerErrors } = validatePassenger(updatedPassenger);

    setErrors((prev) => ({
      ...prev,
      passengers: prev.passengers.map((err, i) => (i === index ? passengerErrors : err)),
    }));
  };

  const handleContactChange = (field: keyof Contact, value: string) => {
    dispatch(updateContact({ [field]: value }));

    const updatedContact = { ...contact, [field]: value };
    const { errors: contactErrors } = validateContact(updatedContact);
    setErrors((prev) => ({ ...prev, contact: contactErrors }));
  };

  // const handleAddPassenger = () => {
  //   if (passengers.length < 9) {
  //     dispatch(addPassenger());
  //   }
  // };

  // const handleRemovePassenger = (index: number) => {
  //   if (passengers.length > 1) {
  //     dispatch(removePassenger(index));
  //   }
  // };

  const handleCopyContactAddress = () => {
    passengers.forEach((_, index) => {
      dispatch(updatePassenger({
        index,
        passenger: {
          addressLine1: contact.addressLine1,
          addressLine2: contact.addressLine2,
          city: contact.city,
          country: contact.country,
          countryCode: contact.country,
        },
      }));
    });
    const passengerErrors = passengers.map((passenger) => validatePassenger({
      ...passenger,
      addressLine1: contact.addressLine1,
      addressLine2: contact.addressLine2,
      city: contact.city,
      country: contact.country,
      countryCode: contact.country,
    }).errors);
    setErrors((prev) => ({ ...prev, passengers: passengerErrors }));
  };

  const handleSubmit = () => {
    const passengerErrors = passengers.map((passenger) => validatePassenger(passenger).errors);
    const { errors: contactErrors } = validateContact(contact);

    const hasErrors =
      passengerErrors.some((err) => Object.values(err).some((e) => e !== "")) ||
      Object.values(contactErrors).some((err) => err !== "");

    if (hasErrors) {
      setErrors({ passengers: passengerErrors, contact: contactErrors });
      return;
    }

    onNext();
  };

  const isFormValid = () => {
    return validateAllPassengers(passengers) && validateContact(contact).isValid;
  };

  const theme = createTheme({
    direction: "ltr",
    typography: {
      fontFamily: i18n.language === "ar" ? "Tajawal, Arial, sans-serif" : "Roboto, Arial, sans-serif",
    },
  });

  return (
    // <ThemeProvider theme={theme}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        {/* Traveler Information Section */}
        <Paper
          elevation={8}
          sx={{
            p: 1,
            borderRadius: 2,
            bgcolor: "white",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            width: "100%",
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600, color: "#EF7722", mb: 1 }}>
            {t("booking.travelerInfo")}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {t("booking.travelerInfoDesc")}
          </Typography>

          {passengers.map((passenger, index) => (
            <Paper
              key={index}
              elevation={2}
              sx={{
                px: 1,
                py: 1,
                mb: 0,
                borderRadius: 1,
                bgcolor: "#fafafa",
                border: 1,
                borderColor: "divider",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {t("booking.traveler")} {index + 1} {index === 0 && `(${t("booking.primaryContact")})`}
                </Typography>
                {/* {passengers.length > 1 && (, justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {t("booking.traveler")
                  <IconButton onClick={() => handleRemovePassenger(index)} color="error" size="small">
                    <DeleteIcon />
                  </IconButton>
                )} */}
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mb: 3 }}>
                {/* Personal Information */}
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  <Box sx={{ minWidth: 120, flex: "0 0 120px" }}>
                    <FormControl fullWidth>
                      <InputLabel>{t("booking.title")}</InputLabel>
                      <Select
                        value={passenger.title}
                        onChange={(e) => handlePassengerChange(index, "title", e.target.value)}
                        label={t("booking.title")}
                      >
                        <MenuItem value="Mr">Mr</MenuItem>
                        <MenuItem value="Ms">Ms</MenuItem>
                        <MenuItem value="Mrs">Mrs</MenuItem>
                        <MenuItem value="Dr">Dr</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>

                  <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                    <TextField
                      label={t("booking.firstName")}
                      value={passenger.firstName}
                      onChange={(e) => handlePassengerChange(index, "firstName", e.target.value)}
                      fullWidth
                      required
                      error={!!errors.passengers[index]?.firstName}
                      helperText={errors.passengers[index]?.firstName}
                    />
                  </Box>

                  <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                    <TextField
                      label={t("booking.lastName")}
                      value={passenger.lastName}
                      onChange={(e) => handlePassengerChange(index, "lastName", e.target.value)}
                      fullWidth
                      required
                      error={!!errors.passengers[index]?.lastName}
                      helperText={errors.passengers[index]?.lastName}
                    />
                  </Box>
                </Box>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                    <FormControl fullWidth error={!!errors.passengers[index]?.gender}>
                      <InputLabel>{t("booking.gender")}</InputLabel>
                      <Select
                        value={passenger.gender}
                        onChange={(e) => handlePassengerChange(index, "gender", e.target.value)}
                        label={t("booking.gender")}
                      >
                        <MenuItem value="Male">{t("booking.male")}</MenuItem>
                        <MenuItem value="Female">{t("booking.female")}</MenuItem>
                        <MenuItem value="Other">{t("booking.other")}</MenuItem>
                      </Select>
                      {errors.passengers[index]?.gender && (
                        <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                          {errors.passengers[index]?.gender}
                        </Typography>
                      )}
                    </FormControl>
                  </Box>

                  <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                    <DatePicker
                      label={t("booking.dateOfBirth")}
                      value={passenger.dob ? new Date(passenger.dob) : null}
                      maxDate={new Date()}
                      onChange={(newValue) =>
                        handlePassengerChange(index, "dob", newValue ? newValue.toISOString().split("T")[0] : "")
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          required: true,
                          variant: "standard",
                          error: !!errors.passengers[index]?.dob,
                          helperText: errors.passengers[index]?.dob,
                        },
                      }}
                    />
                  </Box>
                </Box>

                <Box sx={{ mb: 1}}>
                  <TextField
                    label={t("booking.passportNumber")}
                    value={passenger.passport || ""}
                    onChange={(e) => handlePassengerChange(index, "passport", e.target.value)}
                    fullWidth
                    required={!selectedFlight.outbound.domestic}
                    error={!!errors.passengers[index]?.passport}
                    helperText={errors.passengers[index]?.passport}
                  />
                </Box>

                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                    <FormControl fullWidth error={!!errors.passengers[index]?.nationality}>
                      <InputLabel>{t("booking.nationality")}</InputLabel>
                      <Select
                        value={passenger.nationality}
                        onChange={(e) => handlePassengerChange(index, "nationality", e.target.value)}
                        label={t("booking.nationality")}
                      >
                        <MenuItem value="IN">India</MenuItem>
                        <MenuItem value="US">United States</MenuItem>
                        <MenuItem value="GB">United Kingdom</MenuItem>
                      </Select>
                      {errors.passengers[index]?.nationality && (
                        <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                          {errors.passengers[index]?.nationality}
                        </Typography>
                      )}
                    </FormControl>
                  </Box>
                
                {/* <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                    <FormControl fullWidth error={!!errors.passengers[index]?.nationality}>
                      <InputLabel>Issuance</InputLabel>
                      <Select
                        value={passenger.nationality}
                        onChange={(e) => handlePassengerChange(index, "nationality", e.target.value)}
                        label={t("booking.nationality")}
                      >
                        <MenuItem value="IN">India</MenuItem>
                        <MenuItem value="US">United States</MenuItem>
                        <MenuItem value="GB">United Kingdom</MenuItem>
                      </Select>
                      {errors.passengers[index]?.nationality && (
                        <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                          {errors.passengers[index]?.nationality}
                        </Typography>
                      )}
                    </FormControl>
                  </Box> */}

                  <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                    <DatePicker
                      label={t("booking.issuanceDate")}
                      value={passenger.issuanceDate ? new Date(passenger.issuanceDate) : null}
                      onChange={(newValue) =>
                        handlePassengerChange(index, "issuanceDate", newValue ? newValue.toISOString().split("T")[0] : "")
                      }
                      disableFuture
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          required: true,
                          variant: "standard",
                          error: !!errors.passengers[index]?.issuanceDate,
                          helperText: errors.passengers[index]?.issuanceDate,
                        },
                      }}
                    />
                  </Box>

                   <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                    <DatePicker
                      label={t("booking.expiryDate")}
                      value={passenger.expiryDate ? new Date(passenger.expiryDate) : null}
                      onChange={(newValue) =>
                        handlePassengerChange(index, "expiryDate", newValue ? newValue.toISOString().split("T")[0] : "")
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          required: true,
                          variant: "standard",
                          error: !!errors.passengers[index]?.expiryDate,
                          helperText: errors.passengers[index]?.expiryDate,
                        },
                      }}
                    />
                  </Box>
                </Box>
                

                {/* Address Fields for Passenger */}
                {/* <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 500, mt: 0 }}>
                    {t("booking.addressDetails")}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                    <Box sx={{ flex: "1 1 300px", minWidth: 300 }}>
                      <TextField
                        label={t("booking.addressLine1")}
                        value={passenger.addressLine1 || ""}
                        onChange={(e) => handlePassengerChange(index, "addressLine1", e.target.value)}
                        fullWidth
                        required
                        error={!!errors.passengers[index]?.addressLine1}
                        helperText={errors.passengers[index]?.addressLine1}
                      />
                    </Box>
                    <Box sx={{ flex: "1 1 300px", minWidth: 300 }}>
                      <TextField
                        label={t("booking.addressLine2")}
                        value={passenger.addressLine2 || ""}
                        onChange={(e) => handlePassengerChange(index, "addressLine2", e.target.value)}
                        fullWidth
                      />
                    </Box>
                  </Box>
                  <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                    <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                      <TextField
                        label={t("booking.city")}
                        value={passenger.city || ""}
                        onChange={(e) => handlePassengerChange(index, "city", e.target.value)}
                        fullWidth
                        required
                        error={!!errors.passengers[index]?.city}
                        helperText={errors.passengers[index]?.city}
                      />
                    </Box>
                    <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                      <FormControl fullWidth error={!!errors.passengers[index]?.country}>
                        <InputLabel>{t("booking.country")}</InputLabel>
                        <Select
                          value={passenger.country || ""}
                          onChange={(e) => {
                            handlePassengerChange(index, "country", e.target.value);
                            handlePassengerChange(index, "countryCode", e.target.value);
                          }}
                          label={t("booking.country")}
                        >
                          <MenuItem value="IN">India</MenuItem>
                          <MenuItem value="US">United States</MenuItem>
                          <MenuItem value="GB">United Kingdom</MenuItem>
                        </Select>
                        {errors.passengers[index]?.country && (
                          <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                            {errors.passengers[index]?.country}
                          </Typography>
                        )}
                      </FormControl>
                    </Box>
                  </Box>
                </Box> */}
              </Box>
            </Paper>
          ))}

          {/* {passengers.length < 9 && (
            <Button
              variant="outlined"
              startIcon={<PersonAddIcon />}
              onClick={handleAddPassenger}
              sx={{ mb: 2, textTransform: "none" }}
            >
              {t("booking.addAnotherTraveler")}
            </Button>
          )} */}
        </Paper>

        {/* Contact Information Section */}
        <Paper
          elevation={8}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 2,
            bgcolor: "background",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            width: "100%",
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600, color: "#EF7722", mb: 3 }}>
            {t("booking.contactInfo")}
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box>
              <TextField
                label={t("booking.emailAddress")}
                type="email"
                value={contact.email}
                onChange={(e) => handleContactChange("email", e.target.value)}
                fullWidth
                required
                error={!!errors.contact.email}
                helperText={errors.contact.email}
                InputProps={{
                  startAdornment: <EmailIcon sx={{ mr: 1, color: "text.secondary" }} />,
                }}
              />
            </Box>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Box sx={{ flex: "0 0 200px", minWidth: 200 }}>
                <Autocomplete
                  options={countryCodes}
                  getOptionLabel={(option) => option.label}
                  value={countryCodes.find((c) => c.code === contact.countryCode) || countryCodes[0]}
                  onChange={(_, value) => handleContactChange("countryCode", value?.code || "+1")}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t("booking.countryCode")}
                      error={!!errors.contact.countryCode}
                      helperText={errors.contact.countryCode}
                    />
                  )}
                />
              </Box>

              <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                <TextField
                  label={t("booking.phoneNumber")}
                  value={contact.phone}
                  onChange={(e) => handleContactChange("phone", e.target.value)}
                  fullWidth
                  required
                  error={!!errors.contact.phone}
                  helperText={errors.contact.phone}
                  InputProps={{
                    startAdornment: <PhoneIcon sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Box>
            </Box>

            {/* Address Fields for Contact */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {/* <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 500, mt: 2 }}>
                  {t("booking.addressDetails")}
                </Typography>
                <Button
                  variant="text"
                  onClick={handleCopyContactAddress}
                  sx={{ textTransform: "none", color: "#EF7722" }}
                >
                  {t("booking.copyToAllTravelers")}
                </Button>
              </Box> */}
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Box sx={{ flex: "1 1 300px", minWidth: 300 }}>
                  <TextField
                    label={t("booking.addressLine1")}
                    value={contact.addressLine1 || ""}
                    onChange={(e) => handleContactChange("addressLine1", e.target.value)}
                    fullWidth
                    required
                    error={!!errors.contact.addressLine1}
                    helperText={errors.contact.addressLine1}
                  />
                </Box>
                <Box sx={{ flex: "1 1 300px", minWidth: 300 }}>
                  <TextField
                    label={t("booking.addressLine2")}
                    value={contact.addressLine2 || ""}
                    onChange={(e) => handleContactChange("addressLine2", e.target.value)}
                    fullWidth
                  />
                </Box>
              </Box>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                  <TextField
                    label={t("booking.city")}
                    value={contact.city || ""}
                    onChange={(e) => handleContactChange("city", e.target.value)}
                    fullWidth
                    required
                    error={!!errors.contact.city}
                    helperText={errors.contact.city}
                  />
                </Box>
                <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                  <TextField
                    label={t("booking.state")}
                    value={contact.state || ""}
                    onChange={(e) => handleContactChange("state", e.target.value)}
                    fullWidth
                  />
                </Box>
              </Box>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                  <TextField
                    label={t("booking.postalCode")}
                    value={contact.postalCode || ""}
                    onChange={(e) => handleContactChange("postalCode", e.target.value)}
                    fullWidth
                    required
                    error={!!errors.contact.postalCode}
                    helperText={errors.contact.postalCode}
                  />
                </Box>
                <Box sx={{ flex: "1 1 200px", minWidth: 200 }}>
                  <FormControl fullWidth error={!!errors.contact.country}>
                    <InputLabel>{t("booking.country")}</InputLabel>
                    <Select
                      value={contact.country || ""}
                      onChange={(e) => handleContactChange("country", e.target.value)}
                      label={t("booking.country")}
                    >
                      <MenuItem value="IN">India</MenuItem>
                      <MenuItem value="US">United States</MenuItem>
                      <MenuItem value="GB">United Kingdom</MenuItem>
                    </Select>
                    {errors.contact.country && (
                      <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                        {errors.contact.country}
                      </Typography>
                    )}
                  </FormControl>
                </Box>
              </Box>
            </Box>
          </Box>
        </Paper>

        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!isFormValid()}
            sx={{
              bgcolor: "#EF7722",
              "&:hover": { bgcolor: "#D65A0A" },
              textTransform: "none",
              px: 4,
              py: 1.5,
            }}
          >
            {t("booking.reviewContinue")}
          </Button>
        </Box>
      </Box>
    // </ThemeProvider>
  );
};

export default PassengerForm;
