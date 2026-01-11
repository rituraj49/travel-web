import './App.css'
import { useLocation } from 'react-router-dom'
import AdminRoutes from './routes/AdminRoutes'
import UserRoutes from './routes/UserRoutes'

// export const axiosInstance = axios.create({
//   baseURL: config.api_url
//   // baseURL: "http://13.61.185.172:8080"
// });

function App() {
  const location = useLocation();
  return (
    <>
      {
        location.pathname.includes('/admin') ? (
          <AdminRoutes />
        ) : (
          <UserRoutes />
        )
      }
    </>
  )
}

export default App
