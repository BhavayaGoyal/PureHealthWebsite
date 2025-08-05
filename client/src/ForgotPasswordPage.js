import React, { useState } from 'react';
import './App.css';
import { Container, Form, Button } from 'react-bootstrap';

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate password reset (in real app, connect to backend API)
    setMessage(`Password reset link sent to ${email}`);
    console.log(`Reset link sent to: ${email}`);
  };

  return (
    <div className="signup-page">
      <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100">
        <img src="/logo-transparent.png" alt="Logo" className="signup-logo mb-3" />
        <h2 className="fw-bold mb-0">Forgot Password</h2>
        <p className="text-muted mb-4">Enter your email to receive a reset link</p>

        <Form className="signup-form p-4 shadow-lg rounded-4 bg-white" onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Control
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          {message && <p className="text-success text-center">{message}</p>}

          <div className="d-grid">
            <Button type="submit" variant="primary" className="rounded-pill py-2">
              Send Reset Link
            </Button>
          </div>
        </Form>
      </Container>
    </div>
  );
}

export default ForgotPasswordPage;
