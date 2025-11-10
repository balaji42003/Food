import React, { useEffect, useState } from 'react';
import { ref, onValue, update } from 'firebase/database';
import { db } from '../firebase';
import './ReceiverDashboard.css';

const ReceiverDashboard = ({ user }) => {
  const [donations, setDonations] = useState([]);
  const [selectedDonation, setSelectedDonation] = useState(null);

  useEffect(() => {
    fetchAvailableDonations();
  }, []);

  const fetchAvailableDonations = () => {
    const donationsRef = ref(db, 'donations');
    onValue(donationsRef, (snapshot) => {
      if (snapshot.exists()) {
        const donationsData = snapshot.val();
        const donationsList = Object.entries(donationsData)
          .map(([id, data]) => ({
            id,
            ...data
          }))
          .filter(donation => donation.status === 'available');
        setDonations(donationsList);
      } else {
        setDonations([]);
      }
    });
  };

  const handleAccept = async (donationId) => {
    try {
      const donationRef = ref(db, `donations/${donationId}`);
      await update(donationRef, {
        status: 'accepted',
        receiverId: btoa(user.email),
        receiverName: user.name
      });
      setSelectedDonation(donations.find(d => d.id === donationId));
    } catch (error) {
      console.error('Error accepting donation:', error);
      alert('Error accepting donation. Please try again.');
    }
  };

  const submitReview = async (donationId, rating, review) => {
    try {
      const donationRef = ref(db, `donations/${donationId}`);
      await update(donationRef, {
        status: 'completed',
        rating,
        review
      });
      setSelectedDonation(null);
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Error submitting review. Please try again.');
    }
  };

  return (
    <div className="receiver-dashboard">
      <h2>Available Donations</h2>
      <div className="donations-grid">
        {donations.map((donation) => (
          <div key={donation.id} className="donation-card">
            <h3>Food Details</h3>
            <p>{donation.foodDetails}</p>
            <p><strong>Quantity:</strong> {donation.quantity}</p>
            <p><strong>Best Before:</strong> {new Date(donation.expiryTime).toLocaleString()}</p>
            <button 
              className="accept-button"
              onClick={() => handleAccept(donation.id)}
            >
              Accept Donation
            </button>
          </div>
        ))}
      </div>

      {selectedDonation && (
        <div className="donation-details-modal">
          <h3>Donation Details</h3>
          <p><strong>Address:</strong> {selectedDonation.address}</p>
          <p><strong>Phone:</strong> {selectedDonation.phoneNumber}</p>
          <div className="review-section">
            <h4>Submit Review</h4>
            <select id="rating">
              <option value="5">⭐⭐⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="2">⭐⭐</option>
              <option value="1">⭐</option>
            </select>
            <textarea id="review" placeholder="Write your review..."></textarea>
            <button 
              onClick={() => {
                const rating = document.getElementById('rating').value;
                const review = document.getElementById('review').value;
                submitReview(selectedDonation.id, rating, review);
              }}
            >
              Submit Review
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceiverDashboard;