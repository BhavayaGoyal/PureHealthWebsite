import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import './App.css';
import './Footer';
import Footer from "./Footer";
const AboutUs = () => {
  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundImage: 'url("/aboutus1.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '70vh',
          position: 'relative'
        }}
      >
        <div className="overlay" style={{
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0
        }}></div>
        <div className="content position-relative">
          <h1 className="display-4 fw-bold text-light">About PureHealthClinic</h1>
          <p className="lead">Caring Beyond Cure</p>
        </div>
      </div>

      {/* About Section */}
      <Container className="py-5">
        <Row className="align-items-center">
        <Col md={12}>
        <section className="journey-section" data-aos="fade-up">
  <h2 className="journey-heading">Our Journey</h2>
  <p className="journey-tagline">A timeline of milestones that define our commitment to excellence</p>

  <div className="horizontal-timeline" data-aos="fade-up">
    <div className="event">
      <div className="circle">2013</div>
      <p>Clinic founded in New Delhi</p>
    </div>
    <div className="event">
      <div className="circle">2015</div>
      <p>Expanded to Mumbai</p>
    </div>
    <div className="event">
      <div className="circle">2018</div>
      <p>Introduced High Technology</p>
    </div>
    <div className="event">
      <div className="circle">2019</div>
      <p>Expanded to Kolkata</p>
    </div>
    <div className="event">
      <div className="circle">2020</div>
      <p>Crossed 100K+ successful treatments</p>
    </div>
    <div className="event">
      <div className="circle">2023</div>
      <p>Launched telehealth services</p>
    </div>
    <div className="event">
      <div className="circle">2025</div>
      <p>Expanded to Bangalore</p>
    </div>
  </div>
  </section>
</Col>


          <Col md={6}>
            <h2 className="mb-4 fw-bold">Who We Are</h2>
            <p>
              PureHealthClinic is a modern multi-specialty hospital built to deliver premium healthcare through technology, compassion, and integrity. We are committed to ensuring every patient receives care tailored to their unique needs.
            </p>
            <p>
              Our team includes expert doctors, skilled nurses, and dedicated staff who work tirelessly to make your health journey smooth, safe, and successful.
            </p>
          </Col>
          <Col md={6} className="mb-2 mb-md-0" style={{ width: '500px', paddingleft:'300px' }}>
            <img
              src="/logo-transparent.png"
              alt="Hospital"
              className="img-fluid "
            />
          </Col>
        </Row>
      </Container>

      {/* Mission and Vision */}
      <div className=" py-5">
        <Container>
          <Row>
            <Col md={6} className="mb-4">
              <h3 className="fw-bold">Our Mission</h3>
              <p>
                To provide accessible, ethical, and innovative healthcare that transforms lives and strengthens communities.
              </p>
            </Col>
            <Col md={6}>
              <h3 className="fw-bold">Our Vision</h3>
              <p>
                To be a trusted name in healthcare by delivering excellence, innovation, and compassion across India.
              </p>
            </Col>
          </Row>
           
        </Container>
      </div>

      {/* Specialties */}
      <Container className="text-center py-5">
        <h3 className="fw-bold mb-3">Our Specialties</h3>
        <p className="mb-4">
          Cardiology, Neurology, Oncology, Gynecology, Pediatrics, Gastroenterology, Pulmonology, Orthopedics, and more.
        </p>
        <Button variant="primary" href="/doctors">Meet Our Specialists</Button>
      </Container>

      {/* Why Choose Us */}
      <div className=" py-5">
        <Container>
          <Row className="text-center">
            {[
              {
                title: "Advanced Technology",
                desc: "Equipped with state-of-the-art diagnostics and treatment facilities.",
                icon: "defribillator.png"
              },
              {
                title: "24/7 Emergency Care",
                desc: "Always open for urgent medical needs and online consultations.",
                icon: "emergency-services.png"
              },
              {
                title: "Expert Team",
                desc: "Board-certified doctors and nurses with years of trusted experience.",
                icon: "medical-staff.png"
              },
              {
                title: "Nationwide Access",
                desc: "Clinics and partners in Delhi, Mumbai, Kolkata, and Bangalore.",
                icon: "india.png"
              }
            ].map((item, idx) => (
              <Col key={idx} md={3} sm={6} className="mb-4">
                <Card className="h-100 shadow-sm border-0 bg-light">
                  <Card.Body>
                    <img
                      src={item.icon}
                      alt={item.title}
                      style={{ width: "80px", marginBottom: "10px" }}
                    />
                    <Card.Title className="fw-semibold">{item.title}</Card.Title>
                    <Card.Text>{item.desc}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
      <Footer/>
    </>
  );
};

export default AboutUs;