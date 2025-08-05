import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ChevronRight, UserPlus, RotateCw, Users } from "lucide-react";
import Footer from './Footer';
const Appointment = () => {
  return (
    <div className="book-bg" >
      <Container className="py-5">
        {/* Logo */}
       
    <img src="/logo-transparent.png" alt="Logo" className="logo-img mb-4" style={{ height: "80px" }} />

        <Row>
          {/* Left Side Heading */}
          <Col md={6}>
  <h2
    className="display-6 fw-bold"
    style={{ fontFamily: ' serif' }} >
    Start your appointment request here.
  </h2>
  <p
    className="lead text-muted mt-3"
    style={{ fontFamily: ' sans-serif' }}>
    This is the easiest way to reach us.
  </p>
</Col>

          {/* Right Side Options */}
          <Col md={6}>
            <div className="option-box">
              <Link to="/new-patient" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="option-row">
                <div className="option-text">
                  <div className="option-title">
                    <UserPlus size={18} className="me-2" />
                    New Patients
                  </div>
                  <div className="option-subtext">Provide your info and set a follow-up time.</div>
                </div>
                <ChevronRight />
                
              </div>
               </Link>
               <Link to="/login" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="option-row">
                <div className="option-text">
                  <div className="option-title">
                    <RotateCw size={18} className="me-2" />
                    Returning Patients
                  </div>
                  <div className="option-subtext">Login using your patient account.</div>
                </div>
                <ChevronRight />
                
              </div>
</Link>
                <Link to="/referring-physicians" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="option-row">
                <div className="option-text">
                  <div className="option-title">
                    <Users size={18} className="me-2" />
                    Referring Physicians
                  </div>
                  <div className="option-subtext">Get consults and refer your patients.</div>
                </div>
                <ChevronRight />
              </div>
              </Link>
            </div>
            
          </Col>
        </Row>
      </Container>
       <div style={{ backgroundColor: "#005eb8", color: "white", padding: "4rem 0" }}>
      <Container>
        <Row>
          <Col md={6}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem" }}>
              Questions about appointments?
            </h2>
          </Col>
          <Col md={6}>
            <div style={{ borderTop: "1px solid #ccc", paddingTop: "1.5rem" }}>
              <h5>How do I schedule an appointment and what documents do I need to bring?</h5>
              <p style={{ color: "#dcdcdc" }}>
               You can schedule an appointment by calling our reception at [tel:+91 1234567890], visiting our hospital in person, or using our online appointment request form on the website. Please bring a valid ID and any relevant previous medical reports or prescription slips for your consultation.
              </p>
            </div>
            <div style={{ borderTop: "1px solid #ccc", paddingTop: "1.5rem" }}>
              <h5>What insurance plans do you accept, and how does the billing process work?</h5>
              <p style={{ color: "#dcdcdc" }}>
                We accept a wide range of public and private health insurance plans. Please contact our billing department or check our website for a detailed list. For billing inquiries, our team will guide you through the process and help you understand your policy coverage.
              </p>
            </div>
            <div style={{ borderTop: "1px solid #ccc", paddingTop: "1.5rem" }}>
              <h5>What are your hospital's visiting hours and what are the current visitor policies?</h5>
              <p style={{ color: "#dcdcdc" }}>
               Our general visiting hours are <br/> General Wards:
               Morning: 11:00 AM - 12:00 PM
               Evening: 5:00 PM - 7:00 PM
               <br/> ICU/Critical Care:
               Morning: 11:00 AM - 11:30 AM
                Evening: 6:00 PM - 6:30 PM daily.<br/> Please note that visitor policies may vary based on the patient's condition or specific ward, and current health advisories are strictly followed for everyone's safety.
              </p>
            </div>
            <div style={{ borderTop: "1px solid #ccc", paddingTop: "1.5rem" }}>
              <h5>How can I access my medical records or get copies of my reports?</h5>
              <p style={{ color: "#dcdcdc" }}>
             You can request your medical records or reports from our Medical Records Department during business hours. A valid ID and a written application are generally required. We aim to process requests promptly.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
 <Footer />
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
};

export default Appointment;
