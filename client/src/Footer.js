import React from "react";
import { Container, Row, Col, Nav } from "react-bootstrap";
import { Link } from "react-router-dom"; // Assuming you are using react-router-dom
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'; // Example social icons

function Footer() {
  return (
    <footer className="bg-dark  text-white py-5"> {/* Using bg-primary for a nice blue background, you can change it */}
      <Container>
        <Row className="justify-content-between">
          {/* Column 1: Clinic Logo/Image */}
          <Col md={3} className="mb-4 mb-md-0 d-flex align-items-center justify-content-center">
            {/* You can replace this with your actual image/logo */}
            <img
              src="logo-transparent.png" // Replace with your actual logo path
              alt="PureHealth Clinic Logo"
              className="img-fluid"
              style={{ maxWidth: "200px", height: "auto" }} // Adjust max-width as needed
            />
          </Col>

          {/* Column 2: Quick Links */}
          <Col md={3} sm={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase mb-3 fw-bold">Quick Links</h5>
            <Nav className="flex-column">
              <Nav.Link as={Link} to="/" className="text-white py-1">Home</Nav.Link>
              <Nav.Link as={Link} to="/services" className="text-white py-1">Our Services</Nav.Link>
              <Nav.Link as={Link} to="/doctors" className="text-white py-1">Our Doctors</Nav.Link>
              <Nav.Link as={Link} to="/Book-Appointment" className="text-white py-1">Book an Appointment</Nav.Link>
              <Nav.Link as={Link} to="/faq" className="text-white py-1">FAQ</Nav.Link>
            </Nav>
          </Col>

          {/* Column 3: Contact Information */}
          <Col md={3} sm={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase mb-3 fw-bold">Contact Us</h5>
            <address className="text-white-50">
              PureHealth Clinic <br />
              Karol Bagh and Saket <br />
              New Delhi, 110005 <br />
              India <br />
              Phone: <a href="tel:+911234567890" className="text-white text-decoration-none">+91 1234 567 890</a> <br />
              Email: <a href="mailto:info@purehealth.com" className="text-white text-decoration-none">info@purehealth.com</a>
            </address>
          </Col>

          {/* Column 4: Social Media */}
          <Col md={3} className="mb-4 mb-md-0">
            <h5 className="text-uppercase mb-3 fw-bold">Follow Us</h5>
            <Nav className="flex-row"> 
              <Nav.Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4 me-3">
                <Facebook />
              </Nav.Link>
              <Nav.Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4 me-3">
                <Twitter />
              </Nav.Link>
              <Nav.Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4 me-3">
                <Instagram />
              </Nav.Link>
              <Nav.Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <Linkedin />
              </Nav.Link>
            </Nav>
          </Col>
        </Row>

        <hr className="my-4 border-secondary" />

        {/* Bottom Section: Copyright & Legal */}
        <Row className="justify-content-between align-items-center">
          <Col md={6} className="text-center text-md-start mb-2 mb-md-0">
            <p className="mb-0 text-white-50 small">
              &copy; {new Date().getFullYear()} PureHealth Clinic. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <Nav className="justify-content-center justify-content-md-end">
              <Nav.Link as={Link} to="/privacy-policy" className="text-white-50 small px-2">Privacy Policy</Nav.Link>
              <Nav.Link as={Link} to="/terms-of-service" className="text-white-50 small px-2">Terms of Service</Nav.Link>
            </Nav>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;