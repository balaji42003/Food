import React, { useState } from 'react';
import { ref, push } from 'firebase/database';
import { db } from '../firebase';
import { CircularProgress, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import './DonorForm.css';

const DonorForm = ({ user, onPosted }) => {
  const [formData, setFormData] = useState({
    foodDetails: '',
    quantity: '',
    address: '',
    phoneNumber: '',
    expiryTime: ''
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const donationsRef = ref(db, 'donations');
      await push(donationsRef, {
        ...formData,
        status: 'available',
        timestamp: Date.now(),
        donorId: btoa(user.email),
        donorName: user.name
      });
      setShowSuccess(true);
      setFormData({
        foodDetails: '',
        quantity: '',
        address: '',
        phoneNumber: '',
        expiryTime: ''
      });
      // Show success message briefly, then navigate to home
      setTimeout(() => {
        setShowSuccess(false);
        if (onPosted) onPosted();
      }, 1000);
    } catch (error) {
      console.error('Error adding donation:', error);
      setErrorMessage('Error posting donation. Please try again.');
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="donor-form">
      <div className="form-header">
        <h2>Share Your Food</h2>
        <p className="form-subtitle">Your generosity can make someone's day better!</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>
            <span className="label-text">Food Details</span>
            <span className="helper-text">What kind of food are you sharing?</span>
          </label>
          <textarea
            name="foodDetails"
            value={formData.foodDetails}
            onChange={handleChange}
            placeholder="E.g., Homemade pasta, Fresh vegetables, Packaged meals..."
            required
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>
            <span className="label-text">Quantity</span>
            <span className="helper-text">How many servings or portions?</span>
          </label>
          <input
            type="text"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="E.g., 2 kg, 5 servings, 3 boxes"
            required
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>
            <span className="label-text">Pickup Address</span>
            <span className="helper-text">Where can the food be collected?</span>
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter the complete pickup address"
            required
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>
            <span className="label-text">Contact Number</span>
            <span className="helper-text">How can recipients reach you?</span>
          </label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Your contact number"
            required
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>
            <span className="label-text">Best Before</span>
            <span className="helper-text">When should the food be consumed by?</span>
          </label>
          <input
            type="datetime-local"
            name="expiryTime"
            value={formData.expiryTime}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>
        <button 
          type="submit" 
          className="submit-button"
          disabled={loading}
        >
          {loading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            'Share Your Food'
          )}
        </button>
      </form>

      <Snackbar 
        open={showSuccess} 
        autoHideDuration={2000} 
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          Thank you for your donation! Your food has been posted successfully.
        </Alert>
      </Snackbar>

      <Snackbar 
        open={showError} 
        autoHideDuration={4000} 
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="error" sx={{ width: '100%' }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default DonorForm;