import React, { useState } from 'react';
import { ref, get, set } from 'firebase/database';
import { db } from '../firebase';
import './Auth.css';

const Auth = ({ onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    userType: 'donor' // Default to donor
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const userRef = ref(db, `users/${btoa(formData.email)}`);
      
      if (isLogin) {
        const snapshot = await get(userRef);
        if (snapshot.exists()) {
          const userData = snapshot.val();
          if (userData.password === formData.password) {
            onSuccess(userData);
          } else {
            setError('Invalid password');
          }
        } else {
          setError('User not found');
        }
      } else {
        // Check if user already exists
        const snapshot = await get(userRef);
        if (snapshot.exists()) {
          setError('User already exists');
          return;
        }
        
        // Create new user
        await set(userRef, {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
          userType: formData.userType,
        });
        
        onSuccess({
          email: formData.email,
          name: formData.name,
          phone: formData.phone,
          userType: formData.userType,
        });
      }
    } catch (error) {
      setError(error.message);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="auth-overlay">
      <div className="auth-modal">
        <button className="close-button" onClick={onClose}>×</button>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        <div className="user-type-toggle">
          <button
            type="button"
            className={`type-button ${formData.userType === 'donor' ? 'active' : ''}`}
            onClick={() => setFormData(prev => ({ ...prev, userType: 'donor' }))}
          >
            I want to Share Food
          </button>
          <button
            type="button"
            className={`type-button ${formData.userType === 'receiver' ? 'active' : ''}`}
            onClick={() => setFormData(prev => ({ ...prev, userType: 'receiver' }))}
          >
            I need Food
          </button>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required={!isLogin}
                  placeholder="Enter your name"
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required={!isLogin}
                  placeholder="Enter your phone number"
                />
              </div>
            </>
          )}
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              minLength="6"
            />
          </div>
          
          <button type="submit" className="submit-button">
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>
        
        <p className="toggle-auth">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            className="toggle-button"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Register' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;