import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

function ReturningPatients() {
  return (
    <div style={{ backgroundColor: "#f0f8ff", minHeight: "100vh", padding: "40px 0" }}>
      <Container>
        <Row className="mb-4">
          <Col md={8} className="mx-auto text-center">
            <h2 className="fw-bold" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
              Welcome Back
            </h2>
            <p className="lead text-muted">
              Please login to your account to view or request appointments.
            </p>
          </Col>
        </Row>

        <Row>
          <Col md={6} className="mx-auto">
            <Card className="shadow-lg p-4">
              <Form>
                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" />
                </Form.Group>

                <div className="text-center">
                  <Button variant="primary" type="submit">
                    Login
                  </Button>
                </div>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ReturningPatients;
