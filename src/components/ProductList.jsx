import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Navbar from './Navbar';
import { addItem } from '../redux/CartSlice';
import { plantsArray } from './plantsData';
import '../App.css';

function ProductList() {
  const dispatch = useDispatch();
  const [addedItems, setAddedItems] = useState({});

  const handleAddToCart = (plant) => {
    dispatch(
      addItem({
        name: plant.name,
        image: plant.image,
        cost: plant.cost,
      })
    );
    setAddedItems((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div className="product-page">
      <Navbar />
      <div className="product-page-header">
        <h1>Our Plant Collection</h1>
        <p>Browse our hand-picked houseplants, grouped by category.</p>
      </div>

      {plantsArray.map((categoryGroup) => (
        <div className="category-section" key={categoryGroup.category}>
          <h2 className="category-title">{categoryGroup.category}</h2>
          <div className="plant-grid">
            {categoryGroup.plants.map((plant) => (
              <div className="plant-card" key={plant.name}>
                <img src={plant.image} alt={plant.name} />
                <div className="plant-card-body">
                  <h3>{plant.name}</h3>
                  <p className="plant-desc">{plant.description}</p>
                  <p className="plant-cost">{plant.cost}</p>
                  <button
                    className="add-to-cart-btn"
                    disabled={!!addedItems[plant.name]}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {addedItems[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
