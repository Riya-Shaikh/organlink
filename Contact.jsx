import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Container, Row, Col, Form, Button, Card, Spinner, Alert } from 'react-bootstrap';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'general'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'donor', label: 'Donor Registration' },
    { value: 'recipient', label: 'Recipient Support' },
    { value: 'medical', label: 'Medical Professional' },
    { value: 'technical', label: 'Technical Support' },
    { value: 'emergency', label: 'Emergency' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitted(true);
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <Container className="py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <Card className="p-5 text-center shadow-lg" style={{ maxWidth: '500px' }}>
          <div className="mb-4">
            <CheckCircle size={48} color="green" />
          </div>
          <h2>Message Sent Successfully!</h2>
          <p className="text-muted mb-4">Thank you for contacting us. We'll get back to you within 24 hours.</p>
          <Button
            variant="success"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
                category: 'general'
              });
            }}
          >
            Send Another Message
          </Button>
        </Card>
      </Container>
    );
  }

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <section className="py-5 bg-light">
        <Container className="text-center">
          <h1 className="display-4 fw-bold">Contact Us</h1>
          <p className="lead text-muted">
            Have questions about organ donation or need support? We're here to help. 
            Reach out to our team for assistance with registration, medical questions, or technical support.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="g-4">
            <Col lg={4}>
              <Card className="p-4 shadow-sm">
                <h3 className="mb-4">Get in Touch</h3>

                <div className="mb-4 d-flex">
                  <div className="bg-success bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                    <Phone className="text-success" />
                  </div>
                  <div className="ms-3">
                    <h6 className="fw-semibold">Phone Support</h6>
                    <p className="mb-0 text-muted">1-800-ORGANLINK</p>
                    <p className="mb-0 text-muted">(1-800-674-2654)</p>
                  </div>
                </div>

                <div className="mb-4 d-flex">
                  <div className="bg-primary bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                    <Mail className="text-primary" />
                  </div>
                  <div className="ms-3">
                    <h6 className="fw-semibold">Email Support</h6>
                    <p className="mb-0 text-muted">info@organlink.org</p>
                    <p className="mb-0 text-muted">support@organlink.org</p>
                  </div>
                </div>

                <div className="mb-4 d-flex">
                  <div className="bg-warning bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                    <MapPin className="text-warning" />
                  </div>
                  <div className="ms-3">
                    <h6 className="fw-semibold">Emergency Hotline</h6>
                    <p className="mb-0 text-muted">Available 24/7</p>
                    <p className="mb-0 text-muted">Call 911 for emergencies</p>
                  </div>
                </div>

                <div className="mb-4 d-flex">
                  <div className="bg-info bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                    <Clock className="text-info" />
                  </div>
                  <div className="ms-3">
                    <h6 className="fw-semibold">Business Hours</h6>
                    <p className="mb-0 text-muted">Mon - Fri: 8AM - 8PM EST</p>
                    <p className="mb-0 text-muted">Weekend: 9AM - 5PM EST</p>
                  </div>
                </div>

                <Alert variant="danger" className="mt-4">
                  <h6 className="fw-bold">Medical Emergency?</h6>
                  <p className="mb-0 small">
                    For life-threatening emergencies, call 911 immediately. Do not use this form for urgent medical situations.
                  </p>
                </Alert>
              </Card>
            </Col>
            <Col lg={8}>
              <Card className="p-4 shadow-sm">
                <h3 className="mb-4">Send us a Message</h3>

                <Form onSubmit={handleSubmit}>
                  <Row className="mb-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="Your full name"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Email Address *</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="your.email@example.com"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row className="mb-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="(555) 123-4567"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Category *</Form.Label>
                        <Form.Select
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          required
                        >
                          {categories.map(category => (
                            <option key={category.value} value={category.value}>
                              {category.label}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject *</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      placeholder="Brief description of your inquiry"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Message *</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={6}
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Please provide details about your inquiry..."
                    />
                  </Form.Group>

                  <Form.Group className="mb-3 d-flex align-items-start">
                    <Form.Check
                      required
                      label={
                        <>
                          I agree to the{' '}
                          <a href="#" className="text-success">Privacy Policy</a>{' '}
                          and consent to being contacted about my inquiry.
                        </>
                      }
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="success"
                    disabled={isLoading}
                    className="w-100 d-flex align-items-center justify-content-center"
                  >
                    {isLoading ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} className="me-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </Form>
              </Card>
            </Col>
          </Row>

          <Card className="mt-5 shadow-sm">
  <Card.Header>
    <h5 className="mb-0">Our Locations</h5>
    <small className="text-muted">Find OrganLink offices and partner hospitals near you</small>
  </Card.Header>
  <Card.Body className="d-flex flex-column align-items-center justify-content-center" style={{ height: '400px', backgroundColor: '#f1f5f9' }}>
    <iframe
      title="Our Locations Map"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.722912345678!2d73.856255!3d18.520430!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf3b58b1a9b9%3A0xabcdef1234567890!2sPune%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1692888888888!5m2!1sen!2sin"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
    <p className="text-muted mt-2">Google Maps location of our main office</p>
  </Card.Body>
</Card>

        </Container>
      </section>
    </div>
  );
};

export default Contact;
