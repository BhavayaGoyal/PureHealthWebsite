import React, { useState } from 'react';
import './App.css';
import { Container, Row, Col, Form, Button, InputGroup, Tooltip, OverlayTrigger } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaPhone, FaLock, FaCity, FaGlobe, FaHome, FaKey, FaVenusMars } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    gender: '',
    role: '',
    age: '',
    address: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('Signup successful!');
    console.log('Signed up with:', formData);
    setTimeout(() => navigate('/login'), 1500);
  };

  const renderTooltip = (msg) => <Tooltip>{msg}</Tooltip>;

  return (
    <div className="signup-page">
      <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100">
        <img src="/logo-transparent.png" alt="Logo" className="signup-logo mb-3" />
        <h2 className="fw-bold mb-0">Sign Up</h2>
        <p className="text-muted mb-4">Join the PureHealthClinic Portal</p>

        <Form className="signup-form p-4 shadow-lg rounded-4 bg-white w-100" onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text><FaUser /></InputGroup.Text>
                <OverlayTrigger placement="top" overlay={renderTooltip('Enter full name')}>
                  <Form.Control name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                </OverlayTrigger>
              </InputGroup>
            </Col>
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text><FaUser /></InputGroup.Text>
                <Form.Control name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
              </InputGroup>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text><FaEnvelope /></InputGroup.Text>
                <Form.Control type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
              </InputGroup>
            </Col>
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text><FaPhone /></InputGroup.Text>
                <Form.Control type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
              </InputGroup>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={4}>
              <InputGroup>
                <InputGroup.Text><FaVenusMars /></InputGroup.Text>
                <Form.Select name="gender" value={formData.gender} onChange={handleChange} required>
                  <option value="">Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </Form.Select>
              </InputGroup>
            </Col>
            <Col md={4}>
              <Form.Control type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />
            </Col>
            <Col md={4}>
              <Form.Select name="role" value={formData.role} onChange={handleChange} required>
                <option value="">Select Role</option>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="pharmacist">Pharmacist</option>
              </Form.Select>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={12}>
              <InputGroup>
                <InputGroup.Text><FaHome /></InputGroup.Text>
                <Form.Control name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
              </InputGroup>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={4}><Form.Control name="city" placeholder="City" value={formData.city} onChange={handleChange} required /></Col>
            <Col md={4}><Form.Control name="state" placeholder="State" value={formData.state} onChange={handleChange} required /></Col>
            <Col md={4}><Form.Control name="country" placeholder="Country" value={formData.country} onChange={handleChange} required /></Col>
          </Row>

          <Row className="mb-3">
            <Col md={12}><Form.Control name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} required /></Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text><FaLock /></InputGroup.Text>
                <Form.Control type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
              </InputGroup>
            </Col>
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text><FaKey /></InputGroup.Text>
                <Form.Control type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} required />
              </InputGroup>
            </Col>
          </Row>

          {error && <p className="text-danger text-center">{error}</p>}
          {success && <p className="text-success text-center">{success}</p>}

          <div className="d-grid">
            <Button type="submit" variant="primary" className="rounded-pill py-2">Sign Up</Button>
          </div>
        </Form>
      </Container>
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
    </div>
  );
}

export default SignupPage;
