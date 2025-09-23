// src/pages/UpdateApplicationPage.jsx
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ProgressBar } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { loanAPI } from '../services/api';
import { isAuthenticated, getUserRole } from '../utils/auth';
import PersonalInfoStep from '../components/LoanApplicationForm/PersonalInfoStep';
import ContactInfoStep from '../components/LoanApplicationForm/ContactInfoStep';
import EmploymentStep from '../components/LoanApplicationForm/EmploymentStep';
import FinancialStep from '../components/LoanApplicationForm/FinancialStep';
import LoanDetailsStep from '../components/LoanApplicationForm/LoanDetailsStep';
import ReviewStep from '../components/LoanApplicationForm/ReviewStep';

const UpdateApplicationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const steps = [
    { number: 1, title: 'Personal Info', component: PersonalInfoStep },
    { number: 2, title: 'Contact Info', component: ContactInfoStep },
    { number: 3, title: 'Employment', component: EmploymentStep },
    { number: 4, title: 'Financial', component: FinancialStep },
    { number: 5, title: 'Loan Details', component: LoanDetailsStep },
    { number: 6, title: 'Review', component: ReviewStep }
  ];

  useEffect(() => {
    console.log('UpdateApplicationPage mounted with id:', id);
    console.log('Current authentication state - isAuthenticated:', isAuthenticated());
    console.log('User role:', getUserRole());
    
    const loadApplication = async () => {
      console.log('Loading application data...');
      try {
        const response = await loanAPI.getApplication(id);
        console.log('Application data loaded:', response.data);
        setFormData(response.data);
        setLoading(false);
      } catch (error) {
        const errorMsg = error.response?.data?.message || 'Failed to load application data';
        console.error('Error loading application:', {
          error: error.message,
          response: error.response,
          status: error.response?.status
        });
        setError(errorMsg);
        setLoading(false);
      }
    };

    loadApplication();
    
    return () => {
      console.log('UpdateApplicationPage unmounting');
    };
  }, [id]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await loanAPI.updateApplication(id, formData);
      setSuccess('Application updated successfully!');
      // Redirect to application details after a short delay
      setTimeout(() => {
        navigate(`/applicant/application/${id}`, { 
          state: { success: 'Application updated successfully!' } 
        });
      }, 1500);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update application');
      console.error('Update error:', error);
    } finally {
      setLoading(false);
    }
  };

  const CurrentStepComponent = steps[currentStep - 1]?.component;
  const progress = (currentStep / steps.length) * 100;
  const isLastStep = currentStep === steps.length;

  if (loading && !formData) {
    return (
      <Container className="py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading application data...</p>
      </Container>
    );
  }

  if (!formData) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="danger">{error || 'Failed to load application data'}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h4 className="mb-0">Update Application #{id}</h4>
              <ProgressBar now={progress} className="mt-2" />
            </Card.Header>
            <Card.Body>
              <div className="step-indicator mb-4">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className={`step ${
                      currentStep >= step.number ? 'active' : ''
                    }`}
                  >
                    <div className="step-number">{step.number}</div>
                    <div className="step-title">{step.title}</div>
                  </div>
                ))}
              </div>

              {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
              {success && <Alert variant="success" className="mb-4">{success}</Alert>}

              <CurrentStepComponent
                formData={formData}
                onInputChange={handleInputChange}
              />

              <div className="d-flex justify-content-between mt-4">
                <Button
                  variant="outline-secondary"
                  onClick={handlePrevious}
                  disabled={currentStep === 1 || loading}
                >
                  Previous
                </Button>

                {!isLastStep ? (
                  <Button
                    variant="primary"
                    onClick={handleNext}
                    disabled={loading}
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    variant="success"
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading ? 'Updating...' : 'Update Application'}
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UpdateApplicationPage;