import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-content">
        <p className="landing-eyebrow">Welcome to</p>
        <h1 className="landing-title">Paradise Nursery</h1>
        <p className="landing-subtitle">
          Where Green Meets Serenity. Discover a curated collection of
          houseplants that purify your air, brighten your space, and bring a
          little piece of paradise into your home.
        </p>
        <button className="get-started-btn" onClick={() => navigate('/products')}>
          Get Started
        </button>
      </div>
      <AboutUs />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}

export default App;
