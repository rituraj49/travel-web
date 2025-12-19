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

        let paymentInterval: number | undefined;
        let bookingInterval: number | undefined;

        const checkPayment = async () => {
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
                        console.error("booking poll error:", e);
                        setBookingLoading(false);
                    }
                }, 3000);
            }

            if (res.data === "FAILURE") {
                clearInterval(paymentInterval);
                navigate("/payment/failure");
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
            {/* <Button sx={{ mt: 20 }} onClick={async () => {
                try {
                    const res = await flights.bookingAfterPayment(txnid);
                    console.log("booking after payment response: ", res);
                    dispatch(setFlightBooking(res.data));
                    navigate("/confirmation")
                } catch (error) {
                    console.error("error while booking after payment")
                }
            }}>fetch</Button> */}
            <CircularProgress />
            <Typography sx={{ ml: 2 }}>
                {statusLoading
                    ? "Verifying Payment Status..."
                    : bookingLoading
                        ? "Finalizing your Booking..."
                        : "Processing..."}
            </Typography>
        </Box>
    )
}

export default PaymentReturn