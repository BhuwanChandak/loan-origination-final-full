import React, { useState } from 'react';
import { Row, Col, Form } from 'react-bootstrap';

const ContactInfoStep = ({ formData, onInputChange }) => {
  const [mobileError, setMobileError] = useState('');

  const handleMobileChange = (e) => {
    const { name, value } = e.target;
    // Only allow numbers and limit to 10 digits
    const numericValue = value.replace(/\D/g, '').slice(0, 10);
    onInputChange(name, numericValue);
  };

  const validateMobile = (e) => {
    const value = e.target.value;
    if (value.length !== 10) {
      setMobileError('Mobile number must be exactly 10 digits');
    } else {
      setMobileError('');
    }
  };
  
  const handleChange = (e) => {
    if (e.target.name === 'mobileNumber') {
      handleMobileChange(e);
    } else {
      onInputChange(e.target.name, e.target.value);
    }
  };

  return (
    <div>
      <h5 className="mb-4">Contact Information</h5>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Mobile Number *</Form.Label>
            <Form.Control
              type="tel"
              name="mobileNumber"
              value={formData.mobileNumber || ''}
              onChange={handleMobileChange}
              onBlur={validateMobile}
              isInvalid={!!mobileError}
              required
              placeholder="Enter 10-digit mobile number"
              pattern="[0-9]{10}"
              inputMode="numeric"
              maxLength="10"
            />
            <Form.Control.Feedback type="invalid">
              {mobileError}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email Address *</Form.Label>
            <Form.Control
              type="email"
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="alert alert-info">
        <i className="bi bi-info-circle me-2"></i>
        <strong>Note:</strong> We will use this contact information to communicate with you regarding your loan application status and any additional requirements.
      </div>
    </div>
  );
};

export default ContactInfoStep;
