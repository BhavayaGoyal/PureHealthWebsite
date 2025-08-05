import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { LogIn, Search } from "lucide-react";
import { Navbar, Nav } from "react-bootstrap";
import { CheckCircle, FileText, PhoneCall } from "lucide-react";
import './App.css'; 
import { FaUserMd } from "react-icons/fa";
import Footer from './Footer';
function ReferringPhysicians() {
  return (
    <div
    //   style={{
    //     background: "url('/hospital-bg.jpg') center/cover no-repeat",
    //     minHeight: "100vh",
    //     paddingTop: "1rem",
    //     paddingBottom: "3rem",
    //     backgroundAttachment: "fixed",
    //   }}
    >
      {/* Navbar */}
      <Navbar expand="lg" className=" shadow-sm">
        <Container fluid>
          <Navbar.Brand as={Link} to="/">
            <img
              src="/logo-transparent.png"
              alt="PureHealth Clinic Logo"
              width="180"
              style={{ objectFit: "contain" }}
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar" />
          <Navbar.Collapse id="navbar">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/services">Services</Nav.Link>
              <Nav.Link as={Link} to="/doctors">Doctors</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
              <Nav.Link as={Link} to="/Book-Appointment">Request Appointment</Nav.Link>
              <Nav.Link as={Link} to="/login"><LogIn size={18} /> Log in</Nav.Link>
              <Nav.Link as={Link} to="/search"><Search size={18} /></Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-2 text-primary">
        <Row className="mb-3 text-center gy-3">
          <Col>
          <div
  className="text-black text-center mx-auto my-5 p-5 rounded"
  style={{
    background: "linear-gradient(to right, #e8f5e9, #ffffff)",
    maxWidth: "1000px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)"
  }}
>
  <h1 className="fw-bold display-5 text-uppercase">
    Refer a Patient to PureHealthClinic
  </h1>
  <p className="lead">
    We collaborate with referring providers to ensure seamless,
    high-quality care for your patients. Below are the options and
    information needed to refer a patient to our facility.
  </p>
</div>

          </Col>
        </Row>

        <Row className="mb-4 align-items-stretch gy-3">
          <Col md={6} sm={12}>
            <Card className="h-100 shadow-sm fade-in ">
              <Card.Body>
                <Card.Title className="fw-bold text-primary">Online Referral</Card.Title>
                <Card.Text>Submit referrals securely via our online form.</Card.Text>
                <Button as={Link} to="/referral-form" variant="primary">Submit Online Referral</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} sm={12}>
            <Card className="h-100 shadow-sm fade-in ">
              <Card.Body>
                <Card.Title className="fw-bold text-secondary">Download Referral Form</Card.Title>
                <Card.Text>Prefer offline? Send via email or fax.</Card.Text>
                 <a href="/ReferralForm_PureHealthClinic.pdf" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline-secondary">Download PDF</Button>
                </a>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mb-4 align-items-stretch gy-3">
          <Col md={6} sm={12}>
            <Card className="bg-light text-dark h-100 shadow-sm fade-in ">
              <Card.Body>
                <Card.Title className="text-success">Information Required</Card.Title>
<ul className="list-unstyled">
  <li><CheckCircle size={16} className="text-success me-2" /> Patient’s name, DOB, contact info</li>
  <li><CheckCircle size={16} className="text-success me-2" /> Physician’s name, license/NPI</li>
  <li><CheckCircle size={16} className="text-success me-2" /> Diagnosis / Reason for referral</li>
  <li><CheckCircle size={16} className="text-success me-2" /> Reports: labs, radiology, notes</li>
  <li><CheckCircle size={16} className="text-success me-2" /> Preferred department or doctor</li>
</ul>

              </Card.Body>
            </Card>
          </Col>

          <Col md={6} sm={12}>
            <Card className="bg-light  h-100  text-dark shadow-sm fade-in ">
              <Card.Body>
                <Card.Title className="text-success">What Happens After Referral?</Card.Title>
                <ul>
                  <li>We contact the patient in 1–2 business days</li>
                  <li>You get appointment confirmation</li>
                  <li>Visit summary is sent back to you</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mb-4 align-items-stretch gy-3">
          <Col>
            <Card className="bg-light  h-100  text-dark shadow-sm fade-in ">
              <Card.Body>
                <Card.Title className="text-success">Contact & Locations</Card.Title>
                <ul>
                  <li><strong>Delhi:</strong> Karol Bagh & Saket | 📞 011-23456789 | ✉️ <a href="mailto:delhi@purehealthclinic.com">delhi@purehealthclinic.com</a></li>
                  <li><strong>Mumbai:</strong> Andheri West| 📞 022-98765432 | ✉️ <a href="mailto:mumbai@purehealthclinic.com">mumbai@purehealthclinic.com</a> </li>
                  <li><strong>Kolkata:</strong> EM Bypass | 📞 033-65432109 | ✉️ <a href="mailto:Kolkata@purehealthclinic.com">Kolkata@purehealthclinic.com</a></li>
                  <li><strong>Bangalore:</strong> Koramangala | 📞 080-12345678 | ✉️ <a href="mailto:bangalore@purehealthclinic.com">bangalore@purehealthclinic.com</a></li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row mb-4 align-items-stretch>
          <Col md={6} sm={12}>
            <Card className="bg-light  h-100  text-dark shadow-sm fade-in ">
              <Card.Body>
                <Card.Title className="text-success">Need Help?</Card.Title>
                <p>
                  📞 <strong>General:</strong> +91 1234567890 <br />
                  📧 <strong>Email:</strong>{" "}
                  <a href="mailto:referrals@purehealthclinic.com">
                    referrals@purehealthclinic.com
                  </a>{" "}
                  <br />
                  🕐 <strong>Hours:</strong> Mon–Sat, 9:00 AM – 6:00 PM
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container> <br/>
       <Footer />
       <Button
  variant="primary"
  className="position-fixed"
  style={{ bottom: "30px", right: "30px", zIndex: "999" }}
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
>
  ↑ Top
</Button>

    </div>
  );
}

export default ReferringPhysicians;
