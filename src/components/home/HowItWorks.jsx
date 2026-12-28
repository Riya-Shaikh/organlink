import React from "react";
import { UserPlus, FileSearch, Heart, CheckCircle } from "lucide-react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      title: "Register as Donor",
      description:
        "Sign up and provide your medical information to join our life-saving community.",
      color: "linear-gradient(to right, #10b981, #059669)", // emerald
    },
    {
      icon: FileSearch,
      title: "Medical Verification",
      description:
        "Our medical team reviews your information to ensure compatibility and safety.",
      color: "linear-gradient(to right, #3b82f6, #2563eb)", // blue
    },
    {
      icon: Heart,
      title: "Matching Process",
      description:
        "Advanced algorithms match donors with recipients based on medical compatibility.",
      color: "linear-gradient(to right, #8b5cf6, #7c3aed)", // purple
    },
    {
      icon: CheckCircle,
      title: "Save Lives",
      description:
        "Complete the process and make the ultimate gift - the gift of life to someone in need.",
      color: "linear-gradient(to right, #ef4444, #dc2626)", // red
    },
  ];

  return (
    <section style={{ padding: "80px 0", background: "#fff" }}>
      <Container>
        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-dark mb-3">How OrganLink Works</h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: "720px" }}>
            Our streamlined process makes it easy to become a donor and save lives. 
            Join thousands of heroes who have already made a difference.
          </p>
        </div>

        {/* Steps */}
        <Row className="g-4">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <Col md={6} lg={3} key={index}>
                <Card
                  className="h-100 shadow-sm border-0 text-center"
                  style={{ borderRadius: "20px", transition: "0.3s" }}
                >
                  <Card.Body className="position-relative">
                    {/* Step Number */}
                    <div
                      style={{
                        position: "absolute",
                        top: "-12px",
                        right: "-12px",
                        width: "32px",
                        height: "32px",
                        background: "#f3f4f6",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                        color: "#4b5563",
                      }}
                    >
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div
                      style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "16px",
                        background: step.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 20px",
                      }}
                    >
                      <IconComponent size={32} color="#fff" />
                    </div>

                    {/* Content */}
                    <h5 className="fw-semibold text-dark mb-3">{step.title}</h5>
                    <p className="text-muted">{step.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>

        {/* CTA Box */}
        <div
          className="text-center mt-5 p-5"
          style={{
            borderRadius: "20px",
            background: "linear-gradient(to right, #ecfdf5, #eff6ff)",
          }}
        >
          <h3 className="fw-bold text-dark mb-3">Ready to Save Lives?</h3>
          <p className="text-muted mb-4">
            Join our community of life-savers today. The registration process takes less than 10 minutes.
          </p>
          <Button
            variant="success"
            size="lg"
            className="px-5 fw-semibold shadow"
          >
            Start Registration
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default HowItWorks;
