import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './Auth/Login/Login.jsx'
import Register from './Auth/Register/Register.jsx'
import AppLayout from './Layouts/AppLayout/AppLayout.jsx'
import Home from './Pages/Home/Home.jsx'
import Services from './Pages/Services/Services.jsx'
import Booking from './Pages/Booking/Booking.jsx'
import ScrollToTop from './Components/ScrollToTop/ScrollToTop.jsx'
import Profile from './Pages/Profile/Profile.jsx'
import Contact from './Pages/Contact/Contact.jsx'


function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App

