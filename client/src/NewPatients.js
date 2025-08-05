import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";


function NewPatients() {
  return (
    
    <div style={{ backgroundColor: "#e6f0fa", minHeight: "100vh", paddingTop: "40px", paddingBottom: "40px" }}>
      <Container>
       <Row className="mb-4">
  <Col md={8} className="mx-auto text-center">
    <img
      src="/logo-transparent.png" 
      alt="Hospital Logo"
      style={{ height: "80px", marginBottom: "20px" }}
    />
    <h2 className="fw-bold" style={{ fontFamily: "'Segoe UI', sans-serif", fontSize: "2rem" }}>
      New Patient Appointment Request
    </h2>
    <p className="lead text-muted mt-2">
      Welcome! Please fill in the form below to request your first appointment.
    </p>
  </Col>
</Row>


        <Row>
          <Col md={8} className="mx-auto">
            <Card className="shadow-lg p-4">
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group controlId="formName" className="mb-3">
                      <Form.Label>Full Name/Username</Form.Label>
                      <Form.Control type="text" placeholder="Enter your full name" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="formAge" className="mb-3">
                      <Form.Label>Age</Form.Label>
                      <Form.Control type="number" placeholder="Enter your age" />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group controlId="formEmail" className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" placeholder="Enter your email address" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="formPhone" className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control type="text" placeholder="Enter your phone number" />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group controlId="formDepartment" className="mb-3">
                  <Form.Label>Select Department</Form.Label>
                  <Form.Select>
                    <option>-- Choose Department --</option>
                    <option>Cardiology</option>
                    <option>Neurosurgery</option>
                    <option>Transplant Surgery</option>
                    <option>Orthopedics</option>
                    <option>Pediatrics</option>
                    <option>General Medicine</option>
                    <option>Gynecology</option>
                    <option>Pulmonology </option>
                    <option>Oncology </option>
                    <option>Gastroenterology </option>
                  </Form.Select>
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group controlId="formDate" className="mb-3">
                      <Form.Label>Preferred Date</Form.Label>
                      <Form.Control type="date" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="formTime" className="mb-3">
                      <Form.Label>Preferred Time</Form.Label>
                      <Form.Control type="time" />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group controlId="formReason" className="mb-3">
                  <Form.Label>Reason for Visit</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Brief description of your issue or symptoms..." />
                </Form.Group>

                <div className="text-center mt-4">
                  <Button variant="primary" size="lg">
                    Request Appointment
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

export default NewPatients;
