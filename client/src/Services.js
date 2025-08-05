import React from "react";
import { Link } from 'react-router-dom';
import Footer from "./Footer";
import pair1 from './data/diseases/pair1.json';
import pair2 from './data/diseases/pair2.json';
import pair3 from './data/diseases/pair3.json';
import pair4 from './data/diseases/pair4.json';
import pair5 from './data/diseases/pair5.json';
import pair6 from './data/diseases/pair6.json';
import pair7 from './data/diseases/pair7.json';
import {
  Container,
  Row,
  Col,
  Card,
  Accordion,
  Button,
  OverlayTrigger,
  Tooltip
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const diseaseData = [
  ...Object.values(pair1),
  ...Object.values(pair2),
  ...Object.values(pair3),
  ...Object.values(pair4),
  ...Object.values(pair5),
  ...Object.values(pair6),
  ...Object.values(pair7),
];
const services = [
  {
    name: "Tuberculosis",
    slug: "tuberculosis",
    icon: "tuberculosis.png",
    description: "A serious infection mainly affecting the lungs. Early treatment is vital.",
    insurance: "Ayushman Bharat, Star Health, Niva Bupa",
    treatment :" Long-term antibiotics for 6–9 months"
  },
  {
    name: "Dengue",
    slug: "dengue",
    icon: "virus.png",
    description: "Mosquito-borne disease causing fever, pain and low platelet count.",
    insurance: "ICICI Lombard, HDFC Ergo, Max Bupa",
    treatment :"Supportive care"
  },
  {
    name: "Influenza",
    slug: "influenza",
    icon: "sneeze.png",
    description: "A seasonal flu that can be deadly for high-risk individuals.",
    insurance: "Religare Health, SBI General",
    treatment:"Antivirals like Oseltamivir (Tamiflu), Zanamivir"
  },
  {
    name: "Heart valve disease",
    icon: "valve.png",
    slug: "heart-valve-disease",
    description: "Affects how blood flows through the heart. Surgery may be required.",
    insurance: "Star Health Cardiac Care, Niva Bupa Heartbeat",
    treatment:"Medications (blood thinners, beta-blockers), Valve repair or valve replacement surgery"
    
  },
  {
    name: "Brain tumor",
    icon: "brain.png",
    slug: "brain-tumor",
    description: "An abnormal cell growth in the brain; can be benign or malignant.",
    insurance: "HDFC ERGO, Bajaj Allianz Critical Illness",
    treatment:"Surgery (Craniotomy), Radiotherapy, Chemotherapy, Targeted therapy "
  },
  {
    name: "Living-donor transplant",
    slug: "living-donor-transplant",
    icon: "liver.png",
    description: "Organ transplant from a living person, commonly liver or kidney.",
    insurance: "Religare Care, Aditya Birla Activ Health",
    treatment:"Organ transplant surgery (typically liver or kidney)"
  },
  {
    name: "Breast cancer",
    slug:"breast-cancer",
    icon: "pink-ribbon.png",
    description: "Cancer developing in breast cells; early detection saves lives.",
    insurance: "Niva Bupa CritiCare, HDFC ERGO Women Health",
    treatment:"Surgery, Radiation therapy, Chemotherapy, Hormone therapy, Targeted therapy"
  },
  {
    name: "Lung transplant",
    slug:"lung-transplant",
    icon: "lungs.png",
    description: "Surgical replacement of damaged lungs with healthy ones.",
    insurance: "Star Health Organ Transplant, Max Bupa GoActive",
    treatment:" Lung transplant surgery"
  },
  {
    name: "Hepatitis B",
    slug:"hepatitis-b",
    icon: "hepatitis-b.png",
    description: "Liver infection spread via body fluids; preventable by vaccine.",
    insurance: "Oriental Insurance, National Health Insurance",
    treatment:"Antiviral medications, Liver monitoring"
  },
  {
    name: "Polycystic Ovary Syndrome (PCOS)",
    slug:"pcos",
    icon: "woman.png",
    description: "Hormonal imbalance causing irregular periods and cysts.",
    insurance: "Care Health Joy, ManipalCigna ProHealth",
    treatment:"Lifestyle changes (weight loss, diet), Hormonal birth control, Metformin, Fertility Treatment"
  },
  {
    name: "Congenital heart disease",
    slug:"congenital-heart-disease",
    icon: "heart-disease.png",
    description: "Heart defects present from birth, affecting function and structure.",
    insurance: "Religare Heart Insurance, Star Family Health Optima", 
    treatment:"Medication, Corrective heart surgery, Lifelong monitoring"
  },
  {
    name: "Upper respiratory infections",
    slug:"upper-respiratory-infections",
    icon: "cold.png",
    description: "Common cold, flu, and throat infections caused by viruses.",
    insurance: "SBI Arogya Supreme, Niva Bupa GoActive",
    treatment:"Symptomatic care, Antibiotics only if bacterial"
  },
  {
    name: "COVID-19",
    slug:"covid-19",
    icon: "coronavirus.png",
    description: "Highly infectious respiratory disease caused by SARS-CoV-2.",
    insurance: "Corona Kavach Policy, Tata AIG Health Insurance",
    treatment:"Supportive (paracetamol, oxygen if needed), Antivirals (Remdesivir in severe cases), Steroids , Vaccination for prevention "
  },
  {
    name: "Conjunctivitis",
    slug:"conjunctivitis",
    icon: "conjunctivitis.png",
    description: "Eye infection causing redness, discharge and irritation.",
    insurance: "New India Assurance, ICICI Lombard",
    treatment:"Antibiotic eye drops, Allergic: Antihistamine drops. "
  }
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <div>
    <Container className="py-5">
      {/* Header */}
      <div className="text-center mb-4">
  <img src="/logo-transparent.png" alt="Hospital Logo" style={{ height: "80px", marginBottom: "20px", marginTop:"-25px" }} />
  <h2 className="fw-bold">Our Featured Services</h2>
</div>

      <p className="text-center text-muted mb-5">
        We solve the world's most serious and complex medical challenges with advanced care.
      </p>

      {/* Services Grid */}
      <Row >
        {services.map((service, index) => (
          <Col key={index} md={4} sm={6} className="mb-4">
            <Card
              className="h-100 shadow-sm border-0 text-center p-3 service-card"
              style={{
                cursor: "pointer",
                transition: "transform 0.2s",
                 minHeight: "400px"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <div className="d-flex justify-content-center mb-3">
                <OverlayTrigger
                  placement="top"
                  overlay={<Tooltip>{service.name}</Tooltip>}
                >
                  <img
                    src={`/${service.icon}`}
                    alt={service.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "contain"
                    }}
                  />
                </OverlayTrigger>
              </div>
              <Card.Body>
                <Card.Title className="fw-semibold">{service.name}</Card.Title>
                <Card.Text className="text-muted" style={{ fontSize: "0.9rem" }}>
                  {service.description}
                </Card.Text>
                <Card.Text className="text-muted" style={{ fonnotSize: "0.85rem" }}>
                  <strong>Insurance:</strong> {service.insurance}
                </Card.Text>
                <Card.Text className="text-muted" style={{ fontSize: "0.85rem" }}>
                  <strong>Treatment:</strong> {service.treatment}
                </Card.Text>
               <Link to={`/disease/${service.slug}`} className="btn btn-outline-primary mt-auto"> Learn More
              </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* CTA Section */}
      <Row className="mt-5 text-center">
        <Col>
          <h4>Need help choosing the right service?</h4>
          <p>Contact us or book an appointment today!</p>
          <Button variant="primary" size="lg" onClick={() => navigate("/Book-Appointment")}>
            Book Appointment
          </Button>
        </Col>
      </Row>

      {/* FAQ Section */}
      <hr className="my-5" />
      <Row className="mt-5 p-4 rounded" style={{ backgroundColor: "#f8f9fa" }}>
        <Col>
          <h4 className="mb-3 fw-bold">Frequently Asked Questions</h4>
          <Accordion>
            <Accordion.Item eventKey="0">
              <Accordion.Header>How do I book an appointment?</Accordion.Header>
              <Accordion.Body>
                You can book an appointment by clicking on the "Request appointment" link in the navigation bar or contacting us directly via our contact page.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>Do you offer online consultations?</Accordion.Header>
              <Accordion.Body>
                Yes, we offer both in-clinic and online consultations based on availability. Please mention your preference while booking.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
              <Accordion.Header>Are these services available in all locations?</Accordion.Header>
              <Accordion.Body>
                Most services are available across all our centers. Please check with your nearest clinic for specific service availability.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="3">
              <Accordion.Header>Do I need a referral to consult a specialist?</Accordion.Header>
              <Accordion.Body>
                No referral is required. You can directly book an appointment with our specialists.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Col>
      </Row>

    </Container>
    <Footer/>
   </div>
  );
};

export default Services;
