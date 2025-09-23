import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="custom-footer mt-5">
      <Container>
        <Row className="py-4">
          <Col md={4}>
            <h5 className="footer-brand mb-3">FinTrust</h5>
            <p className="footer-description">
              Streamlining loan applications with cutting-edge technology and customer-first approach.
            </p>
          </Col>
          <Col md={4}>
            <h6 className="footer-title mb-3">Quick Links</h6>
            <div className="footer-links">
              <div className="footer-item mb-2">
                <i className="bi bi-house me-2"></i>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </div>
              <div className="footer-item mb-2">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                <Link to="/login" className="footer-link">
                  Login
                </Link>
              </div>
              <div className="footer-item mb-2">
                <i className="bi bi-info-circle me-2"></i>
                <Link to="/about" className="footer-link">
                  About Us
                </Link>
              </div>
              <div className="footer-item">
                <i className="bi bi-telephone-fill me-2"></i>
                <Link to="/contact" className="footer-link">
                  Contact
                </Link>
              </div>
            </div>
          </Col>
          <Col md={4}>
            <h6 className="footer-title mb-3">Support & Contact</h6>
            <div className="footer-links">
              <div className="footer-item mb-2">
                <i className="bi bi-globe me-2"></i>
                <a href="https://www.fintrust.com" target="_blank" rel="noopener noreferrer" className="footer-link">
                  www.fintrust.com
                </a>
              </div>
              <div className="footer-item mb-2">
                <i className="bi bi-envelope me-2"></i>
                <a href="mailto:infofintrust@gmail.com" className="footer-link">
                  infofintrust@gmail.com
                </a>
              </div>
              <div className="footer-item mb-2">
                <i className="bi bi-telephone me-2"></i>
                <span className="footer-text">Call Support - 6202928962 </span>
              </div>
              <div className="footer-item">
                <i className="bi bi-twitter me-2"></i>
                <a href="https://twitter.com/fintrust" target="_blank" rel="noopener noreferrer" className="footer-link">
                  @fintrust
                </a>
              </div>
            </div>
          </Col>
        </Row>
        <hr className="footer-divider" />
        <Row className="py-3">
          <Col className="text-center">
            <p className="footer-copyright mb-0">
              © 2024 FinTrust Loan Origination System. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
