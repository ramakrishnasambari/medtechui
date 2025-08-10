import React, { useState } from 'react';
import './PasswordSetup.css';

const PasswordSetup = ({ apiResponse }) => {
  const [passwordData, setPasswordData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Validate passwords match
    if (passwordData.password !== passwordData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    // Validate password strength
    if (passwordData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      setIsLoading(false);
      return;
    }

    try {
      // Here you would typically call an API to set the password
      // For now, we'll simulate a successful password setup
      
      // Store user info in localStorage for login persistence
      localStorage.setItem('userInfo', JSON.stringify({
        id: apiResponse.user.id,
        email: apiResponse.user.email,
        phone: apiResponse.user.phone,
        usertype: apiResponse.user.usertype,
        status: apiResponse.user.status,
        hospitalId: apiResponse.hospital.id,
        hospitalName: apiResponse.hospital.hospitalName
      }));

      // Clear the signup response since we're now logged in
      localStorage.removeItem('signupResponse');

      setSuccess(true);
      
      // Redirect to dashboard or show success message
      setTimeout(() => {
        // You can redirect to dashboard here
        window.location.href = '/dashboard'; // or wherever you want to redirect
      }, 2000);

    } catch (err) {
      setError('Failed to set password. Please try again.');
      console.error('Password setup error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="password-setup-container">
      <div className="password-setup-card">
        <div className="password-setup-header">
          <h2>Set Your Password</h2>
          <p>Welcome to MedTech! Please set a secure password to complete your account setup.</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            <p>✅ Password set successfully! Redirecting to dashboard...</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="password-setup-form">
          <div className="form-group">
            <label htmlFor="password" data-required="true">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={passwordData.password}
              onChange={handleInputChange}
              required
              minLength="8"
              placeholder="Enter your password (min 8 characters)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword" data-required="true">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={passwordData.confirmPassword}
              onChange={handleInputChange}
              required
              minLength="8"
              placeholder="Confirm your password"
            />
          </div>

          <div className="password-requirements">
            <h4>Password Requirements:</h4>
            <ul>
              <li>At least 8 characters long</li>
              <li>Should be secure and memorable</li>
            </ul>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-accent" disabled={isLoading || success}>
              {isLoading ? 'Setting Password...' : success ? 'Success!' : 'Set Password & Login'}
            </button>
          </div>
        </form>

        <div className="account-info">
          <h4>Account Information:</h4>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Hospital:</span>
              <span className="info-value">{apiResponse.hospital.hospitalName}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">{apiResponse.user.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Phone:</span>
              <span className="info-value">{apiResponse.user.phone}</span>
            </div>
            <div className="info-item">
              <span className="info-label">User Type:</span>
              <span className="info-value">{apiResponse.user.usertype === 'addoc' ? 'Admin Doctor' : 'Admin'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordSetup;
