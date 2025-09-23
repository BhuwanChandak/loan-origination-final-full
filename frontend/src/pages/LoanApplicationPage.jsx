import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ProgressBar } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { loanAPI } from '../services/api';
import PersonalInfoStep from '../components/LoanApplicationForm/PersonalInfoStep';
import ContactInfoStep from '../components/LoanApplicationForm/ContactInfoStep';
import EmploymentStep from '../components/LoanApplicationForm/EmploymentStep';
import FinancialStep from '../components/LoanApplicationForm/FinancialStep';
import LoanDetailsStep from '../components/LoanApplicationForm/LoanDetailsStep';
import ReviewStep from '../components/LoanApplicationForm/ReviewStep';

const LoanApplicationPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    nationality: '',
    currentAddress: '',
    permanentAddress: '',
    
    // Contact Information
    mobileNumber: '',
    emailAddress: '',
    
    // Employment Details
    employmentStatus: '',
    companyName: '',
    occupation: '',
    dateOfJoining: '',
    workAddress: '',
    
    // Financial Details
    monthlyIncome: '',
    otherIncome: '',
    existingEMIs: '',
    bankAccountDetails: '',
    
    // Loan Details
    loanType: '',
    desiredLoanAmount: '',
    loanTenureMonths: '',
    loanPurpose: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [applicationId, setApplicationId] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentStatus, setCurrentStatus] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Key for storing form data in localStorage
  const STORAGE_KEY = `loanApplicationDraft_${id || 'new'}`;

  const steps = [
    { number: 1, title: 'Personal Info', component: PersonalInfoStep },
    { number: 2, title: 'Contact Info', component: ContactInfoStep },
    { number: 3, title: 'Employment', component: EmploymentStep },
    { number: 4, title: 'Financial', component: FinancialStep },
    { number: 5, title: 'Loan Details', component: LoanDetailsStep },
    { number: 6, title: 'Review', component: ReviewStep }
  ];

  useEffect(() => {
    if (id) {
      setIsEditMode(true);
      loadApplication(id);
    } else {
      // Load draft from localStorage if exists (only for new applications)
      const savedDraft = localStorage.getItem(STORAGE_KEY);
      if (savedDraft) {
        try {
          const { formData: savedFormData, applicationId: savedId, timestamp } = JSON.parse(savedDraft);
          // Only load draft if it's less than 1 day old
          if (Date.now() - new Date(timestamp).getTime() < 24 * 60 * 60 * 1000) {
            setFormData(savedFormData);
            if (savedId) {
              setApplicationId(savedId);
            }
          } else {
            localStorage.removeItem(STORAGE_KEY); // Clear old draft
          }
        } catch (e) {
          console.error('Error loading draft:', e);
          localStorage.removeItem(STORAGE_KEY); // Clear corrupted draft
        }
      }
    }
    

    return () => {
      if (currentStep < steps.length && !isEditMode) { // Only save draft for new applications
        saveDraftToLocal();
      }
    };
  }, [id]);

  const loadApplication = async (applicationId) => {
    try {
      setLoading(true);
      const response = await loanAPI.getApplication(applicationId);
      setFormData(response.data);
      setApplicationId(applicationId);
      setCurrentStatus(response.data.status);
      
      // Clear any existing draft for this application
      localStorage.removeItem(`loanApplicationDraft_${applicationId}`);
    } catch (error) {
      setError('Failed to load application');
      console.error('Error loading application:', error);
    } finally {
      setLoading(false);
    }
  };
  

  const saveDraftToLocal = () => {
    if (isEditMode) return; 
    
    try {
      const draft = {
        formData,
        applicationId,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch (error) {
      console.error('Error saving draft:', error);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = async () => {
    if (currentStep < steps.length) {
      // Save progress before moving to next step
      await saveProgress();
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const saveProgress = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Save to localStorage instead of making API call
      saveDraftToLocal();
    } catch (error) {
      console.error('Error saving draft:', error);
      setError('Failed to save draft');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    
    try {
      if (isEditMode) {
        // In edit mode, update the existing application
        await loanAPI.updateApplication(applicationId, formData);
        setSuccess('Application updated successfully!');
        
        // If this was a returned application, allow resubmission
        if (currentStatus === 'RETURNED_TO_APPLICANT') {
          await loanAPI.submitApplication(applicationId);
          setSuccess('Application resubmitted successfully!');
        }
      } else {
        // For new applications, create and submit
        const response = await loanAPI.createApplication(formData);
        const appId = response.data.applicationId;
        setApplicationId(appId);
        await loanAPI.submitApplication(appId);
        setSuccess('Application submitted successfully!');
      }
      
      // Clear the draft from localStorage after successful submission
      localStorage.removeItem(STORAGE_KEY);
      
      // Redirect to dashboard after a short delay
      setTimeout(() => {
        navigate('/applicant/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Submission error:', error);
      const errorMessage = error.response?.data?.message || 'Failed to process application. Please check all fields and try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const CurrentStepComponent = steps[currentStep - 1]?.component || null;
  const progress = (currentStep / steps.length) * 100;
  
  // Determine if we should show submit or update button
  const isSubmitButton = currentStep === steps.length;
  const buttonText = isSubmitButton 
    ? (isEditMode 
        ? (currentStatus === 'RETURNED_TO_APPLICANT' ? 'Resubmit Application' : 'Update Application')
        : 'Submit Application')
    : 'Next';

  return (
    <Container className="py-4">
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h4 className="mb-0">Loan Application</h4>
              <ProgressBar now={progress} className="mt-2" />
            </Card.Header>
            <Card.Body>
              {/* Step Indicator */}
              <div className="step-indicator mb-4">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className={`step ${
                      step.number === currentStep
                        ? 'active'
                        : step.number < currentStep
                        ? 'completed'
                        : ''
                    }`}
                  >
                    <div className="step-number">
                      {step.number < currentStep ? (
                        <i className="bi bi-check"></i>
                      ) : (
                        step.number
                      )}
                    </div>
                    <div className="step-title">{step.title}</div>
                  </div>
                ))}
              </div>

              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}

              {/* Current Step Content */}
              <CurrentStepComponent
                formData={formData}
                onInputChange={handleInputChange}
                applicationId={applicationId}
              />

              {/* Navigation Buttons */}
              <div className="d-flex justify-content-between mt-4">
                <Button
                  variant="outline-secondary"
                  onClick={handlePrevious}
                  disabled={currentStep === 1 || loading}
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Previous
                </Button>

                <div>
                  

                  {currentStep < steps.length ? (
                    <Button
                      variant="primary"
                      onClick={handleNext}
                      disabled={loading}
                    >
                      Next
                      {loading && <span className="ms-2 spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>}
                    </Button>
                  ) : (
                    <Button 
                      variant="success" 
                      onClick={handleSubmit}
                      disabled={loading}
                    >
                      {buttonText}
                      {loading && <span className="ms-2 spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>}
                    </Button>
                  )}
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoanApplicationPage;
