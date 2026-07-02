import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { removeItem, updateQuantity } from '../redux/CartSlice';
import '../App.css';

// Convert a cost string like "$18" into a number.
const parseCost = (costString) => parseFloat(costString.replace('$', ''));

function CartItem() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const calculateTotalCost = (item) => (parseCost(item.cost) * item.quantity).toFixed(2);

  const calculateTotalAmount = () =>
    cartItems
      .reduce((total, item) => total + parseCost(item.cost) * item.quantity, 0)
      .toFixed(2);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleDelete = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    alert('Checkout is coming soon! Thanks for shopping with Paradise Nursery.');
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  return (
    <div className="cart-page">
      <Navbar />
      <div className="cart-header">
        <h1>Your Shopping Cart</h1>
        <p className="cart-total">Total: ${calculateTotalAmount()}</p>
      </div>

      {cartItems.length === 0 ? (
        <p className="cart-empty">
          Your cart is empty. Head over to the plant collection to add some greenery!
        </p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.name}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-unit-price">Unit price: {item.cost}</p>
                <p className="cart-item-total">Total: ${calculateTotalCost(item)}</p>
              </div>
              <div className="quantity-controls">
                <button onClick={() => handleDecrement(item)} aria-label={`Decrease quantity of ${item.name}`}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => handleIncrement(item)} aria-label={`Increase quantity of ${item.name}`}>
                  +
                </button>
              </div>
              <button className="delete-btn" onClick={() => handleDelete(item)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-summary">
        <button className="continue-shopping-btn" onClick={handleContinueShopping}>
          Continue Shopping
        </button>
        <button className="checkout-btn" onClick={handleCheckout}>
          Checkout (Coming Soon)
        </button>
      </div>
    </div>
  );
}

export default CartItem;
