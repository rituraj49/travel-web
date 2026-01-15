// import { useState } from "react";
// import {
//     Box,
//     Typography,
//     Paper,
//     TextField,
//     FormControl,
//     InputLabel,
//     Select,
//     MenuItem,
//     Button,
//     Radio,
//     RadioGroup,
//     FormControlLabel,
//     FormLabel,
//     Divider,
//     Stack,
//     Alert,
// } from "@mui/material";
// import {
//     CreditCard as CreditCardIcon,
//     AccountBalance as BankIcon,
//     Payment as PaymentIcon,
//     Security as SecurityIcon,
// } from "@mui/icons-material";
// import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
// import BookingService from "../../services/bookingService";
// import { formatDate } from "../../utils/dateFormatter";
// import { useTranslation } from "react-i18next";
// import { initiatePayment } from "../../redux/slices/bookingSlice";
// import { useNavigate } from "react-router-dom";

// interface PaymentFormProps {
//     onNext: () => void;
//     onBack: () => void;
// }

// interface PaymentDetails {
//     paymentMethod: "card" | "netbanking" | "upi" | "wallet";
//     cardNumber: string;
//     expiryDate: string;
//     cvv: string;
//     cardHolderName: string;
//     upiId: string;
//     walletProvider: string;
//     netBankingBank: string;
// }

// interface PaymentErrors {
//     cardNumber: string;
//     expiryDate: string;
//     cvv: string;
//     cardHolderName: string;
//     upiId: string;
//     walletProvider: string;
//     netBankingBank: string;
// }

// const PaymentForm: React.FC<PaymentFormProps> = ({ onNext, onBack }: PaymentFormProps) => {
//     const { t } = useTranslation();
//     const dispatch = useAppDispatch();
//     const navigate = useNavigate();
//     const { selectedFlight, passengersCount, passengers, contact } = useAppSelector((state) => state.booking);

//     const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({
//         paymentMethod: "card",
//         cardNumber: "",
//         expiryDate: "",
//         cvv: "",
//         cardHolderName: "",
//         upiId: "",
//         walletProvider: "",
//         netBankingBank: "",
//     });

//     const [errors, setErrors] = useState<PaymentErrors>({
//         cardNumber: "",
//         expiryDate: "",
//         cvv: "",
//         cardHolderName: "",
//         upiId: "",
//         walletProvider: "",
//         netBankingBank: "",
//     });

//     const [isProcessing, setIsProcessing] = useState(false);
//     const [bookingError, setBookingError] = useState<string>("");

//     // Handle payment method change
//     const handlePaymentMethodChange = (method: PaymentDetails["paymentMethod"]) => {
//         setPaymentDetails(prev => ({ ...prev, paymentMethod: method }));
//         // Clear errors when switching payment methods
//         setErrors({
//             cardNumber: "",
//             expiryDate: "",
//             cvv: "",
//             cardHolderName: "",
//             upiId: "",
//             walletProvider: "",
//             netBankingBank: "",
//         });
//     };

//     // Handle input changes
//     const handleInputChange = (field: keyof PaymentDetails, value: string) => {
//         setPaymentDetails(prev => ({ ...prev, [field]: value }));

//         // Clear error for this field when user starts typing
//         if (errors[field as keyof PaymentErrors]) {
//             setErrors(prev => ({ ...prev, [field]: "" }));
//         }
//     };

//     // Simple validation functions
//     const validateCardNumber = (cardNumber: string): string => {
//         const cleaned = cardNumber.replace(/\s/g, "");
//         if (!cleaned) return t("payment.errors.cardRequired");
//         if (cleaned.length < 13 || cleaned.length > 19) return t("payment.errors.cardInvalid");
//         return "";
//     };

//     const validateExpiryDate = (expiryDate: string): string => {
//         if (!expiryDate) return t("payment.errors.expiryRequired");
//         const [month, year] = expiryDate.split("/");
//         const currentDate = new Date();
//         const currentYear = currentDate.getFullYear() % 100;
//         const currentMonth = currentDate.getMonth() + 1;

//         if (parseInt(month) < 1 || parseInt(month) > 12) return t("payment.errors.invalidMonth");
//         if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
//             return t("payment.errors.cardExpired");
//         }
//         return "";
//     };

//     const validateCVV = (cvv: string): string => {
//         if (!cvv) return t("payment.errors.cvvRequired");
//         if (cvv.length < 3 || cvv.length > 4) return t("payment.errors.cvvInvalid");
//         return "";
//     };

//     const validateName = (name: string): string => {
//         if (!name.trim()) return t("payment.errors.nameRequired");
//         if (name.trim().length < 2) return t("payment.errors.nameTooShort");
//         return "";
//     };

//     // Handle form submission
//     const handleSubmit = async () => {
//         setIsProcessing(true);
//         setBookingError("");

//         // Validate based on selected payment method
//         const newErrors: PaymentErrors = {
//             cardNumber: "",
//             expiryDate: "",
//             cvv: "",
//             cardHolderName: "",
//             upiId: "",
//             walletProvider: "",
//             netBankingBank: "",
//         };

//         if (paymentDetails.paymentMethod === "card") {
//             newErrors.cardNumber = validateCardNumber(paymentDetails.cardNumber);
//             newErrors.expiryDate = validateExpiryDate(paymentDetails.expiryDate);
//             newErrors.cvv = validateCVV(paymentDetails.cvv);
//             newErrors.cardHolderName = validateName(paymentDetails.cardHolderName);
//         } else if (paymentDetails.paymentMethod === "upi") {
//             if (!paymentDetails.upiId) newErrors.upiId = t("payment.errors.upiRequired");
//         } else if (paymentDetails.paymentMethod === "wallet") {
//             if (!paymentDetails.walletProvider) newErrors.walletProvider = t("payment.errors.walletRequired");
//         } else if (paymentDetails.paymentMethod === "netbanking") {
//             if (!paymentDetails.netBankingBank) newErrors.netBankingBank = t("payment.errors.bankRequired");
//         }

//         setErrors(newErrors);

//         // Check if there are any errors
//         const hasErrors = Object.values(newErrors).some(error => error !== "");

//         if (hasErrors) {
//             setIsProcessing(false);
//             return;
//         }

//         try {
//             // Validate booking data before proceeding
//             const validation = BookingService.validateBookingData(
//                 passengers.slice(0, passengersCount),
//                 contact,
//                 selectedFlight
//             );

//             if (!validation.isValid) {
//                 setBookingError(validation.errors.join(", "));
//                 setIsProcessing(false);
//                 return;
//             }

//             // Construct payload for payment initiation
//             // Converting passengers to TravelerDetails format similar to BookingService
//             const travelers = passengers.slice(0, passengersCount).map((passenger, index) => {
//                 const isLead = index === 0;
//                 const traveler: any = {
//                     id: String(index + 1),
//                     dateOfBirth: passenger.dob,
//                     gender: (passenger.gender || "").toUpperCase(),
//                     name: {
//                         firstName: passenger.firstName,
//                         lastName: passenger.lastName,
//                     },
//                 };

//                 if (isLead) {
//                     traveler.contact = {
//                         emailAddress: contact.email,
//                         phones: [
//                             {
//                                 deviceType: "MOBILE",
//                                 countryCallingCode: contact.countryCode.replace("+", ""),
//                                 number: contact.phone,
//                             },
//                         ],
//                     };
//                 }

//                 if (passenger.passport) {
//                     traveler.documents = [
//                         {
//                             documentType: "PASSPORT",
//                             number: passenger.passport,
//                             issuanceDate: "2020-01-01",
//                             expiryDate: "2030-01-01",
//                             issuanceCountry: "IN",
//                             validityCountry: "IN",
//                             holder: true,
//                         },
//                     ];
//                 }

//                 return traveler;
//             });

//             const orderContacts = [
//                 {
//                     addresseeName: {
//                         firstName: passengers[0]?.firstName || "Lead",
//                         lastName: passengers[0]?.lastName || "Passenger",
//                     },
//                     purpose: "STANDARD",
//                     emailAddress: contact.email,
//                     phones: [
//                         {
//                             deviceType: "MOBILE",
//                             countryCallingCode: contact.countryCode.replace("+", ""),
//                             number: contact.phone,
//                         },
//                     ]
//                 },
//             ];

//             const bookingPayload = {
//                 data: {
//                     type: "flight-order",
//                     flightOffers: [selectedFlight],
//                     travelers: travelers,
//                     contacts: orderContacts,
//                 },
//             };

//             const paymentPayload = {
//                 amount: selectedFlight.totalPrice,
//                 firstName: passengers[0].firstName,
//                 email: contact.email,
//                 phone: contact.phone,
//                 bookingTicketingRequest: bookingPayload
//             };

//             await dispatch(initiatePayment(paymentPayload)).unwrap();
//             navigate("/payment/redirect");

//         } catch (error: any) {
//             console.error("Payment processing failed:", error);
//             setBookingError(error.message || "Payment processing failed. Please try again.");
//         } finally {
//             setIsProcessing(false);
//         }
//     };

//     // Format card number with spaces
//     const formatCardNumber = (value: string) => {
//         const cleaned = value.replace(/\s/g, "");
//         const formatted = cleaned.replace(/(.{4})/g, "$1 ").trim();
//         return formatted.slice(0, 19); // Max 16 digits + 3 spaces
//     };

//     // Format expiry date
//     const formatExpiryDate = (value: string) => {
//         const cleaned = value.replace(/\D/g, "");
//         if (cleaned.length >= 2) {
//             return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
//         }
//         return cleaned;
//     };

//     if (!selectedFlight) {
//         return (
//             <Paper sx={{ p: 3, textAlign: "center" }}>
//                 <Typography variant="h6" color="error">
//                     No flight selected. Please go back and select a flight.
//                 </Typography>
//                 <Button variant="outlined" color="secondary" onClick={onBack} sx={{ mt: 2 }}>
//                     Go Back
//                 </Button>
//             </Paper>
//         );
//     }

//     const trip = selectedFlight.trips[0];
//     const firstLeg = trip.legs[0];
//     const lastLeg = trip.legs[trip.legs.length - 1];

//     return (
//         <Box sx={{ maxWidth: 1200, mx: "auto", p: 3 }}>
//             {/* Payment Method Selection */}
//             <Paper
//                 elevation={8}
//                 sx={{
//                     p: 3,
//                     mb: 3,
//                     borderRadius: 2,
//                     bgcolor: "background",
//                     boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
//                     width: "100%"
//                 }}
//             >
//                 <Typography variant="h5" sx={{ fontWeight: 600, color: "#EF7722", mb: 3 }}>
//                     {t("payment.title")}
//                 </Typography>

//                 {bookingError && (
//                     <Alert severity="error" sx={{ mb: 3 }}>
//                         {bookingError}
//                     </Alert>
//                 )}

//                 <FormControl component="fieldset">
//                     <FormLabel component="legend" sx={{ mb: 2, fontWeight: 500 }}>
//                         {t("payment.subtitle")}
//                     </FormLabel>
//                     <RadioGroup
//                         value={paymentDetails.paymentMethod}
//                         onChange={(e) => handlePaymentMethodChange(e.target.value as PaymentDetails["paymentMethod"])}
//                     >
//                         <FormControlLabel
//                             value="card"
//                             control={<Radio />}
//                             label={
//                                 <Box sx={{ display: "flex", alignItems: "center", ml: 1 }}>
//                                     <CreditCardIcon sx={{ mr: 1 }} />
//                                     <Typography>{t("payment.creditCard")}</Typography>
//                                 </Box>
//                             }
//                         />
//                         <FormControlLabel
//                             value="upi"
//                             control={<Radio />}
//                             label={
//                                 <Box sx={{ display: "flex", alignItems: "center", ml: 1 }}>
//                                     <PaymentIcon sx={{ mr: 1 }} />
//                                     <Typography>{t("payment.upi")}</Typography>
//                                 </Box>
//                             }
//                         />
//                         <FormControlLabel
//                             value="netbanking"
//                             control={<Radio />}
//                             label={
//                                 <Box sx={{ display: "flex", alignItems: "center", ml: 1 }}>
//                                     <BankIcon sx={{ mr: 1 }} />
//                                     <Typography>{t("payment.netBanking")}</Typography>
//                                 </Box>
//                             }
//                         />
//                         <FormControlLabel
//                             value="wallet"
//                             control={<Radio />}
//                             label={
//                                 <Box sx={{ display: "flex", alignItems: "center", ml: 1 }}>
//                                     <PaymentIcon sx={{ mr: 1 }} />
//                                     <Typography>{t("payment.wallet")}</Typography>
//                                 </Box>
//                             }
//                         />
//                     </RadioGroup>
//                 </FormControl>

//                 <Divider sx={{ my: 3 }} />

//                 {/* Payment Details Form */}
//                 {paymentDetails.paymentMethod === "card" && (
//                     <Stack spacing={3}>
//                         <Typography variant="h6" sx={{ fontWeight: 500 }}>
//                             Card Details
//                         </Typography>

//                         <TextField
//                             label={t("payment.cardNumber")}
//                             value={paymentDetails.cardNumber}
//                             onChange={(e) => handleInputChange("cardNumber", formatCardNumber(e.target.value))}
//                             fullWidth
//                             placeholder="1234 5678 9012 3456"
//                             error={!!errors.cardNumber}
//                             helperText={errors.cardNumber}
//                             InputProps={{
//                                 startAdornment: <CreditCardIcon sx={{ mr: 1, color: "text.secondary" }} />,
//                             }}
//                         />

//                         <Box sx={{ display: "flex", gap: 2 }}>
//                             <TextField
//                                 label={t("payment.expiryDate")}
//                                 value={paymentDetails.expiryDate}
//                                 onChange={(e) => handleInputChange("expiryDate", formatExpiryDate(e.target.value))}
//                                 placeholder="MM/YY"
//                                 error={!!errors.expiryDate}
//                                 helperText={errors.expiryDate}
//                                 sx={{ flex: 1 }}
//                             />
//                             <TextField
//                                 label={t("payment.cvv")}
//                                 value={paymentDetails.cvv}
//                                 onChange={(e) => handleInputChange("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
//                                 placeholder="123"
//                                 error={!!errors.cvv}
//                                 helperText={errors.cvv}
//                                 sx={{ flex: 1 }}
//                                 type="password"
//                             />
//                         </Box>

//                         <TextField
//                             label={t("payment.cardholderName")}
//                             value={paymentDetails.cardHolderName}
//                             onChange={(e) => handleInputChange("cardHolderName", e.target.value)}
//                             fullWidth
//                             placeholder="As shown on card"
//                             error={!!errors.cardHolderName}
//                             helperText={errors.cardHolderName}
//                         />
//                     </Stack>
//                 )}

//                 {paymentDetails.paymentMethod === "upi" && (
//                     <Stack spacing={3}>
//                         <Typography variant="h6" sx={{ fontWeight: 500 }}>
//                             UPI Details
//                         </Typography>

//                         <TextField
//                             label={t("payment.upiId")}
//                             value={paymentDetails.upiId}
//                             onChange={(e) => handleInputChange("upiId", e.target.value)}
//                             fullWidth
//                             placeholder="yourname@paytm / yourname@phonepe"
//                             error={!!errors.upiId}
//                             helperText={errors.upiId}
//                             InputProps={{
//                                 startAdornment: <PaymentIcon sx={{ mr: 1, color: "text.secondary" }} />,
//                             }}
//                         />
//                     </Stack>
//                 )}

//                 {paymentDetails.paymentMethod === "netbanking" && (
//                     <Stack spacing={3}>
//                         <Typography variant="h6" sx={{ fontWeight: 500 }}>
//                             Net Banking Details
//                         </Typography>

//                         <FormControl fullWidth error={!!errors.netBankingBank}>
//                             <InputLabel>{t("payment.selectBank")}</InputLabel>
//                             <Select
//                                 value={paymentDetails.netBankingBank}
//                                 onChange={(e) => handleInputChange("netBankingBank", e.target.value)}
//                                 label={t("payment.selectBank")}
//                             >
//                                 <MenuItem value="sbi">State Bank of India</MenuItem>
//                                 <MenuItem value="hdfc">HDFC Bank</MenuItem>
//                                 <MenuItem value="icici">ICICI Bank</MenuItem>
//                                 <MenuItem value="axis">Axis Bank</MenuItem>
//                                 <MenuItem value="kotak">Kotak Mahindra Bank</MenuItem>
//                                 <MenuItem value="pnb">Punjab National Bank</MenuItem>
//                             </Select>
//                             {errors.netBankingBank && (
//                                 <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
//                                     {errors.netBankingBank}
//                                 </Typography>
//                             )}
//                         </FormControl>
//                     </Stack>
//                 )}

//                 {paymentDetails.paymentMethod === "wallet" && (
//                     <Stack spacing={3}>
//                         <Typography variant="h6" sx={{ fontWeight: 500 }}>
//                             Digital Wallet Details
//                         </Typography>

//                         <FormControl fullWidth error={!!errors.walletProvider}>
//                             <InputLabel>{t("payment.selectWallet")}</InputLabel>
//                             <Select
//                                 value={paymentDetails.walletProvider}
//                                 onChange={(e) => handleInputChange("walletProvider", e.target.value)}
//                                 label={t("payment.selectWallet")}
//                             >
//                                 <MenuItem value="paytm">Paytm</MenuItem>
//                                 <MenuItem value="phonepe">PhonePe</MenuItem>
//                                 <MenuItem value="gpay">Google Pay</MenuItem>
//                                 <MenuItem value="amazonpay">Amazon Pay</MenuItem>
//                                 <MenuItem value="mobikwik">MobiKwik</MenuItem>
//                             </Select>
//                             {errors.walletProvider && (
//                                 <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
//                                     {errors.walletProvider}
//                                 </Typography>
//                             )}
//                         </FormControl>
//                     </Stack>
//                 )}
//             </Paper>

//             {/* Security Notice */}
//             <Paper
//                 elevation={2}
//                 sx={{
//                     p: 2,
//                     mb: 3,
//                     borderRadius: 1,
//                     bgcolor: "#f8f9fa",
//                     border: 1,
//                     borderColor: "#e9ecef"
//                 }}
//             >
//                 <Stack direction="row" spacing={2} alignItems="center">
//                     <SecurityIcon color="success" />
//                     <Box>
//                         <Typography variant="body2" fontWeight={500} color="text.primary">
//                             {t("payment.securePayment")}
//                         </Typography>
//                         <Typography variant="caption" color="text.secondary">
//                             {t("payment.paymentProtected")}
//                         </Typography>
//                     </Box>
//                 </Stack>
//             </Paper>

//             {/* Flight Summary Card */}
//             <Paper
//                 elevation={8}
//                 sx={{
//                     p: 3,
//                     mb: 3,
//                     borderRadius: 2,
//                     bgcolor: "background",
//                     boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
//                     width: "100%"
//                 }}
//             >
//                 <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
//                     {t("checkBooking.bookingSummary")}
//                 </Typography>

//                 <Stack spacing={2}>
//                     <Box sx={{ display: "flex", justifyContent: "space-between" }}>
//                         <Typography variant="body2" color="text.secondary">
//                             {firstLeg.departureAirport} → {lastLeg.arrivalAirport}
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                             {formatDate(firstLeg.departureDateTime)}
//                         </Typography>
//                     </Box>

//                     <Box sx={{ display: "flex", justifyContent: "space-between" }}>
//                         <Typography variant="body2" color="text.secondary">
//                             {passengersCount} Passenger{passengersCount > 1 ? "s" : ""}
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                             {trip.totalFlightDuration}
//                         </Typography>
//                     </Box>

//                     <Divider />

//                     <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                         <Typography variant="h6" fontWeight={600}>
//                             {t("checkBooking.totalAmount")}
//                         </Typography>
//                         <Typography variant="h5" fontWeight={600} sx={{ color: "#EF7722" }}>
//                             {selectedFlight.currencyCode} {selectedFlight.totalPrice}
//                         </Typography>
//                     </Box>
//                 </Stack>
//             </Paper>

//             {/* Action Buttons */}
//             <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
//                 <Button
//                     variant="outlined"
//                     color="secondary"
//                     onClick={onBack}
//                     disabled={isProcessing}
//                     sx={{ textTransform: "none", px: 4, py: 1.5 }}
//                 >
//                     {t("bookingPage.back")}
//                 </Button>

//                 <Button
//                     variant="contained"
//                     onClick={handleSubmit}
//                     disabled={isProcessing}
//                     sx={{
//                         bgcolor: "#EF7722",
//                         "&:hover": { bgcolor: "#D65A0A" },
//                         textTransform: "none",
//                         px: 4,
//                         py: 1.5,
//                     }}
//                 >
//                     {isProcessing ? "Processing Payment..." : `Pay ${selectedFlight.currencyCode} ${selectedFlight.totalPrice}`}
//                 </Button>
//             </Box>
//         </Box>
//     );
// };

// export default PaymentForm;
