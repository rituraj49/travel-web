import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './redux/store'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'

function App() {
  // const dispatch = useDispatch<AppDispatch>();
  // const from = useSelector((state: RootState) => state.flightSearch.params.from);

  return (
    <>
      <Routes>
        <Navbar />
        <Route path="/" element={<Home />} />
        
      </Routes>
    </>
  )
}

export default App
