import { useNavigate, useSearchParams } from "react-router-dom"
import { useAppDispatch } from "../../redux/store/hooks";
import { useEffect, useState } from "react";
import { flights } from "../../config/api/endpoints";
import { setFlightBooking } from "../../redux/slices/bookingSlice";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { set } from "lodash";

function PaymentReturn() {
    const [params] = useSearchParams();
    const txnid = params.get("txnid");
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [statusLoading, setStatusLoading] = useState(false);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [statusErrorMessage, setStatusErrorMessage] = useState<string | null>(null);
    const [bookingErrorMessage, setBookingErrorMessage] = useState<string | null>(null);
    // useEffect(() => {
    //     console.log("txn id in params: ", txnid)
    //     const int = setInterval(() => {
    //         (async () => {
    //             const res = await flights.paymentStatusPoll(txnid);
    //             if (res.data === "SUCCESS") {
    //                 clearInterval(int);
    //                 // await sleep(2000);
    //                 const bookingFetchInterval = setInterval(() => {
    //                     (async () => {
    //                         try {
    //                             const res = await flights.bookingAfterPayment(txnid);
    //                             console.log("booking after payment auto redirect response: ", res);
    //                             if (res.status === 200 && res.data.length > 0) {
    //                                 clearInterval(bookingFetchInterval);
    //                                 dispatch(setFlightBooking(res.data));
    //                                 navigate("/confirmation")
    //                             }
    //                         } catch (error) {
    //                             console.error("error while booking after payment")
    //                         }
    //                     })();
    //                 }, 3000);
    //             }

    //             if (res.data === "FAILURE") {
    //                 clearInterval(int);
    //                 navigate("/payment/failure");
    //             }

    //         })();
    //     }, 3000);
    // }, [txnid, dispatch, navigate]);

    useEffect(() => {
        if (!txnid) return;

        let paymentInterval: ReturnType<typeof setInterval> | null = null;
        let bookingInterval: ReturnType<typeof setInterval> | null = null;

        const checkPayment = async () => {
            try {
                setStatusLoading(true);
                const res = await flights.paymentStatusPoll(txnid);

                if (res.data === "SUCCESS") {
                    clearInterval(paymentInterval);
                    setStatusLoading(false);
                    bookingInterval = setInterval(async () => {
                        try {
                            setBookingLoading(true);
                            const res = await flights.bookingAfterPayment(txnid);
                            console.log("booking after payment auto redirect response: ", res);

                            if (res.status === 200 && res.data.length > 0) {
                                clearInterval(bookingInterval);
                                dispatch(setFlightBooking(res.data));
                                navigate("/confirmation");
                            }
                            setBookingLoading(false);
                        } catch (e) {
                            clearInterval(bookingInterval);
                            console.error("booking poll error:", e);
                            setBookingLoading(false);
                            navigate("/confirmation")
                            // setBookingErrorMessage(`Booking has failed from vendor side. Please contact support with txnid ${txnid}.`);
                        }
                    }, 3000);
                }

                if (res.data === "FAILURE") {
                    clearInterval(paymentInterval);
                    navigate("/payment/failure");
                }
            } catch (error) {
                console.error("payment status poll error:", error);
                clearInterval(paymentInterval);
                setStatusErrorMessage("Error checking payment status. Please try again later.");
                setStatusLoading(false);
            }
        };

        paymentInterval = setInterval(checkPayment, 3000);

        return () => {
            clearInterval(paymentInterval);
            clearInterval(bookingInterval);
        };

    }, [txnid, dispatch, navigate]);

    return (
        <Box
            sx={{
                height: "100vh",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            {
                statusLoading &&
                <>
                    <CircularProgress />
                    <Typography sx={{ ml: 2 }}>
                        Payment successfully processed. Confirming reservation. Please wait as it may take some time.
                    </Typography>
                </>
            }
            {
                statusErrorMessage &&
                <Typography color="error">
                    {statusErrorMessage}
                </Typography>
            }
            {
                bookingErrorMessage &&
                <Typography color="error">
                    {bookingErrorMessage}
                </Typography>
            }
        </Box>
    )
}

export default PaymentReturn