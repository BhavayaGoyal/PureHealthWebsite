import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Navbar, Nav,Card, Button  } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ChevronRight, LogIn, Search } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './Footer';
import DiseaseSearchBar from './DiseaseSearchBar';
import { useNavigate } from 'react-router-dom';

function HospitalFront() {
const navigate = useNavigate();

const handleLocationClick = (slug) => {
  navigate(`/locations/${slug}`);
};

  const diseaseSlugMap = {
  "Tuberculosis": "tuberculosis",
  "Influenza": "influenza",
  "Brain tumor": "brain-tumor",
  "Breast cancer": "breast-cancer",
  "Hepatitis B": "hepatitis-b",
  "Congenital heart disease": "congenital-heart-disease",
  "COVID-19": "covid-19",
  "Dengue": "dengue",
  "Heart valve disease": "heart-valve-disease",
  "Living-donor transplant": "living-donor-transplant",
  "Lung transplant": "lung-transplant",
  "Polycystic Ovary Syndrome (PCOS)": "pcos",
  "Upper respiratory tract infections": "upper-respiratory-infections",
  "Conjunctivitis": "conjunctivitis"
};


  const column1 = [
    "Tuberculosis",
    "Influenza",
    "Brain tumor",
    "Breast cancer",
    "Hepatitis B",
    "Congenital heart disease",
    "COVID-19",
  ];

  const column2 = [
    "Dengue",
    "Heart valve disease",
    "Living-donor transplant",
    "Lung transplant",
    "Polycystic Ovary Syndrome (PCOS)",
    "Upper respiratory tract infections",
    "Conjunctivitis"
  ];

const renderList = (items) =>
  items.map((item, idx) => {
    const slug = diseaseSlugMap[item]; 
    return (
      <li
        key={idx}
        className="d-flex justify-content-between align-items-center border-bottom py-3"
      >
        <Link
          to={`/disease/${slug}`}
          className="text-primary text-decoration-none"
        >
          {item}
        </Link>
        <ChevronRight size={18} className="text-primary" />
      </li>
    );
  });

  return (
    <div style={{ margin: 0, padding: 0 }} className="bg-light">
      <title> PureHealthClinic </title>
        <Row className="align-items-center h-100 " style={{ margin: 0 }}>
       

          <Col className="">
             <Navbar expand="lg" className="bg-light shadow-sm py-0"> 
        <Container fluid>
          <Navbar.Brand as={Link} to="/" className="py-0">
            <img
              src="logo-transparent.png" 
              alt="PureHealth Clinic Logo"
              width="200" 
              height="auto" 
              className="d-inline-block align-top me-3"
              style={{ objectFit: "contain" }}
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center"> 
              <Nav.Link as={Link} to="/" className="text-dark fw-semibold me-3">Home</Nav.Link>
              <Nav.Link as={Link} to="/services" className="text-dark fw-semibold me-3">Services</Nav.Link>
              <Nav.Link as={Link} to="/doctors" className="text-dark fw-semibold me-3">Doctors</Nav.Link>
              <Nav.Link as={Link} to="/about" className="text-dark fw-semibold me-3">About</Nav.Link>
              <Nav.Link as={Link} to="/contact" className="text-dark fw-semibold me-3">Contact</Nav.Link>

              {/* Request Appointment Link/Button */}
              <Nav.Link as={Link} to="/Book-Appointment" className="text-dark me-3 text-decoration-none">
                Request appointment
              </Nav.Link>

             
              <Nav.Link as={Link} to="/login" className="text-dark me-2">
                <LogIn size={20} className="me-1" /> Log in
              </Nav.Link>

              {/* Search Icon */}
             <Nav.Item className="me-3">
                     <DiseaseSearchBar />
             </Nav.Item>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
          </Col>
        </Row>
      
<section className="text-center py-5">
  <Container>
    <Row className="justify-content-center mb-4">
      {/* Circle 1 */}
      <Col xs={6} md={3} className="mb-3">
        <img
          src="welcome1.png"
          alt="Welcome 1"
          style={{
            width: '200px',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '50%',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        />
      </Col>
      {/* Circle 2 */}
      <Col xs={6} md={3} className="mb-3">
        <img
          src="welcome2.png"
          alt="Welcome 2"
          style={{
            width: '200px',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '50%',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        />
      </Col>
      <Col xs={6} md={3} className="mb-3">
        <img
          src="welcome3.png" 
          alt="Welcome 3"
          style={{
            width: '200px',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '50%',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        />
      </Col>
    </Row>
<Row className="align-items-center text-center">
  <Col xs={12} md={2} className="mb-4 mb-md-0 d-flex justify-content-center">
    <img
      src="welcome4.png"
      alt="Welcome 4"
      style={{
        width: '200px',
        height: '200px',
        objectFit: 'cover',
         marginTop:"-50px",
        borderRadius: '60%',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      }}
    />
  </Col>
  <Col xs={12} md={8}>
    <h1 className="mt-4">Welcome to PureHealthClinic</h1>
    <p>Your health is our priority. Book an appointment with the best doctors today!</p>
    <a href="/Book-Appointment" className="btn btn-primary mt-3">Book Appointment</a>
  </Col>
  <Col xs={12} md={2} className="mt-4 mt-md-0 d-flex justify-content-center">
    <img
      src="welcome5.png"
      alt="Welcome 5"
      style={{
         width: '200px',
        height: '200px',
        objectFit: 'cover',
        marginTop:"-50px",
        borderRadius: '50%',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      }}
    />
  </Col>
</Row>
  </Container>
  <br/> <br/>
</section>
<Container fluid className="container py-5 ">
  <Row className="align-items-center ustify-content-center px-4 px-md-5">
    <Col md={6} className="mb-4 mb-md-0">
      <h2 className="fw-bold mb-4" style={{ fontSize: "2.25rem" }}>Healing starts here</h2>
      <h5 className="fw-semibold mb-2">The right answers the first time</h5>
      <p className="text-muted mb-4">
        Effective treatment depends on getting the right diagnosis.
        Our experts diagnose and treat the toughest medical challenges.
      </p>
      <h5 className="fw-semibold mt-4 mb-2">Top-ranked in the India.</h5>
      <p className="text-muted  mb-4">
        PureHealthClinic has more top rankings than any other hospital in the region.
        <a href="/doctors" className="ms-1 text-primary decoration-none">Learn more about our specialties.</a>
      </p>
      <a href="/services" className="btn btn-outline-primary mt-3 px-4 rounded-pill">Why choose PureHealthClinic</a>
    </Col>

    <Col md={6} className="text-center">
      <img
        src="Doc1.png" 
        alt="Doctor smiling"
        className="img-fluid rounded shadow mx-auto"
        style={{
          maxHeight: '420px',
          objectFit: 'cover',
          borderRadius: '12px'
        }}
      />
    </Col>
  </Row>
</Container>
<Container fluid className="container py-5">
      <Row className="align-items-start justify-content-center px-4 px-md-5">
        <Col lg={4} className="mb-4 mb-lg-0">
          <h2 className="fw-bold mb-3">Locations</h2>
          <p className="text-muted mb-4">
            Learn more about PureHealth locations or choose a specific location.
          </p>
          <Button variant="outline-primary" className="rounded-pill px-4">
            Explore all locations
          </Button>
        </Col>

        {/* Right Side: */}
        <Col lg={8}>
          <Row xs={1} md={2} lg={2} className="g-4">
            {/* Card 1 */}
            <Col>
              <Card onClick={() => handleLocationClick('delhi')} className="border-0 shadow-sm rounded overflow-hidden text-white hover-shadow" style={{ cursor: 'pointer' }}>
                <div style={{ position: "relative" }}>
                  <Card.Img
                    src="hospital1.png"
                    alt="Delhi"
                    style={{ height: "250px", objectFit: "cover", filter: "brightness(70%)" }}
                  />
                  <Card.ImgOverlay className="d-flex flex-column justify-content-end p-3">
                    <Card.Title className="fs-5 fw-bold">PureHealth in Delhi &rsaquo;</Card.Title>
                    <Card.Text className="fs-6">Karol Bagh & Saket</Card.Text>
                  </Card.ImgOverlay>
                </div>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col>
              <Card  onClick={() => handleLocationClick('mumbai')} style={{ cursor: 'pointer' }} className="border-0 hover-shadow shadow-sm rounded overflow-hidden text-white">
                <div style={{ position: "relative" }}>
                  <Card.Img
                    src="hospital2.png"
                    alt="Mumbai"
                    style={{ height: "250px", objectFit: "cover", filter: "brightness(70%)" }}
                  />
                  <Card.ImgOverlay className="d-flex flex-column justify-content-end p-3">
                    <Card.Title className="fs-5 fw-bold">PureHealth in Mumbai &rsaquo;</Card.Title>
                    <Card.Text className="fs-6">Andheri West</Card.Text>
                  </Card.ImgOverlay>
                </div>
              </Card>
            </Col>
           

            {/* Card 3 */}
            <Col>
              <Card style={{ cursor: 'pointer' }}  onClick={() => handleLocationClick('banglore')} className="border-0 shadow-sm rounded overflow-hidden text-white hover-shadow">
                <div style={{ position: "relative" }}>
                  <Card.Img
                    src="hospital3.png"
                    alt="Bangalore"
                    style={{ height: "250px", objectFit: "cover", filter: "brightness(70%)" }}
                  />
                  <Card.ImgOverlay className="d-flex flex-column justify-content-end p-3">
                    <Card.Title className="fs-5 fw-bold">PureHealth in Bangalore &rsaquo;</Card.Title>
                    <Card.Text className="fs-6">Koramangala</Card.Text>
                  </Card.ImgOverlay>
                </div>
              </Card>
            </Col>

            {/* Card 4 */}
            <Col>
              <Card  onClick={() => handleLocationClick('kolkata')} style={{ cursor: 'pointer' }} className="border-0 shadow-sm rounded overflow-hidden text-white hover-shadow">
                <div style={{ position: "relative" }}>
                  <Card.Img
                    src="hospital14.png"
                    alt="Network"
                    style={{ height: "250px", objectFit: "cover", filter: "brightness(70%)" }}
                  />
                  <Card.ImgOverlay className="d-flex flex-column justify-content-end p-3">
                    <Card.Title className="fs-5 fw-bold">PureHealth in Kolkata &rsaquo;</Card.Title>
                    <Card.Text className="fs-6">EM Bypass</Card.Text>
                  </Card.ImgOverlay>
                </div>
              </Card>
            </Col>

            {/* Card 5 */}
           {/* <Col>
          <Card className="border-0 shadow-sm rounded overflow-hidden text-white">
               <div style={{ position: "relative" }}>
                   <Card.Img
                      src="hospital5.png"
                      alt="Chennai"
                     style={{ height: "220px", objectFit: "cover", filter: "brightness(70%)" }}
      />
                   <Card.ImgOverlay className="d-flex flex-column justify-content-end p-3">
                   <Card.Title className="fs-5 fw-bold">PureHealth in Chennai &rsaquo;</Card.Title>
                  <Card.Text className="fs-6">T. Nagar & Adyar</Card.Text>
                   </Card.ImgOverlay>
       </div>
        </Card>
           </Col>  */}
          </Row>
        </Col>
      </Row>
    </Container>
      <div  className="container py-5">
      <div className="row">
        {/* Left Column (Heading & Paragraph) */}
        <div className="col-md-4 mb-4">
          <h2 className="display-6 fw-semibold"   style={{ fontFamily: "serif" }}>Featured care areas</h2>
          <p className="fs-5 text-muted" style={{ fontFamily: "serif" }}>
            We solve the world's most serious and complex medical challenges.
          </p>
        </div>

        {/* Right Columns (Links) */}
        <div className="col-md-8">
          <div className="row">
            <div className="col-sm-6">
              <ul className="list-unstyled">{renderList(column1)}</ul>
            </div>
            <div className="col-sm-6">
              <ul className="list-unstyled">{renderList(column2)}</ul>
            </div>
          </div>
        </div>
      </div>
    </div>


 <Footer />

    </div>
  );
}

export default HospitalFront;
