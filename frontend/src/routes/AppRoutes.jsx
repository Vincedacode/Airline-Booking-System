
import { Route, Routes } from 'react-router-dom';

import Home from '../pages/Home/Home.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';

import Americas from '../pages/Americas/Americas.jsx';
import WhyAetheris from '../pages/WhyAetheris/WhyAetheris.jsx';


import Login from '../pages/Login/Login.jsx';
import Register from '../pages/Register/Register.jsx';
import ForgotPassword from '../pages/ForgotPassword/ForgotPassword.jsx';

import FlightResults from '../pages/Booking/FlightResults.jsx';
import PassengerDetails from '../pages/Booking/PassengerDetails.jsx';
import SeatSelection from '../pages/Booking/SeatSelection.jsx';
import BookingReview from '../pages/Booking/BookingReview.jsx';
import Payment from '../pages/Booking/Payment.jsx';
import BookingConfirmation from '../pages/Booking/BookingConfirmation.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/americas" element={<Americas />} />
      <Route path="/why-aetheris" element={<WhyAetheris />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/booking/results" element={<FlightResults />} />
      <Route path="/booking/passengers"element={<PassengerDetails />}/>
      <Route path="/booking/seats" element={<SeatSelection />}/>
      <Route path="/booking/review" element={<BookingReview />}/>
      <Route path="/booking/payment" element={<Payment />} />
      <Route path="/booking/confirmation" element={<BookingConfirmation />}/>
      
      

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
