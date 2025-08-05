import React, { useState } from 'react';
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import './App.css'; // for custom styles
import { Link } from 'react-router-dom';

const LoginPage = () => {
  const [role, setRole] = useState('patient');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Container fluid className="login-container p-0">
      <Row className="g-0 min-vh-100 w-100">
        {/* Left: Login Form */}
        <Col md={9} className="d-flex justify-content-center align-items-center bg-white">
          <Card className="p-4 shadow rounded-4" style={{ width: '100%', maxWidth: '560px', height: '80%' }}>
            <Card.Body>
              <div className="text-center mb-4">
                <img src="/logo-transparent.png" alt="Logo" height="60" />
                <h3 className="fw-bold mt-3">Welcome</h3>
                <p className="text-muted">Log in to PureHealthClinic Portal</p>
              </div>

              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control type="text" placeholder="Enter username" className="rounded-pill px-3" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <div className="d-flex">
                    <Form.Control
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      className="rounded-start-pill px-3"
                    />
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      className="rounded-end-pill px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? 'HIDE' : 'SHOW'}
                    </Button>
                  </div>
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100 rounded-pill mt-2">
                  Log in
                </Button>

                <div className="text-center mt-3 small">
                   <Link to="/forgot-password">Forgot username or password?</Link>
                </div>
                <div className="text-center mt-2 small">
  Don't have an account? <Link to="/signup">Create one now.</Link>
</div>

               
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Sidebar */}
        <Col
          md={3}
          className="d-none d-md-flex flex-column justify-content-between p-5 text-white right-sidebar"
            style={{
        background: 'linear-gradient(to bottom right, #007bff, #0056b3)',
        minHeight: '100vh',
        boxShadow: 'inset 1px 0 4px rgba(0,0,0,0.1)',
      }}
        >
          <div>
            <h6 className="mb-3">Quick access</h6>
            <ul className="list-unstyled small">
              <li><a className="text-white" href="#">📄 Pay a bill</a></li>
              <li><a className="text-white" href="#">💊 Refill a prescription</a></li>
            </ul>
          </div>

          <div className="text-center">
            <h6 className="mb-3">Follow Us</h6>
            <div className="d-flex justify-content-center gap-3 fs-5">
              <a href="#" className="text-white"><FaFacebookF /></a>
              <a href="#" className="text-white"><FaInstagram /></a>
              <a href="#" className="text-white"><FaTwitter /></a>
            </div>
          </div>
        </Col>
      </Row>
      <footer className="bg-light text-center text-muted py-3" style={{ fontSize: '0.9rem' }}>
      <Container>
        <p className="mb-1">
          Online support can be found under <a href="#" className="text-primary">Account help</a>.
        </p>
        <p className="mb-1">
          <a href="#" className="text-primary">LEGAL RESTRICTIONS AND TERMS OF USE APPLICABLE TO THIS SITE</a>
        </p>
        <p className="mb-0">
          © 2025 PureHealthClinic. All rights reserved.
        </p>
      </Container>
    </footer>
    </Container>
    
  );
};

export default LoginPage;
