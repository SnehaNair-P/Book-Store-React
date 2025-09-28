import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./AboutUs.css";
import books from "./Images/bookimage.jpg";

function AboutUs() {
  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <section className="hero-section text-center py-5 bg-light">
        <Container>
          <h1 className="display-4 fw-bold">Welcome to BookStore</h1>
          <p className="lead mb-4">
            Your one-stop online bookstore for amazing reads!
          </p>
          <Link to="/">
            <Button variant="primary" size="lg">
              Explore Books
            </Button>
          </Link>
        </Container>
      </section>

      {/* Our Story */}
      <section className="story-section py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
                <img src={books} alt="books"  style={{width: "400px",marginTop: "10px",}}/>
            </Col>
            <Col md={6}>
              <h2 className="mb-3">Our Story</h2>
              <p>
                BookStore was founded with a simple mission: to bring the joy of
                reading to everyone. From timeless classics to the latest
                bestsellers, we aim to create a space where book lovers can
                find their next adventure.
              </p>
              <p>
                We believe books have the power to inspire, educate, and
                entertain. That’s why we carefully curate our collection to
                ensure every reader finds something to fall in love with.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Our Mission */}
      <section className="mission-section text-center py-5 bg-light">
        <Container>
          <h2 className="mb-3">Our Mission</h2>
          <p className="lead">
            To make books accessible to everyone, connect readers with
            inspiring stories, and support authors in sharing their voices
            worldwide.
          </p>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="cta-section text-center py-5">
        <Container>
          <h2 className="mb-4">Ready to discover your next favorite book?</h2>
          <Link to="/">
            <Button variant="success" size="lg">
              Browse Books
            </Button>
          </Link>
        </Container>
      </section>
    </div>
  );
}

export default AboutUs;
