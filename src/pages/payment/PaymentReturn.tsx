import { useNavigate, useSearchParams } from "react-router-dom"
import { useAppDispatch } from "../../redux/store/hooks";
import { useEffect } from "react";
import { flights } from "../../config/api/endpoints";
import { setFlightBooking } from "../../redux/slices/bookingSlice";
import { Button } from "@mui/material";

function PaymentReturn() {
    const [params] = useSearchParams();
    const txnid = params.get("txnid");
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        console.log("txn id in params: ", txnid)
        const int = setInterval(() => {
            (async () => {
                // let txnidFinal = txnid;
                // if (txnid?.includes(",")) {
                //     txnidFinal = txnid.split(',')[0];
                // }
                const res = await flights.paymentStatusPoll(txnid);
                if (res.data === "SUCCESS") {
                    clearInterval(int);
                    try {
                        const res = await flights.bookingAfterPayment(txnid);
                        dispatch(setFlightBooking(res.data));
                        navigate("/confirmation")
                    } catch (error) {
                        console.error("error while booking after payment")
                    }
                }

                if (res.data === "FAILURE") {
                    clearInterval(int);
                    navigate("/payment/failure");
                }

            })();
        }, 3000);
    }, [txnid, dispatch, navigate]);

    return (
        <div>
            <Button onClick={async () => {
                try {
                    const res = await flights.bookingAfterPayment(txnid);
                    dispatch(setFlightBooking(res.data));
                    navigate("/booking")
                } catch (error) {
                    console.error("error while booking after payment")
                }
            }}>fetch</Button>
        </div>
    )
}

export default PaymentReturn