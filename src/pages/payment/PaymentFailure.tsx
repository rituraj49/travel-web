import React from 'react'
import { Box, Typography, Button, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

function PaymentFailure() {
    const navigate = useNavigate();

    return (
        <Box sx={{
            height: "100vh",
            bgcolor: "#f5f5f5",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 3
        }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 2, textAlign: 'center', maxWidth: 500 }}>
                <ErrorOutlineIcon color="error" sx={{ fontSize: 60, mb: 2 }} />
                <Typography variant="h5" gutterBottom fontWeight="600">
                    Payment Failed
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                    We couldn't process your payment. This might be due to insufficient funds, card limits, or a bank issue. Please try again.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                    <Button variant="outlined" onClick={() => navigate('/booking')}>
                        Try Again
                    </Button>
                    <Button variant="text" onClick={() => navigate('/')}>
                        Go Home
                    </Button>
                </Box>
            </Paper>
        </Box>
    )
}

export default PaymentFailure
