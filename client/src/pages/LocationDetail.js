import React from "react";
import { useParams } from "react-router-dom";
import locationsData from "../data/locationData";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import "./LocationDetail.css";
import { MapPin, Phone, Mail } from 'lucide-react';
import Footer from '../Footer';
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

function LocationDetail() {
  
  const { slug } = useParams();
  const location = locationsData.find((loc) => loc.slug === slug);

  if (!location) {
    return <div className="text-center mt-5"><h2>Location not found</h2></div>;
  }

  const testimonials = location.testimonials || [];
const renderStars = (rating) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} color="#ffc107" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} color="#ffc107" />);
    } else {
      stars.push(<FaRegStar key={i} color="#ccc" />);
    }
  }

  return <div className="d-flex mb-1">{stars}</div>;
};
  return (
    <Container fluid className="px-0">
      {/* Clean Modern Header */}
<div className="location-header-box">
  <div className="location-header-content">
    <h1 className="location-title">{location.name} Center</h1>
    <p className="location-desc">{location.description}</p>

    <div className="location-contact-details">
      <p><MapPin size={18} /> {location.address}</p>
      <p><Phone size={18} /> {location.contact.phone}</p>
      <p><Mail size={18} /> {location.contact.email}</p>
    </div>
  </div>
</div>


      <Container className="py-5">
        {/* Description */}
        <section className="mb-5">
          <h2 className="section-title">About {location.name}</h2>
         <p style={{ 
  fontFamily: " Tahoma, Geneva, Verdana, sans-serif", 
  fontSize: "1.1rem", 
  lineHeight: "1.6", 
  color: "#555" 
}}>{location.about}</p>
        </section>

        {/* Departments */}
        <section className="mb-5">
          <h3 className="section-subtitle">Departments</h3>
        <Row>
  {location.departments.map((dept, index) => {
    const isObject = typeof dept === "object";
    const name = isObject ? dept.name : dept;
    const image = isObject
      ? dept.image
      : `/images/${dept.toLowerCase().replace(/\s+/g, '')}.png`;

    return (
      <Col md={3} sm={6} xs={12} className="mb-4" key={index}>
      <div className="department-card text-center">
      <h5 className="department-title">{name}</h5>
      <img src={image} alt={name} className="department-image" />
    </div>
      </Col>
    );
  })}
</Row>

        </section>
          {/* Hospital Image Gallery */}
<section className="hospital-gallery-section">
  <h2 className="section-heading">Explore Our Facility</h2>
 <div className="gallery-grid">
    {location.facilityImages.map((img, index) => (
      <img key={index} src={img} alt={`Facility view ${index + 1}`} />
    ))}
  </div>
</section>

        {/* Opening Hours */}
        <section className="mb-5">
          <h3 className="section-subtitle">Opening Hours</h3>
          <Card className="shadow-sm p-3">
            <ul className="list-unstyled mb-0">
              <li><strong>Monday – Friday:</strong> {location.openingHours.weekdays}</li>
              <li><strong>Saturday:</strong> {location.openingHours.saturday}</li>
              <li><strong>Sunday:</strong> {location.openingHours.sunday}</li>
            </ul>
          </Card>
        </section>

        {/* Contact Info */}
        <section className="mb-5">
          <h3 className="section-subtitle">Contact Us</h3>
          <p><strong>Phone:</strong> {location.contact.phone}</p>
          <p><strong>Email:</strong> {location.contact.email}</p>
        </section>

        {/* Testimonials */}
        <section>
          <h3 className="section-subtitle">What Our Patients Say</h3>
          <Row>
            {testimonials.map((testimonial, idx) => (
              <Col md={6} className="mb-4" key={idx}>
                <Card className="shadow-sm border-0">
                  <Card.Body>
                    <div className="d-flex">
                      <img src={testimonial.image} alt={testimonial.name} className=" me-3" width="120" height="120" />
                       <div>
                <p className="mb-2">“{testimonial.text}”</p>
                {renderStars(testimonial.rating)}
                <small className="text-muted">— {testimonial.name}</small>
              </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      </Container>
      <Footer />
    </Container>
  );
}

export default LocationDetail;
