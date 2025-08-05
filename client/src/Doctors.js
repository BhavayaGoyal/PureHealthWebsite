import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import './App.css';

const doctors = [
  {
    name: "Dr. Priya Sharma",
    specialty: "Cardiologist",
    image: "/PriyaSharma.png",
    experience: "10+ years experience in interventional cardiology"
  },
   {
    name: "Dr. Arjun Mehta",
    specialty: "Ophthalmologist",
    image: "/Arjun.png",
    experience: "Specialist in eye care, conjunctivitis and dry eye treatment"
  },
  {
    name: "Dr. Anjali Rao",
    specialty: "Gynecologist",
    image: "/anjalirao.png",
    experience: "Specialist in PCOS, pregnancy, and infertility"
  },
  {
    name: "Dr. Ravi Kapoor",
    specialty: "Pulmonologist",
    image: "/ravi.jpg",
    experience: "Specialist in asthma, COPD, and lung transplant care"
  },
  {
    name: "Dr. Sneha Verma",
    specialty: "Oncologist",
    image: "/sneha.jpg",
    experience: "Focus on breast, lung, and blood cancers"
  },
  {
    name: "Dr. Sameer Malhotra",
    specialty: "Gastroenterologist",
    image: "/sameer.jpg",
    experience: "Expert in liver, digestive, and transplant medicine"
  },
 {
    name: "Dr. Mahima Bansal",
    specialty: "Neurologist",
    image: "/mahima.png",
    experience: "Expert in brain disorders and stroke management"
  },
  {
    name: "Dr. Kunal Jain",
    specialty: "Pediatrician",
    image: "/kunal.jpg",
    experience: "Experienced in congenital diseases and child development"
  },
  {
    name: "Dr. Harjot Sidhu",
    specialty: "General Physician",
    image: "/harjot.jpg",
    experience: "Treats fever, infections and primary health conditions"
  },
  {
    name: "Dr. Ayaan Sheikh",
    specialty: "Nutritionist",
    image: "/ayaan.jpg",
    experience: "Provides dietary guidance, manages nutritional deficiencies, and offers diet plans"
  },
  {
    name: "Dr. Neha Kumari",
    specialty: "Respiratory Therapist",
    image: "/neha.jpg",
    experience: "Manages breathing issues and provides airway support"
  },
  {
    name: "Dr. Maria D'Souza",
    specialty: "Neurosurgeon",
    image: "/maria.jpg",
    experience: "Performs brain and spinal surgeries"
  },
  {
    name: "Dr. Viren Malhotra",
    specialty: "Hepatologist",
    image: "/viren.png",
    experience: " Specializes in diagnosing and treating liver, gallbladder, bile duct, and pancreas diseases"
  },
  {
    name: "Dr. Devansh Joshi",
    specialty: "Plastic Surgeon",
    image: "/patel.jpg",
    experience: "Performs reconstructive and cosmetic surgeries"
  },
  {
    name: "Dr. Chitra Balakrishnan",
    specialty: "Psychologist",  
    image: "/simran.jpg",
    experience: "Treats mental health and emotional issues"
  },
   {
    name: "Dr. Aruna Kashyap",
    specialty: "Dermatologist",
    image: "/aruna.png",
    experience: "Specializes in diagnosing and treating skin, hair, and nail disorders."
  },
   {
    name: "Dr. K. Patel ",
    specialty: "Radiologist",
    image: "/devansh.jpg",
    experience: "Interprets X-rays, MRIs, and scans for diagnosis"
  },
  {
    name: "Dr. Vikram Malhota",
    specialty: "Infectious Disease Specialist",
    image: "/vikram.png",
    experience: "Diagnoses and treats complex infectious diseases."
  },
  
];

const Doctors = () => {
  const navigate = useNavigate();

  return (
    <div>
    <Container className="py-5">
     {/* Hero Heading */}
<div className="text-center mb-5">
      <img src="/logo-transparent.png" alt="Hospital Logo" style={{ height: "100px", marginBottom: "20px", marginTop:"-25px" }} />
  <h1 className="fw-bold display-5">
    Meet Our <span className="text-primary">World-Class Doctors</span>
  </h1>
  <div className="d-flex justify-content-center my-3">
    <hr style={{ width: '80px', borderTop: '3px solid #0d6efd', borderRadius: '2px' }} />
  </div>
  <p className="text-muted fs-5">
    Compassionate care. Advanced expertise. Dedicated to your well-being.
  </p>
</div>

      {/* Doctor Cards */}
      <Row>
        {doctors.map((doc, index) => (
          <Col key={index} lg={4} md={6} sm={12} className="mb-4">
            <Card className="h-100 text-center shadow border-0 doctor-card hover-effect">
              <Card.Img
                variant="top"
                src={doc.image}
                alt={doc.name}
                style={{ height: "250px", objectFit: "cover", borderRadius: "12px 12px 0 0" }}
              />
              <Card.Body className="d-flex flex-column justify-content-between">
                <div>
                  <Card.Title className="fw-semibold fs-5">{doc.name}</Card.Title>
                  <Card.Subtitle className="mb-2 text-primary fw-medium">
                    {doc.specialty}
                  </Card.Subtitle>
                  <Card.Text className="text-muted small mb-3">
                    {doc.experience}
                  </Card.Text>
                </div>
                <Button
                  variant="outline-primary"
                  onClick={() => navigate("/Book-Appointment")}
                >
                  Book Appointment
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Clinic Timings */}
      <Row className="mt-5 text-center">
        <Col>
          <h4 className="fw-bold mb-3">Clinic Timings</h4>
          <p className="text-muted">
            <strong>Monday – Saturday:</strong> 9:00 AM to 6:00 PM <br />
            <strong>Sunday:</strong> Emergency Services Only
          </p>
          <Button variant="primary" size="lg" onClick={() => navigate("/contact")}>
            Book Appointment
          </Button>
        </Col>
      </Row>
    </Container>
    <Footer/>
    </div>
  );
};

export default Doctors;
