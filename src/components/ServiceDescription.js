import React from 'react';
import './ServiceDescription.css';

const ServiceDescription = () => {
  return (
    <section className="service-description">
      <div className="container">
        <div className="service-content">
          <h2>Complete Hospital Management Solution</h2>
          <p>
            Transform your healthcare facility with our comprehensive platform. Streamline operations 
            with integrated doctor management, smart appointment scheduling, secure patient records, 
            and automated billing solutions.
          </p>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🏥</div>
              <h3>Hospital Management</h3>
              <p>Complete facility oversight and administration</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">👨‍⚕️</div>
              <h3>Doctor Management</h3>
              <p>Staff scheduling, credentials, and performance tracking</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📅</div>
              <h3>Appointments</h3>
              <p>Smart scheduling and automated reminders</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📋</div>
              <h3>Patient Records</h3>
              <p>Secure, digital health records management</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDescription;
