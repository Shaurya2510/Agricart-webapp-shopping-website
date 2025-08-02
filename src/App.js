import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Header from './Header';
import Home from './Home';
import Login from './Login';
import ContactUs from './ContactUs';
import Product1 from './Product1';
import Product2 from './Product2';
import Product3 from './Product3';
import Product4 from './Product4';
import Product5 from './Product5';
import Product6 from './Product6';
import Product7 from './Product7';
import Product8 from './Product8';
import Product9 from './Product9';
import YourOrders from './Yourorders';
import Cart from './Cart';
import Payment from './Payment';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import EmailVerificationHandler from './EmailVerificationHandler'; // ✅ Add this

const stripePromise = loadStripe("pk_test_51O5uuvSIOk0CrCNbkre9aEK9ThqvSuIilWTyN49wPEmdJlPkq7RddSw9Db0fidsLBQSHRZoGgLlX3pYwKcheov1J00sZLzHukb");

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (product) => {
    const updatedCart = cart.filter((item) => item.id !== product.id);
    setCart(updatedCart);
  };

  return (
    <Router>
      <EmailVerificationHandler /> {/* ✅ Handles auto-login after email verification */}
      <div className="app">
        <Header />
        <Routes>
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/yourorders" element={<YourOrders />} />

          <Route path="/" element={<Outlet />}>
            <Route index element={<Home />} />
            <Route path="product1" element={<Product1 addToCart={addToCart} />} />
            <Route path="product2" element={<Product2 addToCart={addToCart} />} />
            <Route path="product3" element={<Product3 addToCart={addToCart} />} />
            <Route path="product4" element={<Product4 addToCart={addToCart} />} />
            <Route path="product5" element={<Product5 addToCart={addToCart} />} />
            <Route path="product6" element={<Product6 addToCart={addToCart} />} />
            <Route path="product7" element={<Product7 addToCart={addToCart} />} />
            <Route path="product8" element={<Product8 addToCart={addToCart} />} />
            <Route path="product9" element={<Product9 addToCart={addToCart} />} />
            <Route path="basket" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
            <Route path="payment" element={
              <Elements stripe={stripePromise}>
                <Payment />
              </Elements>
            } />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
