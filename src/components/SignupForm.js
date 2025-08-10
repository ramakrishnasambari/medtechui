import React, { useState } from 'react';
import './SignupForm.css';
import PasswordSetup from './PasswordSetup';

const SignupForm = ({ onCancel }) => {
  const [formData, setFormData] = useState({
    hospitalName: '',
    hospitalAddress: '',
    hospitalCity: '',
    hospitalState: '',
    hospitalPincode: '',
    hospitalPhone: '',
    hospitalEmail: '',
    hospitalType: 'clinic',
    contactPersonName: '',
    contactPersonEmail: '',
    contactPersonPhone: '',
    isDoctor: false,
    doctorName: '',
    doctorSpecialization: '',
    doctorLicenseNumber: '',
    doctorExperience: '',
    doctorQualification: '',
    doctorPhone: '',
    doctorEmail: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Prepare the request body with plan field
      const requestBody = {
        ...formData,
        plan: "FREE"
      };

      const response = await fetch('https://cd2qxc6m7f.execute-api.us-east-1.amazonaws.com/dev/hospitalSignup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();

      if (response.ok) {
        // Store the response in localStorage for persistence
        localStorage.setItem('signupResponse', JSON.stringify(data));
        setApiResponse(data);
      } else {
        setError(data.message || 'Signup failed. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
      console.error('Signup error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Check if we have a stored response on component mount
  React.useEffect(() => {
    const storedResponse = localStorage.getItem('signupResponse');
    if (storedResponse) {
      try {
        const parsedResponse = JSON.parse(storedResponse);
        setApiResponse(parsedResponse);
      } catch (err) {
        localStorage.removeItem('signupResponse');
      }
    }
  }, []);

  // If we have API response, show password setup
  if (apiResponse) {
    return <PasswordSetup apiResponse={apiResponse} />;
  }

  return (
    <div className="signup-page-container">
      <div className="signup-container">
        <div className="signup-header">
          <h2>Sign Up for Free Plan</h2>
          <p>Get started with MedTech's 6-month free trial</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="signup-form">
          {/* Hospital Information */}
          <div className="form-section">
            <h3>Hospital Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="hospitalName" data-required="true">Hospital Name</label>
                <input
                  type="text"
                  id="hospitalName"
                  name="hospitalName"
                  value={formData.hospitalName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="hospitalType" data-required="true">Hospital Type</label>
                <select
                  id="hospitalType"
                  name="hospitalType"
                  value={formData.hospitalType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="clinic">Clinic</option>
                  <option value="hospital">Hospital</option>
                  <option value="nursing-home">Nursing Home</option>
                  <option value="diagnostic-center">Diagnostic Center</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="hospitalAddress" data-required="true">Hospital Address</label>
              <textarea
                id="hospitalAddress"
                name="hospitalAddress"
                value={formData.hospitalAddress}
                onChange={handleInputChange}
                required
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="hospitalCity" data-required="true">City</label>
                <input
                  type="text"
                  id="hospitalCity"
                  name="hospitalCity"
                  value={formData.hospitalCity}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="hospitalState" data-required="true">State</label>
                <input
                  type="text"
                  id="hospitalState"
                  name="hospitalState"
                  value={formData.hospitalState}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="hospitalPincode" data-required="true">Pincode</label>
                <input
                  type="text"
                  id="hospitalPincode"
                  name="hospitalPincode"
                  value={formData.hospitalPincode}
                  onChange={handleInputChange}
                  required
                  maxLength="6"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="hospitalPhone" data-required="true">Hospital Phone</label>
                <input
                  type="tel"
                  id="hospitalPhone"
                  name="hospitalPhone"
                  value={formData.hospitalPhone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="hospitalEmail" data-required="true">Hospital Email</label>
                <input
                  type="email"
                  id="hospitalEmail"
                  name="hospitalEmail"
                  value={formData.hospitalEmail}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Contact Person Information */}
          <div className="form-section">
            <h3>Contact Person Information</h3>
            <div className="form-group">
              <label htmlFor="contactPersonName" data-required="true">Contact Person Name</label>
              <input
                type="text"
                id="contactPersonName"
                name="contactPersonName"
                value={formData.contactPersonName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contactPersonEmail" data-required="true">Contact Person Email</label>
                <input
                  type="email"
                  id="contactPersonEmail"
                  name="contactPersonEmail"
                  value={formData.contactPersonEmail}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contactPersonPhone" data-required="true">Contact Person Phone</label>
                <input
                  type="tel"
                  id="contactPersonPhone"
                  name="contactPersonPhone"
                  value={formData.contactPersonPhone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Doctor Checkbox */}
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="isDoctor"
                checked={formData.isDoctor}
                onChange={handleInputChange}
              />
              <span className="checkbox-text">I am also a doctor at this facility</span>
            </label>
          </div>

          {/* Doctor Information Section (Conditional) */}
          {formData.isDoctor && (
            <div className="form-section doctor-section">
              <h3>Doctor Information</h3>
              
              <div className="form-group">
                <label htmlFor="doctorName" data-required="true">Doctor Name</label>
                <input
                  type="text"
                  id="doctorName"
                  name="doctorName"
                  value={formData.doctorName}
                  onChange={handleInputChange}
                  required={formData.isDoctor}
                  placeholder="Enter your full name as a doctor"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="doctorEmail" data-required="true">Doctor Email</label>
                  <input
                    type="email"
                    id="doctorEmail"
                    name="doctorEmail"
                    value={formData.doctorEmail}
                    onChange={handleInputChange}
                    required={formData.isDoctor}
                    placeholder="Enter your professional email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="doctorPhone" data-required="true">Doctor Phone</label>
                  <input
                    type="tel"
                    id="doctorPhone"
                    name="doctorPhone"
                    value={formData.doctorPhone}
                    onChange={handleInputChange}
                    required={formData.isDoctor}
                    placeholder="Enter your contact number"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="doctorSpecialization" data-required="true">Specialization</label>
                <input
                  type="text"
                  id="doctorSpecialization"
                  name="doctorSpecialization"
                  value={formData.doctorSpecialization}
                  onChange={handleInputChange}
                  required={formData.isDoctor}
                  placeholder="e.g., Cardiology, General Medicine, Pediatrics"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="doctorLicenseNumber" data-required="true">Medical License Number</label>
                  <input
                    type="text"
                    id="doctorLicenseNumber"
                    name="doctorLicenseNumber"
                    value={formData.doctorLicenseNumber}
                    onChange={handleInputChange}
                    required={formData.isDoctor}
                    placeholder="e.g., MH-DOC-2019-12345"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="doctorExperience" data-required="true">Years of Experience</label>
                  <input
                    type="number"
                    id="doctorExperience"
                    name="doctorExperience"
                    value={formData.doctorExperience}
                    onChange={handleInputChange}
                    required={formData.isDoctor}
                    min="0"
                    max="50"
                    placeholder="Number of years"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="doctorQualification" data-required="true">Qualifications</label>
                <input
                  type="text"
                  id="doctorQualification"
                  name="doctorQualification"
                  value={formData.doctorQualification}
                  onChange={handleInputChange}
                  required={formData.isDoctor}
                  placeholder="e.g., MBBS, MD (Cardiology), DNB"
                />
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Back to Plans
            </button>
            <button type="submit" className="btn btn-accent" disabled={isLoading}>
              {isLoading ? 'Signing Up...' : 'Sign Up Free'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupForm;
