import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import AdminRoutes from './routes/AdminRoutes';
import UserRoutes from './routes/UserRoutes';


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
