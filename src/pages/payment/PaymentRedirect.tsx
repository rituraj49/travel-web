import React, { useEffect } from 'react'
import { useAppSelector } from '../../redux/store/hooks';
import { Box, CircularProgress, Typography } from '@mui/material';

function PaymentRedirect() {
    const { paymentData } = useAppSelector((state) => state.booking);

    useEffect(() => {
        if (!paymentData || Object.keys(paymentData).length === 0) {
            console.error("No payment data found");
            return;
        }

        const form = document.createElement("form");
        form.method = "POST";
        // form.action = "https://test.payu.in/_payment";
        form.action = import.meta.env.VITE_PAYU_URL || "https://test.payu.in/_payment";

        Object.entries(paymentData).forEach(([key, value]) => {
            const input = document.createElement("input");
            input.type = "hidden";
            input.name = key;

            typeof value === "string" ?
                input.value = value :
                input.value = String(value)

            form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
    }, [paymentData]);

    return (
        <Box sx={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center"
        }}>
            <CircularProgress />
            <Typography sx={{ mt: 2 }}>Redirecting to Payment Gateway...</Typography>
        </Box>
    )
}

export default PaymentRedirect;
