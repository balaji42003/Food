import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ userType, setUserType, user, setShowAuth, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const switchToDonor = () => {
    setUserType('donor');
    navigate('/donor-dashboard');
  };

  const switchToReceiver = () => {
    setUserType('receiver');
    navigate('/');
  };

  return (
    <nav className='navbar'>
      <div className='navbar-brand'>
        <Link to={user ? (userType === 'donor' ? '/donate' : '/') : '/'}>
          Food Share
        </Link>
      </div>
      <div className='navbar-links'>
        {user ? (
          <>
            <button 
              className={`nav-button ${userType === 'donor' ? 'active' : ''}`}
              onClick={switchToDonor}
            >
              Donor
            </button>
            <button 
              className={`nav-button ${userType === 'receiver' ? 'active' : ''}`}
              onClick={switchToReceiver}
            >
              Receiver
            </button>
            <button className='nav-button' onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <button className='nav-button' onClick={() => setShowAuth(true)}>
            Login / Register
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
