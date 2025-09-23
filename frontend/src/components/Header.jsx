import React from 'react';
import { Navbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, getUser, logout } from '../utils/auth';

const Header = () => {
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (!user?.role) return '/';
    
    switch(user.role) {
      case 'LOAN_APPLICANT':
        return '/applicant/dashboard';
      case 'MAKER':
        return '/maker/dashboard';
      case 'CHECKER':
        return '/checker/dashboard';
      default:
        return '/';
    }
  };

  return (
    <Navbar variant="dark" expand="lg" className="mb-0 custom-header" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <i className="bi bi-bank me-2"></i>
          FinTrust
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">
              <i className="bi bi-house me-1"></i>
              Home
            </Nav.Link>
            {!isAuthenticated() ? (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to={getDashboardPath()}>Dashboard</Nav.Link>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="outline-light" id="dropdown-basic">
                    <i className="bi bi-person-circle me-1"></i>
                    {user?.fullName}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item disabled>
                      <small className="text-muted">{user?.role?.replace(/_/g, ' ')}</small>
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
