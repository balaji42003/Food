import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase';
import './Home.css';

const Home = ({ setShowAuth }) => {
  const [availableFoods, setAvailableFoods] = useState([]);

  useEffect(() => {
    const donationsRef = ref(db, 'donations');
    const unsubscribe = onValue(donationsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const foodsList = Object.entries(data)
          .map(([id, values]) => ({
            id,
            ...values
          }))
          .filter(donation => donation.status === 'available');
        setAvailableFoods(foodsList);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleAccept = (foodId) => {
    setShowAuth(true);
  };

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Share Food, Share Love</h1>
        <p>Connecting generous donors with those in need</p>
      </div>

      <div className="stats-section">
        <div className="stat-box">
          <h3>1000+</h3>
          <p>Meals Shared</p>
        </div>
        <div className="stat-box">
          <h3>500+</h3>
          <p>Active Donors</p>
        </div>
        <div className="stat-box">
          <h3>2000+</h3>
          <p>Lives Impacted</p>
        </div>
      </div>

      <div className="available-foods-section">
        <h2>Available Foods</h2>
        <div className="foods-grid">
          {availableFoods.map((food) => (
            <div key={food.id} className="food-card">
              <div className="food-card-content">
                <div className="food-image-placeholder"></div>
                <h3>{food.foodDetails}</h3>
                <p className="quantity">Quantity: {food.quantity}</p>
                <p className="location">📍 {food.address}</p>
                <p className="expiry">Best Before: {new Date(food.expiryTime).toLocaleString()}</p>
                <button 
                  className="accept-button"
                  onClick={() => handleAccept(food.id)}
                >
                  Accept Food
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mission-section">
        <h2>Our Mission</h2>
        <p>We're on a mission to reduce food waste and help those in need by connecting food donors with receivers in real-time.</p>
      </div>
    </div>
  );
};

export default Home;