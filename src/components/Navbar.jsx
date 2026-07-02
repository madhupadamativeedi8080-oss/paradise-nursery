import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">
          🌿 Paradise Nursery
        </Link>
      </div>
      <div className="navbar-right">
        <Link to="/" className="navbar-link">
          Home
        </Link>
        <Link to="/products" className="navbar-link">
          Plants
        </Link>
        <Link to="/cart" className="navbar-link cart-link">
          🛒 Cart
          <span className="cart-count">{totalQuantity}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
