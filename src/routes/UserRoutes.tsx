import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import UserProfile from '../pages/UserProfile'
import UserRegistration from '../pages/UserRegistration'
import Results from '../pages/Results'
import Booking from '../pages/Booking'
import Confirmation from '../pages/Confirmation'
import Activities from '../pages/Activities'
import CheckBooking from '../pages/CheckBooking'
import PaymentRedirect from '../pages/payment/PaymentRedirect'
import PaymentReturn from '../pages/payment/PaymentReturn'
import PaymentFailure from '../pages/payment/PaymentFailure'
import Layout from '../pages/Layout'
import ChatBot from '../components/chatbot/Chatbot'

function UserRoutes() {
    return (
        <>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="profile" element={<UserProfile />} />
                    <Route path="registration" element={<UserRegistration />} />
                    <Route path="results" element={<Results />} />
                    <Route path="booking" element={<Booking />} />
                    <Route path="confirmation" element={<Confirmation />} />
                    <Route path="activities" element={<Activities />} />
                    <Route path="check-booking" element={<CheckBooking />} />
                    <Route path="payment">
                        <Route path="redirect" element={<PaymentRedirect />} />
                        <Route path="return" element={<PaymentReturn />} />
                        <Route path="failure" element={<PaymentFailure />} />
                    </Route>
                </Route>
            </Routes>

            <ChatBot />
        </>
    )
}

export default UserRoutes