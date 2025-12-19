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
      </Routes>

      <ChatBot />
    </>
  )
}

export default App
