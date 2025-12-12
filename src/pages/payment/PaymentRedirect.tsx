import React, { useEffect } from 'react'
import { useAppSelector } from '../../redux/store/hooks';

function PaymentRedirect() {
    const { paymentData } = useAppSelector((state) => state.booking);

    useEffect(() => {
        const form = document.createElement("form");
        form.method = "POST";
        // form.action = "https://test.payu.in/_payment";
        form.action = import.meta.env.VITE_PAYU_URL;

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
    }, []);
    return (
        <div>PaymentRedirect</div>
    )
}

export default PaymentRedirect;