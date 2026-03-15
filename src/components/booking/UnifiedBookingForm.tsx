import React, { useEffect, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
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
import { id } from "date-fns/locale";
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

const vendorOptions = [
  { value: "VI", label: "Visa" },
  { value: "MC", label: "Mastercard" },
  { value: "AX", label: "Amex" },
  { value: "DC", label: "Diners Club" },
];

const UnifiedBookingForm: React.FC<UnifiedBookingFormProps> = ({ onSubmit }) => {
  const dispatch = useAppDispatch();
  const { unifiedTravelers, selectedFlight, selectedHotel, flightBooking, hotelBooking } = useAppSelector((state) => state.package);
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
        (traveler, index) =>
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
  const [paymentErrors, setPaymentErrors] = useState<Record<string, string>>({});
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
    console.log("contact change: ", field, value);
    const updatedContact = { ...contact, [field]: value };
    setContact(updatedContact);
    const { errors: contactErrors } = validateContact(updatedContact);
    setErrors((prev) => ({ ...prev, contact: contactErrors }));
  };

  const handlePaymentChange = (field: keyof PaymentInfo, value: string) => {
    setPayment((prev) => ({ ...prev, [field]: value }));
  };

  const validatePayment = () => {
    const newErrors: Record<string, string> = {};
    if (!payment.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
    if (!payment.expiryDate.trim()) newErrors.expiryDate = "Expiry date is required";
    if (!payment.holderName.trim()) newErrors.holderName = "Cardholder name is required";
    if (!payment.securityCode.trim()) newErrors.securityCode = "Security code is required";
    setPaymentErrors(newErrors);
    return newErrors;
  };

  const handleSubmit = async () => {
    console.log("handle submit called with: ", { unifiedTravelers, contact, payment });
    const passengerErrors = unifiedTravelers.map((traveler) => validateTravelerFields(traveler));
    const { errors: contactErrors } = validateContact(contact);
    // const paymentValidationErrors = validatePayment();

    // const hasPaymentErrors = Object.keys(paymentValidationErrors).length > 0;

    if (
      passengerErrors.some((err) => Object.values(err).some((value) => value !== "")) ||
      Object.values(contactErrors).some((value) => value !== "")
      // || hasPaymentErrors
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
          }]

          console.log("pass each: ", pass);
          return {
            id: index + 1 + "",
            dateOfBirth: pass.dateOfBirth,
            gender: pass.gender.toUpperCase(),
            firstName: pass.firstName,
            lastName: pass.lastName,
            email: contact.email,
            phones: contact.phone ? [{ number: contact.phone, countryCallingCode: contact.countryCode, deviceType: 'MOBILE' }] : [],
            documents: documents,
          }
        })

        console.log("book flight traveleres final: ", travelers);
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
      console.error("Booking failed:", error);
      setSubmitError(error?.message || "Failed to book travel components");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: "background.paper" }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Traveler information
        </Typography>
        <Button onClick={() => console.log({ flightBooking, hotelBooking })}>booked responses</Button>
        <Button onClick={() => console.log(unifiedTravelers)}>travelersDetals</Button>
        <Button onClick={() => console.log(contact)}>contact</Button>
        <Stack spacing={2}>
          {unifiedTravelers.map((traveler, index) => {
            const passportDoc = ensureDocument(traveler);
            return (
              <Paper
                key={index}
                elevation={1}
                sx={{ p: 2, borderRadius: 1, border: 1, borderColor: "divider" }}
              >
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Traveler {index + 1}
                </Typography>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={2} flexWrap="wrap">
                    <TextField
                      label="First name"
                      value={traveler.firstName}
                      onChange={(event) =>
                        handlePassengerChange(index, "firstName", event.target.value)
                      }
                      fullWidth
                      error={!!errors.passengers[index]?.firstName}
                      helperText={errors.passengers[index]?.firstName}
                    />
                    <TextField
                      label="Last name"
                      value={traveler.lastName}
                      onChange={(event) =>
                        handlePassengerChange(index, "lastName", event.target.value)
                      }
                      fullWidth
                      error={!!errors.passengers[index]?.lastName}
                      helperText={errors.passengers[index]?.lastName}
                    />
                  </Stack>

                  <Stack direction="row" spacing={2} flexWrap="wrap">
                    <FormControl sx={{ minWidth: 160 }}>
                      <InputLabel>Gender</InputLabel>
                      <Select
                        value={traveler.gender}
                        label="Gender"
                        onChange={(event) =>
                          handlePassengerChange(index, "gender", event.target.value)
                        }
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
                        handlePassengerChange(
                          index,
                          "dateOfBirth",
                          newValue ? newValue.toISOString().split("T")[0] : ""
                        )
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!errors.passengers[index]?.dob,
                          helperText: errors.passengers[index]?.dob,
                        },
                      }}
                    />
                  </Stack>

                  <Stack direction="row" spacing={2} flexWrap="wrap">
                    <TextField
                      label="Passport number"
                      value={passportDoc.number}
                      onChange={(event) => handleDocumentChange(index, "number", event.target.value)}
                      fullWidth
                    />
                    <DatePicker
                      label="Passport expiry"
                      value={passportDoc.expiryDate ? new Date(passportDoc.expiryDate) : null}
                      onChange={(newValue) =>
                        handleDocumentChange(
                          index,
                          "expiryDate",
                          newValue ? newValue.toISOString().split("T")[0] : ""
                        )
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!errors.passengers[index]?.expiryDate,
                          helperText: errors.passengers[index]?.expiryDate,
                        },
                      }}
                    />
                  </Stack>

                  <FormControl fullWidth>
                    <InputLabel>Nationality</InputLabel>
                    <Select
                      value={passportDoc.nationality}
                      label="Nationality"
                      onChange={(event) =>
                        handleDocumentChange(index, "nationality", event.target.value)
                      }
                    >
                      <MenuItem value="IN">India</MenuItem>
                      <MenuItem value="US">United States</MenuItem>
                      <MenuItem value="GB">United Kingdom</MenuItem>
                    </Select>
                  </FormControl>
                </Stack>
              </Paper>
            );
          })}
        </Stack>
      </Paper>

      <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: "background.paper" }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Contact information
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Email"
            type="email"
            value={contact.email}
            onChange={(event) => handleContactChange("email", event.target.value)}
            error={!!errors.contact.email}
            helperText={errors.contact.email}
            fullWidth
          />
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Box sx={{ minWidth: 200 }}>
              <Autocomplete
                options={countryCodes}
                getOptionLabel={(option) => option.label}
                value={countryCodes.find((code) => code.code === contact.countryCode) || countryCodes[0]}
                onChange={(_, value) => handleContactChange("countryCode", value?.code ?? "1")}
                renderInput={(params) => (
                  <TextField {...params} label="Country code" variant="outlined" />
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
            />
          </Stack>
        </Stack>
      </Paper>

      {/* <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: "background.paper" }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Payment details
        </Typography>
        <Stack spacing={2}>
          <FormControl fullWidth>
            <InputLabel>Card provider</InputLabel>
            <Select
              value={payment.vendorCode}
              label="Card provider"
              onChange={(event) => handlePaymentChange("vendorCode", event.target.value)}
            >
              {vendorOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Card number"
            value={payment.cardNumber}
            onChange={(event) => handlePaymentChange("cardNumber", event.target.value)}
            fullWidth
            error={!!paymentErrors.cardNumber}
            helperText={paymentErrors.cardNumber}
          />
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <TextField
              label="Expiry (MM/YY)"
              value={payment.expiryDate}
              onChange={(event) => handlePaymentChange("expiryDate", event.target.value)}
              fullWidth
              error={!!paymentErrors.expiryDate}
              helperText={paymentErrors.expiryDate}
            />
            <TextField
              label="Security code"
              value={payment.securityCode}
              onChange={(event) => handlePaymentChange("securityCode", event.target.value)}
              fullWidth
              error={!!paymentErrors.securityCode}
              helperText={paymentErrors.securityCode}
            />
          </Stack>
          <TextField
            label="Cardholder name"
            value={payment.holderName}
            onChange={(event) => handlePaymentChange("holderName", event.target.value)}
            fullWidth
            error={!!paymentErrors.holderName}
            helperText={paymentErrors.holderName}
          />
        </Stack>
      </Paper> */}

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{ textTransform: "none" }}
          disabled={submitting}
        >
          Submit unified package
        </Button>
      </Box>
      {submitError && (
        <Typography variant="body2" color="error" sx={{ mt: 1 }}>
          {submitError}
        </Typography>
      )}
    </Stack>
  );
};

export default UnifiedBookingForm;
