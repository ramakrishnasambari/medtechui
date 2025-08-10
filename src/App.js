import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ServiceDescription from './components/ServiceDescription';
import PricingPlans from './components/PricingPlans';

function App() {
  const [showSignupForm, setShowSignupForm] = useState(false);

  const handleSignupClick = () => {
    setShowSignupForm(true);
    // Scroll to top to show only the signup form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPlans = () => {
    setShowSignupForm(false);
  };

  // If showing signup form, render only the signup form
  if (showSignupForm) {
    return (
      <div className="App">
        <PricingPlans showSignupForm={showSignupForm} onBackToPlans={handleBackToPlans} />
      </div>
    );
  }

  // Normal app layout
  return (
    <div className="App">
      <Header />
      <ServiceDescription />
      <PricingPlans showSignupForm={showSignupForm} onSignupClick={handleSignupClick} />
    </div>
  );
}

export default App;
