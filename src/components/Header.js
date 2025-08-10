import React from 'react';
import './Header.css';

const Header = () => {
  const scrollToPlans = () => {
    const plansSection = document.getElementById('pricing-plans');
    if (plansSection) {
      plansSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <img src="/medtech_logo.jpeg" alt="MedTech Logo" className="logo-img" />
            <h1>MedTech</h1>
          </div>
          <nav className="nav">
            <button className="btn btn-link" onClick={scrollToPlans}>
              Sign Up
            </button>
            <button className="btn btn-primary">Sign In</button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
