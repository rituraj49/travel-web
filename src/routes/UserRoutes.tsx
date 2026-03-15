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
import HotelSearchResults from '../pages/hotel/HotelSearchResults'
import HotelBookingPage from '../pages/hotel/HotelBookingPage'
import HotelBooking from '../pages/hotel/HotelBooking'
import About from '../pages/About'
import Careers from '../pages/Careers'
import Press from '../pages/Press'
import Blog from '../pages/Blog'
import HelpCenter from '../pages/HelpCenter'
import Terms from '../pages/Terms'
import Privacy from '../pages/Privacy'
import Contact from '../pages/Contact'
import UnifiedBooking from '../pages/UnifiedBooking'
import UnifiedBookingConfirmation from '../pages/UnifiedBookingConfirmation'

function UserRoutes() {
    return (
        <>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home searchType='flights' />} />
                    <Route path="hotels">
                        <Route index element={<Home searchType='hotels' />} />
                        <Route path="results" element={<HotelSearchResults />} />
                        <Route path="confirmation" element={<HotelBookingPage />} />
                        <Route path="booking" element={<HotelBooking />} />
                    </Route>
                    <Route path="profile" element={<UserProfile />} />
                    <Route path="registration" element={<UserRegistration />} />
                    <Route path="results" element={<Results />} />
                    <Route path="booking" element={<Booking />} />
                    <Route path="confirmation" element={<Confirmation />} />
                    <Route path="activities" element={<Activities />} />
                    <Route path="check-booking" element={<CheckBooking />} />
                    <Route path="unified-booking" element={<UnifiedBooking />} />
                    <Route path="unified-booking/confirmation" element={<UnifiedBookingConfirmation />} />
                    <Route path="about" element={<About />} />
                    <Route path="careers" element={<Careers />} />
                    <Route path="press" element={<Press />} />
                    <Route path="blog" element={<Blog />} />
                    <Route path="help" element={<HelpCenter />} />
                    <Route path="terms" element={<Terms />} />
                    <Route path="privacy" element={<Privacy />} />
                    <Route path="contact" element={<Contact />} />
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