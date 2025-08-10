import React from 'react';
import './PricingPlans.css';
import SignupForm from './SignupForm';

const PricingPlans = ({ showSignupForm, onSignupClick, onBackToPlans }) => {
  const handleSignupClick = (planId) => {
    if (planId === 'free') {
      onSignupClick();
    } else {
      console.log('Redirecting to payment for plan:', planId);
    }
  };

  const plans = [
    {
      id: 'free',
      name: 'Free Plan',
      price: '₹0',
      period: '/6 months',
      description: 'Perfect for small clinics getting started',
      features: [
        'Up to 50 patient records',
        'Basic appointment scheduling',
        'Single doctor management',
        'Email support',
        'Mobile app access',
        'Basic reporting',
        'Limited Period Access (6 Months)'
      ],
      buttonText: 'Sign Up Free',
      buttonClass: 'btn-free',
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '₹299',
      period: '/month',
      description: 'Ideal for growing medical practices',
      features: [
        'Up to 500 patient records',
        'Advanced appointment scheduling',
        'Multiple doctor management',
        'Mobile & web app access',
        'Advanced analytics',
        'Patient History availability',
        'Billing integration'
      ],
      buttonText: 'Purchase',
      buttonClass: 'btn-primary',
      popular: true
    },
    {
      id: 'premium-plus',
      name: 'Premium Plus',
      price: '₹599',
      period: '/month',
      description: 'Complete solution for hospitals & large practices',
      features: [
        'Unlimited patient records',
        'Enterprise appointment scheduling',
        'Complete staff management',
        '24/7 priority support',
        'Full platform access',
        'Custom reporting & dashboards',
        'Patient portal & communication',
        'Advanced billing & insurance',
        'API access & integrations',
        'Custom branding'
      ],
      buttonText: 'Purchase',
      buttonClass: 'btn-primary',
      popular: false
    }
  ];

  // If showing signup form, render only the signup form
  if (showSignupForm) {
    return <SignupForm onCancel={onBackToPlans} />;
  }

  return (
    <section id="pricing-plans" className="pricing-plans">
      <div className="container">
        <div className="pricing-header">
          <h2>Choose Your Plan</h2>
          <p>Select the perfect plan for your healthcare facility</p>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div key={plan.id} className={`plan-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && (
                <div className="popular-badge">Most Popular</div>
              )}
              
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  <span className="price">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
                <p className="plan-description">{plan.description}</p>
              </div>

              <div className="plan-features">
                <ul>
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <span className="check-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="plan-footer">
                <button
                  className={`btn ${plan.buttonClass}`}
                  onClick={() => handleSignupClick(plan.id)}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
