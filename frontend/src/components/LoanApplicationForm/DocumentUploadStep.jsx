import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Form } from 'react-bootstrap';

const DocumentUploadStep = ({ formData, onDocumentChange }) => {
  const [documentInputs, setDocumentInputs] = useState({
    IDENTITY_PROOF: '',
    ADDRESS_PROOF: '',
    INCOME_PROOF: '',
    BANK_STATEMENTS: '',
    PHOTOGRAPH: ''
  });

  const requiredDocuments = [
    { 
      type: 'IDENTITY_PROOF', 
      label: 'Proof of Identity', 
      description: 'Enter ID number (e.g., Aadhaar, PAN, or Passport)',
      placeholder: 'e.g., Aadhaar: XXXX-XXXX-XXXX',
      required: true
    },
    { 
      type: 'ADDRESS_PROOF', 
      label: 'Proof of Address', 
      description: 'Enter address proof details',
      placeholder: 'e.g., Aadhaar or Utility Bill number',
      required: true
    },
    { 
      type: 'INCOME_PROOF', 
      label: 'Proof of Income', 
      description: 'Enter income proof details',
      placeholder: 'e.g., Salary slip reference or ITR number',
      required: true
    },
    { 
      type: 'BANK_STATEMENTS', 
      label: 'Bank Details', 
      description: 'Enter bank account details',
      placeholder: 'e.g., Account number and IFSC code',
      required: true
    },
    { 
      type: 'PHOTOGRAPH', 
      label: 'Photograph ID', 
      description: 'Enter photograph reference ID',
      placeholder: 'e.g., Passport photo ID number',
      required: true
    }
  ];

  // Initialize form with existing data if available
  useEffect(() => {
    if (formData?.documents) {
      const newInputs = { ...documentInputs };
      formData.documents.forEach(doc => {
        if (doc.documentData) {
          newInputs[doc.documentType] = doc.documentData;
        }
      });
      setDocumentInputs(newInputs);
    }
  }, [formData]);

  const handleInputChange = (documentType, value) => {
    const newInputs = {
      ...documentInputs,
      [documentType]: value
    };
    
    setDocumentInputs(newInputs);
    
    // Convert to the format expected by parent component
    if (onDocumentChange) {
      const documentsArray = Object.entries(newInputs).map(([type, documentData]) => ({
        documentType: type,
        documentData,
        originalFilename: `${type}.txt`,
        fileSize: documentData?.length || 0
      }));
      
      onDocumentChange(documentsArray);
    }
  };

  return (
    <div className="document-step">
      <h3 className="mb-2">Document Information</h3>
      <p className="text-danger mb-4 font-weight-bold">Please provide the necessary document submit the drive link of your documents below.</p>
      
      <Row>
        {requiredDocuments.map((docType) => (
          <Col md={6} key={docType.type} className="mb-4">
            <Card className="h-100">
              <Card.Header>
                <strong>{docType.label}</strong>
                {docType.required && <span className="text-danger ms-1">*</span>}
              </Card.Header>
              <Card.Body>
                <p className="text-muted small mb-3">{docType.description}</p>
                
                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder={docType.placeholder}
                    value={documentInputs[docType.type] || ''}
                    onChange={(e) => handleInputChange(docType.type, e.target.value)}
                    required={docType.required}
                  />
                </Form.Group>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="alert alert-info mt-4">
        <i className="bi bi-info-circle me-2"></i>
        <div>
          <strong>Document Guidelines:</strong>
          <ul className="mb-0 mt-2">
            <li>Please provide accurate and up-to-date information for all required documents</li>
            <li>Ensure all details match your official documents</li>
            <li>Fields marked with <span className="text-danger">*</span> are required</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DocumentUploadStep;
