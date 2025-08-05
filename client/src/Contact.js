import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Accordion from "react-bootstrap/Accordion";

function Contact() {
  return (
    <Container fluid className="p-0">
      {/* Hero Section */}
      <div className="position-relative d-flex align-items-end justify-content-center text-center py-5"
        style={{
          backgroundColor: "#f0f4f8",
          height: "400px",
          backgroundImage: 'url("/contact.png")',

          backgroundSize: "contain  ",
          backgroundPosition: "center",
          color: "white",
          overflow: "hidden"
        }}>
        <div
          className="position-absolute w-100"
          style={{
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            padding: "20px",
            fontFamily: "'Poppins', sans-serif",
          }}>
          <h2 style={{ fontSize: "3rem", fontWeight: "bold" }}> Contact Our Hospital</h2>
          <p style={{ fontSize: "1.25rem" }}>We're here to help with appointments, emergencies, and support.</p>
        </div>
      </div>

      {/* Cards */}
      <Container className="my-5">
        <Row xs={1} md={2} className="g-4">
          <Col>
             <Card border="info" className="text-center shadow-lg border-0">
            <Card.Img
              variant="top"
              src="telephone.png"
              alt="General Inquiry"
              style={{ height: "150px", objectFit: "contain", padding: "20px" }} 
            />
            <Card.Body>
              <Card.Title className="fw-bold"> 📱 General Inquiry</Card.Title>
              <Card.Text>
                Have general questions about our hospital? We're here to assist.
              </Card.Text>
               <Button variant="primary" href="mailto:info@yourhospital.com">
                Email Us
              </Button>
            </Card.Body>
          </Card>
          </Col>

          <Col>
            <Card className="text-center shadow border-0">
              <Card.Img
                variant="top"
                src="appointment-book.png"
                alt="Book Appointment"
                style={{ height: "150px", objectFit: "contain", padding: "20px" }}
              />
              <Card.Body>
                <Card.Title className="fw-bold">🩺 Book Appointment</Card.Title>
                <Card.Text>Schedule a consultation with our expert doctors.</Card.Text>
                <Button variant="primary" href="/Book-Appointment">Book Now</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card className="text-center shadow border-0">
              <Card.Img
                variant="top"
                src="first-aid-kit.png"
                alt="Emergency Contact"
                style={{ height: "150px", objectFit: "contain", padding: "20px" }}
              />
              <Card.Body>
                <Card.Title className="fw-bold">🏥 Emergency Contact</Card.Title>
                <Card.Text>Call our 24/7 emergency helpline for urgent assistance.</Card.Text>
                <Button variant="danger" href="tel:911234567890">Call Now</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card className="text-center shadow border-0">
              <Card.Img
                variant="top"
                src="cooperation.png"
                alt="Partnership"
                style={{ height: "150px", objectFit: "contain", padding: "20px" }}
              />
              <Card.Body>
                <Card.Title className="fw-bold"> 🤝 Insurance & Partnerships</Card.Title>
                <Card.Text>Need help with insurance or business tie-ups? Contact us.</Card.Text>
                <Button variant="primary" href="mailto:insurance@yourhospital.com">Contact Us</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Locations */}
        <h3 className="mt-5 mb-3">Our Locations</h3>
        <Row xs={1} md={2} lg={4} className="g-4">
          <Col><Card><Card.Body><Card.Title>Kolkata</Card.Title><Card.Text>📍 EM Bypass, Kolkata<br />📞 033-12345678</Card.Text></Card.Body></Card></Col>
          <Col><Card><Card.Body><Card.Title>Mumbai</Card.Title><Card.Text>📍 Andheri West, Mumbai<br />📞 022-87654321</Card.Text></Card.Body></Card></Col>
          <Col><Card><Card.Body><Card.Title>Bangalore</Card.Title><Card.Text>📍 Koramangala, Bangalore<br />📞 080-45678901</Card.Text></Card.Body></Card></Col>
          <Col><Card><Card.Body><Card.Title>Delhi</Card.Title><Card.Text>📍Karol Bagh and Saket, New Delhi<br />📞 011-34567890</Card.Text></Card.Body></Card></Col>
        </Row>

        {/* FAQ */}
        <br />
        <h3 className="mt-4">Frequently Asked Questions</h3>
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>How can I book an appointment?</Accordion.Header>
            <Accordion.Body>You can book online via our website or call the respective hospital location.</Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>Are emergency services available 24/7?</Accordion.Header>
            <Accordion.Body>Yes, our emergency units operate round the clock in all cities.</Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header>Do you accept insurance?</Accordion.Header>
            <Accordion.Body>We accept most major insurance providers. For more details, contact our insurance desk.</Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="3">
            <Accordion.Header>Where are you located?</Accordion.Header>
            <Accordion.Body>We have hospitals in Kolkata, Mumbai, Bangalore, and Delhi. Visit the locations section above.</Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Container>

      {/* Footer */}
      <footer className="bg-dark text-light text-center py-3 mt-4">
        <Container>© 2025 PureHealthClinic. All rights reserved.</Container>
      </footer>
    </Container>
  );
}

export default Contact;
