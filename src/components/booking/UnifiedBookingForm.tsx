import React, { useEffect, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { updateUnifiedTraveler, setFlightBooking, setHotelBooking } from "../../redux/slices/packageSlice";
import { bookFlight } from "../../redux/slices/bookingSlice";
import { bookHotel } from "../../redux/slices/hotelBookingSlice";
import { countryCodes } from "../../utils/countryCodes";
import { validateContact } from "../../utils/validation";
import type { Contact, PassengerFormErrors, TravelerDetails, TravelerDocument } from "../../types/flightTypes";
import type { HotelBookingRequest } from "../../types/hotelBookingTypes";
import { useNavigate } from "react-router-dom";

interface PaymentInfo {
  vendorCode: "VI" | "MC" | "AX" | "DC";
  cardNumber: string;
  expiryDate: string;
  holderName: string;
  securityCode: string;
}

interface UnifiedBookingFormProps {
  onSubmit?: (payload: {
    travelers: TravelerDetails[];
    contact: Contact;
    payment: PaymentInfo;
  }) => void;
}

const UnifiedBookingForm: React.FC<UnifiedBookingFormProps> = ({ onSubmit }) => {
  const dispatch = useAppDispatch();
  const { unifiedTravelers, selectedFlight, selectedHotel } = useAppSelector((state) => state.package);
  const navigate = useNavigate();

  const [contact, setContact] = useState<Contact>({
    email: "",
    phone: "",
    countryCode: "+1",
  });

  const [payment, setPayment] = useState<PaymentInfo>({
    vendorCode: "VI",
    cardNumber: "",
    expiryDate: "",
    holderName: "",
    securityCode: "",
  });

  const passportTemplate: TravelerDocument = {
    number: "",
    expiryDate: "",
    issuanceCountry: "",
    nationality: "",
    documentType: "PASSPORT",
    holder: true,
  };

  const [errors, setErrors] = useState<PassengerFormErrors>({
    passengers: unifiedTravelers.map(() => ({
      firstName: "",
      lastName: "",
      dob: "",
      gender: "",
      nationality: "",
      expiryDate: "",
    })),
    contact: { email: "", phone: "", countryCode: "" },
  });

  useEffect(() => {
    setErrors((prev) => ({
      ...prev,
      passengers: unifiedTravelers.map(
        (_, index) =>
          prev.passengers[index] ?? {
            firstName: "",
            lastName: "",
            dob: "",
            gender: "",
            nationality: "",
            expiryDate: "",
          }
      ),
    }));
  }, [unifiedTravelers.length]);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const ensureDocument = (traveler: TravelerDetails): TravelerDocument => {
    return traveler.documents?.[0] ?? passportTemplate;
  };

  const validateTravelerFields = (traveler: TravelerDetails) => {
    const doc = ensureDocument(traveler);
    return {
      firstName: !traveler.firstName?.trim() ? "First name is required" : "",
      lastName: !traveler.lastName?.trim() ? "Last name is required" : "",
      dob: !traveler.dateOfBirth ? "Date of birth is required" : "",
      gender: !traveler.gender ? "Gender is required" : "",
      nationality: !doc.nationality ? "Nationality is required" : "",
      expiryDate: !doc.expiryDate ? "Expiry date is required" : "",
    };
  };

  const handlePassengerChange = (index: number, field: keyof TravelerDetails, value: string) => {
    const traveler = unifiedTravelers[index];
    if (!traveler) return;
    const updatedTraveler = { ...traveler, [field]: value };
    dispatch(updateUnifiedTraveler({ index, traveler: { [field]: value } }));
    const travelerErrors = validateTravelerFields(updatedTraveler);
    setErrors((prev) => ({
      ...prev,
      passengers: prev.passengers.map((err, idx) => (idx === index ? travelerErrors : err)),
    }));
  };

  const handleDocumentChange = (index: number, field: keyof TravelerDocument, value: string) => {
    const traveler = unifiedTravelers[index];
    if (!traveler) return;
    const currentDoc = ensureDocument(traveler);
    const updatedDoc = { ...currentDoc, [field]: value };
    if (field === "nationality") {
      updatedDoc.issuanceCountry = value;
    }

    dispatch(
      updateUnifiedTraveler({
        index,
        traveler: { documents: [updatedDoc] },
      })
    );

    const travelerWithDoc = { ...traveler, documents: [updatedDoc] };
    const travelerErrors = validateTravelerFields(travelerWithDoc);
    setErrors((prev) => ({
      ...prev,
      passengers: prev.passengers.map((err, idx) => (idx === index ? travelerErrors : err)),
    }));
  };

  const handleContactChange = (field: keyof Contact, value: string) => {
    const updatedContact = { ...contact, [field]: value };
    setContact(updatedContact);
    const { errors: contactErrors } = validateContact(updatedContact);
    setErrors((prev) => ({ ...prev, contact: contactErrors }));
  };

  const handleSubmit = async () => {
    const passengerErrors = unifiedTravelers.map((traveler) => validateTravelerFields(traveler));
    const { errors: contactErrors } = validateContact(contact);

    if (
      passengerErrors.some((err) => Object.values(err).some((value) => value !== "")) ||
      Object.values(contactErrors).some((value) => value !== "")
    ) {
      setErrors({
        passengers: passengerErrors,
        contact: contactErrors,
      });
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      if (selectedFlight) {
        const flightOfferId =
          selectedFlight.pricingAdditionalInfo ||
          selectedFlight.trips?.[0]?.legs?.[0]?.flightNumber ||
          "";

        const travelers: TravelerDetails[] = unifiedTravelers.map((pass: TravelerDetails, index) => {
          const documents = [{
            number: pass.documents[0]?.number || "",
            expiryDate: pass.documents[0]?.expiryDate || "",
            issuanceCountry: pass.documents[0]?.nationality || "",
            nationality: pass.documents[0]?.nationality || "",
            documentType: "PASSPORT" as const,
            holder: true,
          }];

          return {
            id: String(index + 1),
            dateOfBirth: pass.dateOfBirth,
            gender: pass.gender.toUpperCase(),
            firstName: pass.firstName,
            lastName: pass.lastName,
            email: contact.email,
            phones: contact.phone ? [{ number: contact.phone, countryCallingCode: contact.countryCode, deviceType: 'MOBILE' }] : [],
            documents: documents,
          };
        });

        const flightBooking = await dispatch(
          bookFlight({ flightOffer: flightOfferId, travelers })
        ).unwrap();
        dispatch(setFlightBooking(flightBooking));
      }

      if (selectedHotel && selectedHotel.offers?.[0]?.id) {
        const guests = unifiedTravelers.map((traveler, index) => ({
          tid: index + 1,
          title: 'MR' as const,
          firstName: traveler.firstName,
          lastName: traveler.lastName,
          phone: contact.phone,
          email: traveler.email || contact.email,
        }));

        const hotelPayload: HotelBookingRequest = {
          data: {
            type: "hotel-order",
            guests,
            travelAgent: { contact: { email: contact.email } },
            roomAssociations: [
              {
                guestReferences: guests.map((guest) => ({ guestReference: String(guest.tid) })),
                hotelOfferId: selectedHotel.offers[0].id,
              },
            ],
            payment: {
              method: "CREDIT_CARD",
              paymentCard: {
                paymentCardInfo: {
                  vendorCode: 'VI',
                  cardNumber: '4111111111111111',
                  expiryDate: '0530',
                  holderName: 'BOB',
                },
              },
            },
          },
        };
        const hotelBookingResponse = await dispatch(bookHotel(hotelPayload)).unwrap();
        dispatch(setHotelBooking(hotelBookingResponse));
      }

      navigate("/unified-booking/confirmation");
      onSubmit?.({ travelers: unifiedTravelers, contact, payment });
    } catch (error: any) {
      setSubmitError(error?.message || "Failed to book travel components");
    } finally {
      setSubmitting(false);
    }
  };

  const customFieldStyles = {
    '& .MuiOutlinedInput-root': {
        borderRadius: "12px",
        bgcolor: "background.default",
        '& fieldset': { borderColor: "divider" },
        '&:hover fieldset': { borderColor: "primary.light" },
        '&.Mui-focused fieldset': { borderColor: "primary.main", borderWidth: "2px" },
    },
    '& .MuiInputLabel-root': { color: "text.secondary", fontWeight: 500 },
    '& .MuiInputLabel-root.Mui-focused': { color: "primary.main" },
  };

  return (
    <Stack spacing={4}>
      
      {/* Travelers Section */}
      <Box>
        <Typography sx={{ fontWeight: 600, color: "text.primary", mb: 3, fontSize: '1.25rem', display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 8, height: 24, bgcolor: "primary.main", borderRadius: "4px" }} />
            Traveler Information
        </Typography>

        <Stack spacing={3}>
          {unifiedTravelers.map((traveler, index) => {
            const passportDoc = ensureDocument(traveler);
            return (
              <Box
                key={index}
                sx={{
                  p: 3,
                  borderRadius: "16px",
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper"
                }}
              >
                <Typography sx={{ mb: 3, fontWeight: 700, color: "text.secondary", textTransform: "uppercase", fontSize: '0.85rem', letterSpacing: "0.05em" }}>
                  Traveler {index + 1}
                </Typography>
                <Stack spacing={2.5}>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5}>
                    <TextField
                      label="First name"
                      value={traveler.firstName}
                      onChange={(event) => handlePassengerChange(index, "firstName", event.target.value)}
                      fullWidth
                      error={!!errors.passengers[index]?.firstName}
                      helperText={errors.passengers[index]?.firstName}
                      sx={customFieldStyles}
                    />
                    <TextField
                      label="Last name"
                      value={traveler.lastName}
                      onChange={(event) => handlePassengerChange(index, "lastName", event.target.value)}
                      fullWidth
                      error={!!errors.passengers[index]?.lastName}
                      helperText={errors.passengers[index]?.lastName}
                      sx={customFieldStyles}
                    />
                  </Stack>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5}>
                    <FormControl fullWidth sx={customFieldStyles}>
                      <InputLabel>Gender</InputLabel>
                      <Select
                        value={traveler.gender}
                        label="Gender"
                        onChange={(event) => handlePassengerChange(index, "gender", event.target.value)}
                      >
                        <MenuItem value="Male">Male</MenuItem>
                        <MenuItem value="Female">Female</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                      </Select>
                    </FormControl>
                    <DatePicker
                      label="Date of birth"
                      value={traveler.dateOfBirth ? new Date(traveler.dateOfBirth) : null}
                      onChange={(newValue) =>
                        handlePassengerChange(index, "dateOfBirth", newValue ? newValue.toISOString().split("T")[0] : "")
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!errors.passengers[index]?.dob,
                          helperText: errors.passengers[index]?.dob,
                          sx: customFieldStyles
                        },
                      }}
                    />
                  </Stack>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5}>
                    <TextField
                      label="Passport number"
                      value={passportDoc.number}
                      onChange={(event) => handleDocumentChange(index, "number", event.target.value)}
                      fullWidth
                      sx={customFieldStyles}
                    />
                    <DatePicker
                      label="Passport expiry"
                      value={passportDoc.expiryDate ? new Date(passportDoc.expiryDate) : null}
                      onChange={(newValue) =>
                        handleDocumentChange(index, "expiryDate", newValue ? newValue.toISOString().split("T")[0] : "")
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!errors.passengers[index]?.expiryDate,
                          helperText: errors.passengers[index]?.expiryDate,
                          sx: customFieldStyles
                        },
                      }}
                    />
                  </Stack>

                  <FormControl fullWidth sx={customFieldStyles}>
                    <InputLabel>Nationality</InputLabel>
                    <Select
                      value={passportDoc.nationality}
                      label="Nationality"
                      onChange={(event) => handleDocumentChange(index, "nationality", event.target.value)}
                    >
                      <MenuItem value="IN">India</MenuItem>
                      <MenuItem value="US">United States</MenuItem>
                      <MenuItem value="GB">United Kingdom</MenuItem>
                    </Select>
                  </FormControl>
                </Stack>
              </Box>
            );
          })}
        </Stack>
      </Box>

      {/* Contact Information Section */}
      <Box>
        <Typography sx={{ fontWeight: 600, color: "text.primary", mb: 3, fontSize: '1.25rem', display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 8, height: 24, bgcolor: "secondary.main", borderRadius: "4px" }} />
            Contact Details
        </Typography>

        <Box sx={{ p: 3, borderRadius: "16px", border: "1px solid", borderColor: "divider", bgcolor: "background.paper" }}>
            <Stack spacing={2.5}>
                <TextField
                  label="Email address"
                  type="email"
                  value={contact.email}
                  onChange={(event) => handleContactChange("email", event.target.value)}
                  error={!!errors.contact.email}
                  helperText={errors.contact.email}
                  fullWidth
                  sx={customFieldStyles}
                />
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5}>
                  <Box sx={{ minWidth: 200, flex: 1 }}>
                    <Autocomplete
                      options={countryCodes}
                      getOptionLabel={(option) => option.label}
                      value={countryCodes.find((code) => code.code === contact.countryCode) || countryCodes[0]}
                      onChange={(_, value) => handleContactChange("countryCode", value?.code ?? "1")}
                      renderInput={(params) => (
                        <TextField {...params} label="Country code" variant="outlined" sx={customFieldStyles} />
                      )}
                    />
                  </Box>
                  <TextField
                    label="Phone number"
                    value={contact.phone}
                    onChange={(event) => handleContactChange("phone", event.target.value)}
                    fullWidth
                    error={!!errors.contact.phone}
                    helperText={errors.contact.phone}
                    sx={{ ...customFieldStyles, flex: 2 }}
                  />
                </Stack>
            </Stack>
        </Box>
      </Box>

      {/* Button Section */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={submitting}
          color="primary"
          sx={{
             textTransform: "none",
             fontWeight: 700,
             px: 5,
             py: 2,
             fontSize: '1.1rem',
             borderRadius: "100px",
             boxShadow: `0 10px 15px -3px`,
             "&:hover": { transform: "translateY(-1px)", boxShadow: `0 10px 25px -3px` },
             transition: "all 0.2s ease"
          }}
        >
          {submitting ? "Processing..." : "Confirm & Pay"}
        </Button>
      </Box>
      
      {submitError && (
        <Box sx={{ bgcolor: "error.light", p: 2, borderRadius: "8px", border: "1px solid", borderColor: "error.main", mt: 2 }}>
            <Typography variant="body2" color="error.contrastText" sx={{ fontWeight: 500 }}>
                {submitError}
            </Typography>
        </Box>
      )}
    </Stack>
  );
};

export default UnifiedBookingForm;
