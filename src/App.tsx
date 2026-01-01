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
import UserProfile from './pages/UserProfile'
import { useEffect } from 'react'
import { useKeycloak } from '@react-keycloak/web'
// import axiosInstance from './config/api/axios.config'
import axios from 'axios'
import { config } from './config/api/api.config'
import UserRegistration from './pages/UserRegistration'

// export const axiosInstance = axios.create({
//   baseURL: config.api_url
//   // baseURL: "http://13.61.185.172:8080"
// });

function App() {
  // const { keycloak, initialized } = useKeycloak();

  // useEffect(() => {
  //   if (!initialized) return;

  //   const id = axiosInstance.interceptors.request.use(config => {
  //     console.log("kc: ", keycloak)
  //     console.log("kc auth token: ", keycloak.authenticated)
  //     if (keycloak.authenticated) {
  //       config.headers.Authorization = `Bearer ${keycloak.token}`;
  //     }

  //     console.log("setting bearer token in request header", config);
  //     return config;
  //   });

  //   return () => {
  //     console.log("unmounting app")
  //     axiosInstance.interceptors.request.eject(id)
  //   };

  // }, [keycloak, initialized]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/registration" element={<UserRegistration />} />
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
