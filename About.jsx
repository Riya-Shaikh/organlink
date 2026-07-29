import React from 'react';
import { Heart, Users, Award, Shield, Target, Globe } from 'lucide-react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

const About = () => {
  const organTypes = [
    { name: 'Heart', variant: 'danger', description: 'Life-sustaining cardiovascular transplants' },
    { name: 'Kidneys', variant: 'primary', description: 'Most common organ transplant worldwide' },
    { name: 'Liver', variant: 'success', description: 'Essential for detoxification and metabolism' },
    { name: 'Lungs', variant: 'info', description: 'Vital for respiratory function' },
    { name: 'Pancreas', variant: 'warning', description: 'Critical for diabetes treatment' },
    { name: 'Intestines', variant: 'secondary', description: 'For severe digestive disorders' },
  ];

  const myths = [
    {
      myth: "Doctors won't try as hard to save my life if I'm a donor",
      fact: 'Medical teams treating you are completely separate from transplant teams.',
    },
    {
      myth: "I'm too old to be an organ donor",
      fact: "There's no age limit for organ donation. Medical suitability is determined at the time.",
    },
    {
      myth: 'Organ donation disfigures the body',
      fact: 'The body is treated with respect and dignity. Open-casket funerals are still possible.',
    },
    {
      myth: 'Rich people get organs faster',
      fact: 'Organs are allocated based on medical urgency, compatibility, and waiting time.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description:
        'We believe in the power of human kindness and the desire to help others in their time of greatest need.',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description:
        'We maintain the highest standards of ethics, transparency, and accountability in all our operations.',
    },
    {
      icon: Target,
      title: 'Excellence',
      description:
        'We strive for excellence in our platform, processes, and patient outcomes through continuous improvement.',
    },
    {
      icon: Globe,
      title: 'Accessibility',
      description:
        'We work to make organ donation and transplantation accessible to all, regardless of background.',
    },
  ];

  return (
    <div className="pt-5">
      {/* Hero Section */}
      <section className="bg-light py-5">
        <Container>
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold mb-3">About OrganLink</h1>
            <p className="lead text-muted">
              We are dedicated to bridging the gap between organ donors and recipients, creating a transparent,
              efficient, and compassionate platform that saves lives and brings hope to families worldwide.
            </p>
          </div>
          <Row className="text-center g-4 mt-4">
            <Col md={4}>
              <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: 70, height: 70 }}>
                <Heart className="text-success" size={32} />
              </div>
              <h3 className="fw-bold">10,000+</h3>
              <p className="text-muted">Lives Saved</p>
            </Col>
            <Col md={4}>
              <div className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: 70, height: 70 }}>
                <Users className="text-primary" size={32} />
              </div>
              <h3 className="fw-bold">25,000+</h3>
              <p className="text-muted">Registered Donors</p>
            </Col>
            <Col md={4}>
              <div className="rounded-circle bg-info bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: 70, height: 70 }}>
                <Award className="text-info" size={32} />
              </div>
              <h3 className="fw-bold">500+</h3>
              <p className="text-muted">Partner Hospitals</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-5">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <h2 className="fw-bold mb-4">Our Mission</h2>
              <p className="text-muted mb-4">
                To create a world where no one dies waiting for an organ transplant. We leverage technology to
                connect donors with recipients efficiently, transparently, and compassionately, while ensuring the
                highest medical and ethical standards.
              </p>
              <Card className="border-0 bg-success bg-opacity-10">
                <Card.Body>
                  <h5 className="fw-semibold text-success mb-2">Our Vision</h5>
                  <p className="mb-0 text-success">
                    A future where organ donation is universally accessible, culturally accepted, and medically optimized
                    to give everyone a second chance at life.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6}>
              <Row className="g-4">
                {values.map((value, i) => {
                  const IconComp = value.icon;
                  return (
                    <Col md={6} key={i}>
                      <Card className="shadow-sm border-0 h-100">
                        <Card.Body>
                          <div className="rounded bg-light d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 50, height: 50 }}>
                            <IconComp className="text-success" size={22} />
                          </div>
                          <h6 className="fw-bold">{value.title}</h6>
                          <p className="small text-muted mb-0">{value.description}</p>
                        </Card.Body>
                      </Card>
                    </Col>
                  );
                })}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Organ Types */}
      <section className="bg-light py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">Types of Organ Donations</h2>
            <p className="lead text-muted">
              Understanding the different types of organs that can be donated helps potential donors make informed
              decisions about their life-saving gift.
            </p>
          </div>
          <Row className="g-4">
            {organTypes.map((organ, i) => (
              <Col md={6} lg={4} key={i}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="fw-bold">{organ.name}</h5>
                      <Badge bg={organ.variant}>Available</Badge>
                    </div>
                    <p className="text-muted">{organ.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Myths vs Facts */}
      <section className="bg-white py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">Myths vs Facts</h2>
            <p className="lead text-muted">
              Let's address common misconceptions about organ donation with factual information to help you make an
              informed decision.
            </p>
          </div>
          <Row className="g-4">
            {myths.map((item, i) => (
              <Col md={6} key={i}>
                <Card className="shadow-sm border-0 h-100">
                  <Card.Body>
                    <Row>
                      <Col>
                        <Badge bg="danger" className="mb-2">MYTH</Badge>
                        <p className="fw-semibold">{item.myth}</p>
                      </Col>
                    </Row>
                    <Row className="mt-3">
                      <Col>
                        <Badge bg="success" className="mb-2">FACT</Badge>
                        <p className="text-muted mb-0">{item.fact}</p>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default About;
