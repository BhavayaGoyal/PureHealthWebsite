import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Alert,Spinner } from "react-bootstrap";
function OnlineReferralForm() {
  const [formData, setFormData] = useState({
    patientName: "",
    providerName: "",
    phone: "",
    email: "",
    reason: "",
    notes: ""
  });

  const [submitted, setSubmitted] = useState(false);
const [loading, setLoading] = useState(false);
const [validated, setValidated] = useState(false);
const [fileName, setFileName] = useState(""); // To show selected file name


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      console.log(formData);
      setLoading(false);
      setSubmitted(true);
      setValidated(false);
    }, 1500); 
  };

  return (
    
    <Container className="mt-2 bg-light">
      <Row className="justify-content-center">
        <Col md={8}>
         <div className="text-center mb-3">
    <img
       src="/logo-transparent.png"// or "/logo.png" if in public/
      alt="Clinic Logo"
      style={{ height: '100px' }}
    />
  </div>
          <h2 className="mb-4 text-center fw-bold text-primary display-6 border-bottom pb-2"> Online Referral Form </h2>

          {submitted && <Alert variant="success">Referral submitted successfully!</Alert>}
          <Form noValidate validated={validated} onSubmit={handleSubmit} className="form-container">

            <Form.Group className="mb-3" controlId="patientName">
              <Form.Label> 1. Patient Name</Form.Label>
              <Form.Control
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                required
                placeholder="Enter patient's full name"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="providerName">
              <Form.Label>2. Referring Provider Name</Form.Label>
              <Form.Control
                type="text"
                name="providerName"
                value={formData.providerName}
                onChange={handleChange}
                required
                placeholder="Enter Referring Provider Name "
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="dob">
                  <Form.Label>3. Patient Date of Birth</Form.Label>
                  <Form.Control type="date" name="dob" onChange={handleChange} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="gender">
                  <Form.Label>4. Gender</Form.Label>
                  <Form.Select name="gender" onChange={handleChange} required>
                         <option>Select</option>
                         <option>Male</option>
                         <option>Female</option>
                        <option>Other</option>
                  </Form.Select>
            </Form.Group>


            <Form.Group className="mb-3" controlId="phone">
              <Form.Label>5. Contact Phone</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your contact number"
              />
            </Form.Group>

          <Form.Group className="mb-3" controlId="fileUpload">
  <Form.Label>Upload Medical Documents (PDF)</Form.Label>
  <Form.Control
    type="file"
    accept=".pdf,.jpg,.png"
    onChange={(e) => {
      if (e.target.files.length > 0) {
        setFileName(e.target.files[0].name);
      }
    }}
  />
  {fileName && <div className="mt-2 text-muted">Selected File: {fileName}</div>}
</Form.Group>


            <Form.Group className="mb-3" controlId="email">
              <Form.Label>7. Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your valid Email ID"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="reason">
              <Form.Label>8. Reason for Referral</Form.Label>
              <Form.Control
                type="text"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                required
                placeholder="Enter a brief and detailed reason for referral."
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="notes">
              <Form.Label>9. Additional Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Anything more you want to tell us."
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100" disabled={loading}>
  {loading ? <Spinner animation="border" size="sm" /> : "Submit Referral"}
</Button>

          </Form>
        </Col>
      </Row>
      <footer className=" text-center text-muted py-3" style={{ fontSize: '0.9rem', width:'100%' }}>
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
}

export default OnlineReferralForm;
