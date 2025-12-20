import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Results from './pages/Results'
import Booking from './pages/Booking'
import Navbar from './components/Navbar'
import Confirmation from './pages/Confirmation'
import Activities from './pages/Activities'
import CheckBooking from './pages/CheckBooking'
import ChatBot from './components/chatbot/Chatbot'
import PaymentRedirect from './pages/payment/PaymentRedirect'
import PaymentReturn from './pages/payment/PaymentReturn'
import PaymentFailure from './pages/payment/PaymentFailure'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Results />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/check-booking" element={<CheckBooking />} />
        <Route path="/payment/redirect" element={<PaymentRedirect />} />
        <Route path="/payment/return" element={<PaymentReturn />} />
        <Route path="/payment/failure" element={<PaymentFailure />} />
      </Routes>

      <ChatBot />
    </>
  )
}

export default App
