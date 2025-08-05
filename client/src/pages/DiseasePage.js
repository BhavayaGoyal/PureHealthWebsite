import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { diseaseFileMap } from '../diseaseFileMap';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Footer from '../Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css'; 


const DiseasePage = () => {
  const { slug } = useParams();
  const [diseaseData, setDiseaseData] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fileName = diseaseFileMap[slug];

    if (!fileName) {
      setNotFound(true);
      return;
    }

    import(`../data/diseases/${fileName}`)
      .then((module) => {
        const disease = module[slug];
        if (disease) {
          setDiseaseData(disease);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound || !diseaseData) {
    return (
      <div className="container py-3">
        <h2 className="text-danger">Disease Not Found</h2>
        <p className="text-muted">
          We couldn’t find the information you’re looking for. Please check the disease name or return to the <a href="/" className="text-primary">home page</a>.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Navbar and Header */}
      <Navbar bg="white" expand="lg" sticky="top" className="shadow-sm py-3 border-bottom">
        <Container>
          <Navbar.Brand as={Link} to="/">
            <img src="/logo-transparent.png" alt="PureHealth Logo" width="170px" className="me-2" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/services">Services</Nav.Link>
              <Nav.Link as={Link} to="/doctors">Doctors</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
              <Nav.Link as={Link} to="/Book-Appointment" className="btn btn-outline-primary rounded-pill ms-2">Book Appointment</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Disease Content */}
      <div className="container py-5" style={{ maxWidth: '900px' }}>
        <h1 className="fw-bold mb-3" style={{ fontFamily: 'Georgia, serif' }}>
          {diseaseData.hero.title}
        </h1>
        <h5 className="text-muted mb-3">{diseaseData.hero.subtitle}</h5>
        <p className="lead">{diseaseData.hero.body}</p>

        <hr className="my-5" />

        {diseaseData.sections.map((sec, i) => (
          <section key={i} className="mb-5">
            <h3 className="fw-semibold mb-3">{sec.heading}</h3>
            <div
              className="text-muted fs-6"
              style={{ lineHeight: '1.7' }}
              dangerouslySetInnerHTML={{ __html: sec.content }}
            />
          </section>
        ))}

        <hr className="my-5" />

        <div className="text-center mt-5 p-4 bg-light rounded shadow">
          <h4 className="fw-bold">Need help managing {diseaseData.hero.title.replace('Expert ', '')}?</h4>
          <p className="text-muted">Our doctors are ready to support you. Schedule a consultation today.</p>
          <a href="/Book-Appointment" className="btn btn-primary px-4 py-2 rounded-pill">Book Appointment</a>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DiseasePage;
