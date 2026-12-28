import React from "react";
import { Heart, Users, Clock, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Button, Card } from "react-bootstrap";

const HeroSection = () => {
  const stats = [
    { icon: Heart, value: "10,000+", label: "Lives Saved" },
    { icon: Users, value: "25,000+", label: "Registered Donors" },
    { icon: Clock, value: "24/7", label: "Emergency Support" },
    { icon: Award, value: "500+", label: "Partner Hospitals" },
  ];

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #f0fdf4, #eff6ff, #ffffff)",
        overflow: "hidden",
        paddingTop: "80px",
        paddingBottom: "60px",
      }}
    >
      <Container>
        <Row className="align-items-center g-5">
          {/* Left Content */}
          <Col lg={6}>
            <h1 className="fw-bold display-4 text-dark lh-tight mb-4">
              Give the Gift of{" "}
              <span
                style={{
                  background: "linear-gradient(to right, #059669, #2563eb)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Life
              </span>
            </h1>
            <p className="lead text-muted mb-4">
              Join thousands of heroes who have chosen to save lives through organ donation. 
              Every 10 minutes, someone is added to the organ transplant waiting list.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
              <Button
                as={Link}
                to="/become-a-donor"
                variant="success"
                size="lg"
                className="px-4 fw-semibold shadow"
              >
                Become a Donor
              </Button>
              <Button
                as={Link}
                to="/search"
                variant="outline-secondary"
                size="lg"
                className="px-4 fw-semibold"
              >
                Find a Match
              </Button>
            </div>

            <Card className="shadow-sm p-4" style={{ borderRadius: "16px" }}>
              <p className="text-muted small mb-3">Trusted by leading organizations</p>
              <div className="d-flex justify-content-between text-secondary fw-semibold">
                <span>WHO</span>
                <span>Red Cross</span>
                <span>UNOS</span>
                <span>AOPO</span>
              </div>
            </Card>
          </Col>

          {/* Right Content - Stats */}
          <Col lg={6}>
            <Row className="g-4">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <Col xs={6} key={index}>
                    <Card
                      className="shadow-sm text-center h-100"
                      style={{ borderRadius: "16px", transition: "0.3s" }}
                    >
                      <Card.Body>
                        <div
                          className="d-flex align-items-center justify-content-center mb-3"
                          style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "12px",
                            background: "linear-gradient(to right, #d1fae5, #dbeafe)",
                            margin: "0 auto",
                          }}
                        >
                          <IconComponent size={24} color="#059669" />
                        </div>
                        <h3 className="fw-bold">{stat.value}</h3>
                        <p className="text-muted">{stat.label}</p>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </Col>
        </Row>
      </Container>

      {/* Wave Effect */}
      <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%" }}>
        <svg
          style={{ display: "block", width: "100%", height: "64px" }}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19
              c-82.26-17.34-168.06-16.33-250.45.39
              -57.84,11.73-114,31.07-172,41.86
              A600.21,600.21,0,0,1,0,27.35V120H1200V95.8
              C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            fill="white"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;
