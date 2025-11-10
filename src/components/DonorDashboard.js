import React, { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase';
import { useNavigate } from 'react-router-dom';
import './DonorDashboard.css';

const DonorDashboard = ({ user }) => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;

    const donationsRef = ref(db, 'donations');
    const unsubscribe = onValue(donationsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Filter donations for current user and convert to array
        const userDonations = Object.entries(data)
          .filter(([_, donation]) => donation.donorId === btoa(user.email))
          .map(([id, donation]) => ({
            id,
            ...donation
          }))
          // Sort by timestamp, newest first
          .sort((a, b) => b.timestamp - a.timestamp);
        
        setDonations(userDonations);
      } else {
        setDonations([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'available':
        return 'status-available';
      case 'accepted':
        return 'status-accepted';
      case 'completed':
        return 'status-completed';
      default:
        return '';
    }
  };

  if (loading) {
    return <div className="donor-dashboard loading">Loading...</div>;
  }

  return (
    <div className="donor-dashboard">
      <div className="dashboard-header">
        <h2>Your Food Donations</h2>
        <button 
          className="share-food-btn"
          onClick={() => navigate('/donate')}
        >
          Share New Food
        </button>
      </div>
      
      <div className="stats-container">
        <div className="stat-card">
          <span className="stat-value">{donations.filter(d => d.status === 'available').length}</span>
          <span className="stat-label">Active Listings</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{donations.filter(d => d.status === 'accepted').length}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{donations.filter(d => d.status === 'completed').length}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      {donations.length === 0 ? (
        <div className="empty-state">
          <img 
            src="/empty-donations.png" 
            alt="No donations yet" 
            className="empty-state-image"
          />
          <p className="empty-state-text">You haven't shared any food yet.</p>
          <p className="empty-state-subtext">Start sharing and make someone's day better!</p>
        </div>
      ) : (
        <div className="donations-list">
          {donations.map(donation => (
            <div key={donation.id} className="donation-card">
              <div className="donation-header">
                <h3>{donation.foodDetails}</h3>
                <span className={`status-badge ${getStatusBadgeClass(donation.status)}`}>
                  {donation.status}
                </span>
              </div>
              <div className="donation-details">
                <div className="detail-item">
                  <span className="detail-icon">🥘</span>
                  <span>{donation.quantity}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span>{donation.address}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">⏰</span>
                  <span>{new Date(donation.timestamp).toLocaleDateString()}</span>
                </div>
                {donation.status === 'accepted' && (
                  <div className="detail-item receiver">
                    <span className="detail-icon">👤</span>
                    <span>{donation.receiverName || 'Anonymous'}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DonorDashboard;