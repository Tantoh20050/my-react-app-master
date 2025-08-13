import Navbar from './Navbar';
import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import Services from './Services';
import Laptops from './Laptops';
import Desktops from './Desktops';
import Brands from './Brands';
import ContactUs from './ContactUs';

function App() {
  return (
   <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/laptops" element={<Laptops />} />
      <Route path="/desktops" element={<Desktops />} />
      <Route path="/services" element={<Services />} />
      <Route path="/brands" element={<Brands />} />
      <Route path="/contactUs" element={<ContactUs />} />
    </Routes>
   </BrowserRouter>
  );
}

export default App;