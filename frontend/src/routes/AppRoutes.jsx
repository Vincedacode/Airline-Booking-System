import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home/Home.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';
import Login from '../pages/Login/Login.jsx';
import Register from '../pages/Register/Register.jsx';
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword.jsx";
import WhyAetheris from "../pages/WhyAetheris/WhyAetheris.jsx";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
       <Route path="/forgot-password" element={<ForgotPassword />} />
       <Route path="/why-aetheris" element={<WhyAetheris />} />
      
    </Routes>
  );
}