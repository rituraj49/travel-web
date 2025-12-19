import { Route, Routes } from "react-router-dom"
import Navbar from "../components/Navbar"
import Home from "../pages/Home"
import Results from "../pages/Results"
import Booking from "../pages/Booking"
import Confirmation from "../pages/Confirmation"
import Activities from "../pages/Activities"
import CheckBooking from "../pages/CheckBooking"
import ChatBot from "../components/chatbot/Chatbot"
import Layout from "../pages/Layout"

function UserRoutes() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" index element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/check-booking" element={<CheckBooking />} />
        </Route>
      </Routes>

      <ChatBot />
    </>
  )
}

export default UserRoutes