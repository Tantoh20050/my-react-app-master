import Navbar from './Navbar';
import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import Services from './Services';
import Laptops from './Laptops';
import Desktops from './Desktops';
import Brands from './Brands';
import ContactUs from './ContactUs';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (productOrAction) => {
    if (Array.isArray(productOrAction)) {
      // Handle cart array updates (like removal)
      setCart(productOrAction);
    } else {
      // Handle adding new items
      setCart(prevCart => {
        const existingItem = prevCart.find(item => item.id === productOrAction.id);
        if (existingItem) {
          return prevCart.map(item =>
            item.id === productOrAction.id
              ? { ...item, quantity: (item.quantity || 0) + 1 }
              : item
          );
        }
        return [...prevCart, { 
          ...productOrAction, 
          quantity: 1,
          price: typeof productOrAction.price === 'number' ? productOrAction.price : 0
        }];
      });
    }
  };

  return (
    <BrowserRouter>
      <Navbar cartCount={cart.reduce((sum, item) => sum + (item.quantity || 0), 0)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route 
          path="/laptops" 
          element={<Laptops addToCart={addToCart} cart={cart} />} 
        />
        <Route 
          path="/desktops" 
          element={<Desktops addToCart={addToCart} cart={cart} />} 
        />
        <Route 
          path="/services" 
          element={<Services addToCart={addToCart} cart={cart} />} 
        />
        <Route path="/brands" element={<Brands />} />
        <Route path="/contactUs" element={<ContactUs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;