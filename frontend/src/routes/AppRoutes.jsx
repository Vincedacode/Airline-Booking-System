import { Route, Routes } from 'react-router-dom';

import Home from '../pages/Home/Home.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';

import Americas from '../pages/Americas/Americas.jsx';
import WhyAetheris from '../pages/WhyAetheris/WhyAetheris.jsx';
import BookFlight from '../pages/BookFlight/BookFlight.jsx';

import Login from '../pages/Login/Login.jsx';
import Register from '../pages/Register/Register.jsx';
import ForgotPassword from '../pages/ForgotPassword/ForgotPassword.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/book-flight" element={<BookFlight />} />
      <Route path="/americas" element={<Americas />} />
      <Route path="/why-aetheris" element={<WhyAetheris />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
