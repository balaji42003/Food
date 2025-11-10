import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import DonorForm from './components/DonorForm';
import DonorDashboard from './components/DonorDashboard';
import ReceiverDashboard from './components/ReceiverDashboard';
import Home from './components/Home';
import Auth from './components/Auth';
import './App.css';

function App() {
  const [userType, setUserType] = useState('donor');
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);

  const handleAuthSuccess = (user) => {
    setUser(user);
    setUserType(user.userType); // Set user type based on their profile
    setShowAuth(false);
  };

  return (
    <Router>
      <div className="app">
        <Navbar 
          userType={userType} 
          setUserType={setUserType} 
          user={user} 
          setUser={setUser}
          setShowAuth={setShowAuth} 
        />
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                user ? (
                  <Navigate to={userType === 'donor' ? "/donor-dashboard" : "/receive"} />
                ) : (
                  <Home setShowAuth={setShowAuth} />
                )
              } 
            />
            <Route 
              path="/donor-dashboard" 
              element={
                user ? (
                  <DonorDashboard user={user} />
                ) : (
                  <Navigate to="/" />
                )
              }
            />
            <Route 
              path="/donate" 
              element={
                user ? (
                  <DonorForm 
                    user={user} 
                    onPosted={() => {
                      setUserType('receiver');
                      return <Navigate to="/" />;
                    }} 
                  />
                ) : (
                  <Navigate to="/" />
                )
              } 
            />
            <Route 
              path="/receive" 
              element={
                user ? (
                  <ReceiverDashboard user={user} />
                ) : (
                  <Navigate to="/" />
                )
              } 
            />
          </Routes>
          {showAuth && (
            <Auth 
              onClose={() => setShowAuth(false)}
              onSuccess={handleAuthSuccess}
            />
          )}
        </main>
      </div>
    </Router>
  );
}

export default App;
