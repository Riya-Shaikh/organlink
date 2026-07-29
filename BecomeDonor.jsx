import React, { useState } from 'react';
import { Heart, Download, CheckCircle, User, Droplets } from 'lucide-react';
import { Container, Row, Col, Form, Button, Card, ProgressBar, Alert } from 'react-bootstrap';

const BecomeDonor = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    bloodGroup: '',
    organs: [],
    medicalHistory: '',
    emergencyContact: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const organOptions = [
    'Heart', 'Kidneys', 'Liver', 'Lungs', 'Pancreas', 'Intestines', 'Corneas', 'Skin', 'Bone', 'Heart Valves'
  ];

  const steps = [
    { number: 1, title: 'Personal Information', icon: User },
    { number: 2, title: 'Medical Details', icon: Droplets },
    { number: 3, title: 'Organ Selection', icon: Heart },
    { number: 4, title: 'Confirmation', icon: CheckCircle },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOrganChange = (organ) => {
    setFormData(prev => ({
      ...prev,
      organs: prev.organs.includes(organ)
        ? prev.organs.filter(o => o !== organ)
        : [...prev.organs, organ]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const downloadDonorCard = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'donor-card.pdf';
    link.click();
  };

  if (isSubmitted) {
    return (
      <Container className="py-5 text-center">
        <div className="mb-4">
          <CheckCircle size={60} color="green" />
        </div>
        <h2>Thank You for Becoming a Life Saver!</h2>
        <p className="lead">
          Your registration has been submitted successfully. You'll receive a confirmation email shortly with your donor card.
        </p>
        <Button variant="success" onClick={downloadDonorCard}>
          <Download size={18} className="me-2" />
          Download Donor Card
        </Button>
      </Container>
    );
  }

  const stepPercentage = (currentStep / steps.length) * 100;

  return (
    <Container className="py-5">
      <div className="text-center mb-4">
        <h1>Become an Organ Donor</h1>
        <p className="text-muted">
          Join thousands of heroes who have chosen to give the gift of life. Complete the registration process below.
        </p>
      </div>

      <ProgressBar now={stepPercentage} label={`Step ${currentStep} of ${steps.length}`} className="mb-4" />

      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <>
                <h4>Personal Information</h4>
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>First Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Last Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Date of Birth</Form.Label>
                  <Form.Control
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>

                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>City</Form.Label>
                      <Form.Control
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>State</Form.Label>
                      <Form.Control
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>ZIP Code</Form.Label>
                      <Form.Control
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </>
            )}

            {/* Step 2: Medical Details */}
            {currentStep === 2 && (
              <>
                <h4>Medical Details</h4>
                <Form.Group className="mb-3">
                  <Form.Label>Blood Group</Form.Label>
                  <Form.Select
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Blood Group</option>
                    {bloodGroups.map(group => (
                      <option key={group} value={group}>{group}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Medical History</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="medicalHistory"
                    value={formData.medicalHistory}
                    onChange={handleInputChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Emergency Contact</Form.Label>
                  <Form.Control
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </>
            )}

            {/* Step 3: Organ Selection */}
            {currentStep === 3 && (
              <>
                <h4>Organ Selection</h4>
                <Row>
                  {organOptions.map((organ) => (
                    <Col xs={12} md={6} key={organ} className="mb-2">
                      <Form.Check
                        type="checkbox"
                        label={organ}
                        checked={formData.organs.includes(organ)}
                        onChange={() => handleOrganChange(organ)}
                      />
                    </Col>
                  ))}
                </Row>
              </>
            )}

            {/* Step 4: Confirmation */}
            {currentStep === 4 && (
              <>
                <h4>Confirmation</h4>
                <Alert variant="light">
                  <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Blood Group:</strong> {formData.bloodGroup}</p>
                  <p><strong>Organs:</strong> {formData.organs.join(', ')}</p>
                </Alert>
                <Form.Check
                  type="checkbox"
                  label="I consent to organ donation and understand the terms and conditions."
                  required
                />
              </>
            )}

            {/* Navigation Buttons */}
            <div className="d-flex justify-content-between mt-4">
              {currentStep > 1 && (
                <Button variant="outline-secondary" onClick={() => setCurrentStep(currentStep - 1)}>
                  Previous
                </Button>
              )}

              {currentStep < 4 ? (
                <Button variant="success" className="ms-auto" onClick={() => setCurrentStep(currentStep + 1)}>
                  Next
                </Button>
              ) : (
                <Button type="submit" variant="success" className="ms-auto">
                  Submit Registration
                </Button>
              )}
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default BecomeDonor;
