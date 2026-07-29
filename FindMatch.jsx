import React, { useState } from 'react';
import { Search, MapPin, Heart, Clock, Users, Phone, Mail } from 'lucide-react';
import { Container, Row, Col, Form, Button, Card, Spinner, Badge } from 'react-bootstrap';

const FindMatch = () => {
  const [searchFilters, setSearchFilters] = useState({
    organType: '',
    bloodType: '',
    location: '',
    urgency: ''
  });

  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Sample data for demonstration
  const sampleResults = [
    {
      id: 1,
      patientName: 'Sarah Johnson',
      age: 34,
      organNeeded: 'Kidney',
      bloodType: 'O+',
      location: 'New York, NY',
      urgency: 'Critical',
      waitTime: '18 months',
      hospitalContact: '+1 (555) 123-4567'
    },
    {
      id: 2,
      patientName: 'Michael Chen',
      age: 28,
      organNeeded: 'Liver',
      bloodType: 'A-',
      location: 'Los Angeles, CA',
      urgency: 'High',
      waitTime: '8 months',
      hospitalContact: '+1 (555) 987-6543'
    },
    {
      id: 3,
      patientName: 'Emma Davis',
      age: 45,
      organNeeded: 'Heart',
      bloodType: 'B+',
      location: 'Chicago, IL',
      urgency: 'Urgent',
      waitTime: '6 months',
      hospitalContact: '+1 (555) 456-7890'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);

    setTimeout(() => {
      setSearchResults(sampleResults);
      setIsSearching(false);
    }, 1500);
  };

  const getUrgencyVariant = (urgency) => {
    switch (urgency.toLowerCase()) {
      case 'critical': return 'danger';
      case 'urgent': return 'warning';
      case 'high': return 'info';
      default: return 'success';
    }
  };

  return (
    <div className="bg-light">
      {/* Header Section */}
      <div className="bg-success text-white text-center py-5">
        <Container>
          <h1 className="display-4 fw-bold">Find Your Match</h1>
          <p className="lead">
            Connect with patients in need and make a life-saving difference.
            Search our database to find compatible recipients.
          </p>
        </Container>
      </div>

      <Container className="py-5">
        {/* Search Form */}
        <Card className="shadow mb-5">
          <Card.Body>
            <h2 className="h4 fw-bold text-dark mb-4 d-flex align-items-center">
              <Search className="me-2 text-success" size={22} /> Search Criteria
            </h2>

            <Form onSubmit={handleSearch}>
              <Row className="g-4">
                <Col md={6} lg={3}>
                  <Form.Group>
                    <Form.Label>Organ Type</Form.Label>
                    <Form.Select
                      value={searchFilters.organType}
                      onChange={(e) => setSearchFilters({ ...searchFilters, organType: e.target.value })}
                    >
                      <option value="">Select Organ</option>
                      <option value="kidney">Kidney</option>
                      <option value="liver">Liver</option>
                      <option value="heart">Heart</option>
                      <option value="lung">Lung</option>
                      <option value="pancreas">Pancreas</option>
                      <option value="cornea">Cornea</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col md={6} lg={3}>
                  <Form.Group>
                    <Form.Label>Blood Type</Form.Label>
                    <Form.Select
                      value={searchFilters.bloodType}
                      onChange={(e) => setSearchFilters({ ...searchFilters, bloodType: e.target.value })}
                    >
                      <option value="">Select Blood Type</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col md={6} lg={3}>
                  <Form.Group>
                    <Form.Label>Location</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="City, State"
                      value={searchFilters.location}
                      onChange={(e) => setSearchFilters({ ...searchFilters, location: e.target.value })}
                    />
                  </Form.Group>
                </Col>

                <Col md={6} lg={3}>
                  <Form.Group>
                    <Form.Label>Urgency Level</Form.Label>
                    <Form.Select
                      value={searchFilters.urgency}
                      onChange={(e) => setSearchFilters({ ...searchFilters, urgency: e.target.value })}
                    >
                      <option value="">Any Urgency</option>
                      <option value="critical">Critical</option>
                      <option value="urgent">Urgent</option>
                      <option value="high">High</option>
                      <option value="moderate">Moderate</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <div className="text-center mt-4">
                <Button type="submit" variant="success" size="lg" disabled={isSearching}>
                  {isSearching ? (
                    <>
                      <Spinner animation="border" size="sm" className="me-2" /> Searching...
                    </>
                  ) : (
                    <>
                      <Search className="me-2" size={18} /> Search Matches
                    </>
                  )}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <>
            <h3 className="h4 fw-bold mb-4 d-flex align-items-center">
              <Users className="me-2 text-success" /> Search Results ({searchResults.length} matches found)
            </h3>

            <Row className="g-4">
              {searchResults.map((result) => (
                <Col key={result.id} md={12}>
                  <Card className="shadow-sm">
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="fw-bold mb-1">{result.patientName}</h5>
                          <small className="text-muted">Age: {result.age}</small>
                        </div>
                        <Badge bg={getUrgencyVariant(result.urgency)} className="fs-6">
                          {result.urgency}
                        </Badge>
                      </div>

                      <Row className="mb-3">
                        <Col md={4} className="d-flex align-items-center">
                          <Heart className="me-2 text-danger" /> 
                          <div>
                            <small className="text-muted">Organ Needed</small>
                            <div className="fw-semibold">{result.organNeeded}</div>
                          </div>
                        </Col>
                        <Col md={4} className="d-flex align-items-center">
                          <div className="me-2 bg-danger rounded-circle" style={{ width: 15, height: 15 }}></div>
                          <div>
                            <small className="text-muted">Blood Type</small>
                            <div className="fw-semibold">{result.bloodType}</div>
                          </div>
                        </Col>
                        <Col md={4} className="d-flex align-items-center">
                          <MapPin className="me-2 text-primary" />
                          <div>
                            <small className="text-muted">Location</small>
                            <div className="fw-semibold">{result.location}</div>
                          </div>
                        </Col>
                      </Row>

                      <div className="d-flex justify-content-between align-items-center">
                        <div className="text-muted d-flex align-items-center">
                          <Clock className="me-1" size={16} /> Waiting: {result.waitTime}
                        </div>
                        <div className="d-flex gap-2">
                          <Button href={`tel:${result.hospitalContact}`} variant="outline-success" size="sm">
                            <Phone className="me-1" size={16} /> Call Hospital
                          </Button>
                          <Button variant="success" size="sm">
                            <Mail className="me-1" size={16} /> Contact Now
                          </Button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </>
        )}

        {/* Emergency Contact Section */}
        <Card className="border-danger mt-5">
          <Card.Body className="text-center">
            <h3 className="fw-bold text-danger mb-3">Emergency Organ Donation</h3>
            <p className="text-muted">
              For immediate organ donation emergencies, please contact our 24/7 hotline
            </p>
            <Button href="tel:1-800-DONATE-NOW" variant="danger" size="lg">
              <Phone className="me-2" size={20} /> 1-800-DONATE-NOW
            </Button>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default FindMatch;
