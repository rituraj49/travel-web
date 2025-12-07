import React, { useState } from 'react';
import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    TextField,
    Typography,
    MenuItem,
    Divider,
    InputAdornment,
    Paper,
    Stepper,
    Step,
    StepLabel,
    Fade,
    Alert,
    Snackbar,
    Stack,
} from '@mui/material';
import {
    Person,
    Email,
    Phone,
    CreditCard,
    CalendarMonth,
    CheckCircle,
} from '@mui/icons-material';
import type { HotelBookingRequest, Guest, Payment } from '../../types/hotelBookingTypes';

interface HotelBookingFormProps {
    hotelOfferId?: string;
    onSubmit?: (bookingData: HotelBookingRequest) => void;
}

const titleOptions = [
    { value: 'MR', label: 'Mr.' },
    { value: 'MRS', label: 'Mrs.' },
    { value: 'MS', label: 'Ms.' },
    { value: 'DR', label: 'Dr.' },
];

const cardVendors = [
    { value: 'VI', label: 'Visa', icon: '💳' },
    { value: 'MC', label: 'Mastercard', icon: '💳' },
    { value: 'AX', label: 'American Express', icon: '💳' },
    { value: 'DC', label: 'Diners Club', icon: '💳' },
];

const steps = ['Guest Information', 'Payment Details', 'Review & Confirm'];

export const HotelBookingForm: React.FC<HotelBookingFormProps> = ({
    hotelOfferId = '4L8PRJPEN7',
    onSubmit,
}) => {
    const [activeStep, setActiveStep] = useState(0);
    const [showSuccess, setShowSuccess] = useState(false);

    // Guest Information State
    const [guestInfo, setGuestInfo] = useState<Guest>({
        tid: 1,
        title: 'MR',
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
    });

    // Payment Information State
    const [paymentInfo, setPaymentInfo] = useState<Payment>({
        method: 'CREDIT_CARD',
        paymentCard: {
            paymentCardInfo: {
                vendorCode: 'VI',
                cardNumber: '',
                expiryDate: '',
                holderName: '',
            },
        },
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleGuestChange = (field: keyof Guest, value: string) => {
        setGuestInfo((prev) => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const handlePaymentChange = (field: keyof Payment['paymentCard']['paymentCardInfo'], value: string) => {
        setPaymentInfo((prev) => ({
            ...prev,
            paymentCard: {
                paymentCardInfo: {
                    ...prev.paymentCard.paymentCardInfo,
                    [field]: value,
                },
            },
        }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const validateGuestInfo = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!guestInfo.firstName.trim()) {
            newErrors.firstName = 'First name is required';
        }
        if (!guestInfo.lastName.trim()) {
            newErrors.lastName = 'Last name is required';
        }
        if (!guestInfo.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestInfo.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (!guestInfo.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\+?[\d\s-()]+$/.test(guestInfo.phone)) {
            newErrors.phone = 'Invalid phone number format';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validatePaymentInfo = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!paymentInfo.paymentCard.paymentCardInfo.holderName.trim()) {
            newErrors.holderName = 'Cardholder name is required';
        }
        if (!paymentInfo.paymentCard.paymentCardInfo.cardNumber.trim()) {
            newErrors.cardNumber = 'Card number is required';
        } else if (!/^\d{13,19}$/.test(paymentInfo.paymentCard.paymentCardInfo.cardNumber.replace(/\s/g, ''))) {
            newErrors.cardNumber = 'Invalid card number';
        }
        if (!paymentInfo.paymentCard.paymentCardInfo.expiryDate.trim()) {
            newErrors.expiryDate = 'Expiry date is required';
        } else if (!/^\d{2}\d{2}$/.test(paymentInfo.paymentCard.paymentCardInfo.expiryDate)) {
            newErrors.expiryDate = 'Invalid format (use MMYY)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (activeStep === 0 && !validateGuestInfo()) {
            return;
        }
        if (activeStep === 1 && !validatePaymentInfo()) {
            return;
        }
        setActiveStep((prev) => prev + 1);
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    const handleSubmit = () => {
        const bookingData: HotelBookingRequest = {
            data: {
                type: 'hotel-order',
                guests: [guestInfo],
                travelAgent: {
                    contact: {
                        email: guestInfo.email,
                    },
                },
                roomAssociations: [
                    {
                        guestReferences: [{ guestReference: '1' }],
                        hotelOfferId: hotelOfferId,
                    },
                ],
                payment: paymentInfo,
            },
        };

        console.log('Booking Data:', JSON.stringify(bookingData, null, 2));

        if (onSubmit) {
            onSubmit(bookingData);
        }

        setShowSuccess(true);
    };

    const formatCardNumber = (value: string) => {
        const cleaned = value.replace(/\s/g, '');
        const chunks = cleaned.match(/.{1,4}/g);
        return chunks ? chunks.join(' ') : cleaned;
    };

    const renderGuestInformation = () => (
        <Fade in={activeStep === 0}>
            <Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3, color: 'primary.main' }}>
                    Guest Information
                </Typography>
                <Stack spacing={3}>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        <TextField
                            select
                            label="Title"
                            value={guestInfo.title}
                            onChange={(e) => handleGuestChange('title', e.target.value)}
                            variant="outlined"
                            sx={{
                                flex: '0 0 120px',
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                },
                            }}
                        >
                            {titleOptions.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField
                            fullWidth
                            label="First Name"
                            value={guestInfo.firstName}
                            onChange={(e) => handleGuestChange('firstName', e.target.value.toUpperCase())}
                            error={!!errors.firstName}
                            helperText={errors.firstName}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Person color="action" />
                                        </InputAdornment>
                                    ),
                                }
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                },
                            }}
                        />
                        <TextField
                            fullWidth
                            label="Last Name"
                            value={guestInfo.lastName}
                            onChange={(e) => handleGuestChange('lastName', e.target.value.toUpperCase())}
                            error={!!errors.lastName}
                            helperText={errors.lastName}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Person color="action" />
                                        </InputAdornment>
                                    ),
                                }
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                },
                            }}
                        />
                    </Stack>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        <TextField
                            fullWidth
                            label="Email Address"
                            type="email"
                            value={guestInfo.email}
                            onChange={(e) => handleGuestChange('email', e.target.value)}
                            error={!!errors.email}
                            helperText={errors.email}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Email color="action" />
                                        </InputAdornment>
                                    ),
                                }
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                },
                            }}
                        />
                        <TextField
                            fullWidth
                            label="Phone Number"
                            placeholder="+33679278416"
                            value={guestInfo.phone}
                            onChange={(e) => handleGuestChange('phone', e.target.value)}
                            error={!!errors.phone}
                            helperText={errors.phone}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Phone color="action" />
                                        </InputAdornment>
                                    ),
                                }
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                },
                            }}
                        />
                    </Stack>
                </Stack>
            </Box>
        </Fade>
    );

    const renderPaymentInformation = () => (
        <Fade in={activeStep === 1}>
            <Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3, color: 'primary.main' }}>
                    Payment Details
                </Typography>
                <Stack spacing={3}>
                    <TextField
                        select
                        fullWidth
                        label="Card Type"
                        value={paymentInfo.paymentCard.paymentCardInfo.vendorCode}
                        onChange={(e) => handlePaymentChange('vendorCode', e.target.value)}
                        variant="outlined"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                            },
                        }}
                    >
                        {cardVendors.map((vendor) => (
                            <MenuItem key={vendor.value} value={vendor.value}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <span>{vendor.icon}</span>
                                    <span>{vendor.label}</span>
                                </Box>
                            </MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        fullWidth
                        label="Cardholder Name"
                        value={paymentInfo.paymentCard.paymentCardInfo.holderName}
                        onChange={(e) => handlePaymentChange('holderName', e.target.value.toUpperCase())}
                        error={!!errors.holderName}
                        helperText={errors.holderName}
                        placeholder="BOB SMITH"
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person color="action" />
                                    </InputAdornment>
                                ),
                            }
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                            },
                        }}
                    />
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        <TextField
                            fullWidth
                            label="Card Number"
                            value={formatCardNumber(paymentInfo.paymentCard.paymentCardInfo.cardNumber)}
                            onChange={(e) => {
                                const cleaned = e.target.value.replace(/\s/g, '');
                                handlePaymentChange('cardNumber', cleaned);
                            }}
                            error={!!errors.cardNumber}
                            helperText={errors.cardNumber}
                            placeholder="4151 2897 2247 1370"
                            inputProps={{ maxLength: 19 }}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <CreditCard color="action" />
                                        </InputAdornment>
                                    ),
                                }
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                },
                            }}
                        />
                        <TextField
                            label="Expiry Date"
                            placeholder="0826"
                            value={paymentInfo.paymentCard.paymentCardInfo.expiryDate}
                            onChange={(e) => handlePaymentChange('expiryDate', e.target.value.replace('/', ''))}
                            error={!!errors.expiryDate}
                            helperText={errors.expiryDate || 'Format: MMYY'}
                            sx={{
                                flex: '0 0 200px',
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                },
                            }}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <CalendarMonth color="action" />
                                        </InputAdornment>
                                    ),
                                }
                            }}
                        />
                    </Stack>
                </Stack>
                <Alert severity="info" sx={{ mt: 3, borderRadius: 2 }}>
                    Your payment information is secured with industry-standard encryption
                </Alert>
            </Box>
        </Fade>
    );

    const renderReviewConfirm = () => (
        <Fade in={activeStep === 2}>
            <Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3, color: 'primary.main' }}>
                    Review & Confirm
                </Typography>

                <Paper elevation={0} sx={{ p: 3, mb: 3, bgcolor: 'background.default', borderRadius: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                        Guest Information
                    </Typography>
                    <Stack spacing={2}>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Name
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                    {guestInfo.title}. {guestInfo.firstName} {guestInfo.lastName}
                                </Typography>
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Email
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                    {guestInfo.email}
                                </Typography>
                            </Box>
                        </Stack>
                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Phone
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                {guestInfo.phone}
                            </Typography>
                        </Box>
                    </Stack>
                </Paper>

                <Paper elevation={0} sx={{ p: 3, mb: 3, bgcolor: 'background.default', borderRadius: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                        Payment Information
                    </Typography>
                    <Stack spacing={2}>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Card Type
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                    {cardVendors.find((v) => v.value === paymentInfo.paymentCard.paymentCardInfo.vendorCode)?.label}
                                </Typography>
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Cardholder
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                    {paymentInfo.paymentCard.paymentCardInfo.holderName}
                                </Typography>
                            </Box>
                        </Stack>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Card Number
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                    **** **** **** {paymentInfo.paymentCard.paymentCardInfo.cardNumber.slice(-4)}
                                </Typography>
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Expiry Date
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                    {paymentInfo.paymentCard.paymentCardInfo.expiryDate}
                                </Typography>
                            </Box>
                        </Stack>
                    </Stack>
                </Paper>

                <Alert severity="success" icon={<CheckCircle />} sx={{ borderRadius: 2 }}>
                    Please review all information carefully before confirming your booking
                </Alert>
            </Box>
        </Fade>
    );

    return (
        <Container maxWidth="md" sx={{ py: 6 }}>
            <Card
                elevation={0}
                sx={{
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.98) 100%)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid',
                    borderColor: 'divider',
                    overflow: 'hidden',
                }}
            >
                <Box
                    sx={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        py: 4,
                        px: 3,
                        color: 'white',
                    }}
                >
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                        Hotel Booking
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                        Complete your reservation in just a few steps
                    </Typography>
                </Box>

                <CardContent sx={{ p: 4 }}>
                    <Stepper activeStep={activeStep} sx={{ mb: 5 }}>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>

                    <Box sx={{ minHeight: 400 }}>
                        {activeStep === 0 && renderGuestInformation()}
                        {activeStep === 1 && renderPaymentInformation()}
                        {activeStep === 2 && renderReviewConfirm()}
                    </Box>

                    <Divider sx={{ my: 4 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                        <Button
                            variant="outlined"
                            onClick={handleBack}
                            disabled={activeStep === 0}
                            sx={{
                                borderRadius: 2,
                                px: 4,
                                py: 1.5,
                                textTransform: 'none',
                                fontSize: '1rem',
                            }}
                        >
                            Back
                        </Button>
                        {activeStep === steps.length - 1 ? (
                            <Button
                                variant="contained"
                                onClick={handleSubmit}
                                sx={{
                                    borderRadius: 2,
                                    px: 5,
                                    py: 1.5,
                                    textTransform: 'none',
                                    fontSize: '1rem',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
                                    '&:hover': {
                                        boxShadow: '0 6px 30px rgba(102, 126, 234, 0.6)',
                                    },
                                }}
                            >
                                Confirm Booking
                            </Button>
                        ) : (
                            <Button
                                variant="contained"
                                onClick={handleNext}
                                sx={{
                                    borderRadius: 2,
                                    px: 5,
                                    py: 1.5,
                                    textTransform: 'none',
                                    fontSize: '1rem',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
                                    '&:hover': {
                                        boxShadow: '0 6px 30px rgba(102, 126, 234, 0.6)',
                                    },
                                }}
                            >
                                Next
                            </Button>
                        )}
                    </Box>
                </CardContent>
            </Card>

            <Snackbar
                open={showSuccess}
                autoHideDuration={6000}
                onClose={() => setShowSuccess(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setShowSuccess(false)}
                    severity="success"
                    variant="filled"
                    sx={{ width: '100%', borderRadius: 2 }}
                >
                    Booking submitted successfully! Thank you for choosing our services.
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default HotelBookingForm;
