import React, { useState } from 'react';
import { Search, MapPin, Phone, Mail, Globe, Star, Award, Filter } from 'lucide-react';
import { Container, Row, Col, Card, Button, Form, Badge, InputGroup } from 'react-bootstrap';

const Directory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const hospitals = [
    {

      id: '1',
      name: 'Sanchiti Hospital',
      address: 'Sanchiti Hospital & Institute of Orthopedics & Rehabilitation, Shivaji Nagar',
      city: 'Pune',
      state: 'Maharashtra',
      phone: '+91 20 2553 3939',
      email: 'info@sanchitihospital.org',
      website: 'https://www.sanchitihospital.org',
      specialties: ['Orthopedics', 'Neurosurgery', 'Trauma', 'Spine Surgery'],
      verified: true,
      rating: 4.6,
      image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Specialized hospital in orthopedics, neurosurgery, and rehabilitation with advanced trauma care facilities.'
    },
    {
      id: '2',
      name: 'Jehangir Hospital',
      address: '32, Sassoon Road',
      city: 'Pune',
      state: 'Maharashtra',
      phone: '+91 20 6681 1000',
      email: 'info@jehangirhospital.com',
      website: 'https://www.jehangirhospital.com',
      specialties: ['Cardiology', 'Neurology', 'Oncology', 'Organ Transplant'],
      verified: true,
      rating: 4.7,
      image: 'https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'One of Pune’s oldest and most reputed multi-specialty hospitals, known for advanced treatments and patient care.'
    }

  ];

  const states = ['all', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];

  const specialties = ['all', 'Heart', 'Kidney', 'Liver', 'Lung', 'Pancreas'];

  const filteredHospitals = hospitals.filter(hospital => {
    const matchesSearch =
      hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.specialties.some(specialty =>
        specialty.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesState = selectedState === 'all' || hospital.state === selectedState;
    const matchesSpecialty = selectedSpecialty === 'all' || hospital.specialties.includes(selectedSpecialty);

    return matchesSearch && matchesState && matchesSpecialty;
  });

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`me-1 ${i < Math.floor(rating) ? 'text-warning fill-current' : 'text-secondary'}`}
        size={16}
      />
    ));
  };

  return (
    <div className="pt-5 bg-light min-vh-100">
      {/* Hero Section */}
      <section className="py-5 bg-info-subtle text-center">
        <Container>
          <h1 className="display-5 fw-bold mb-3">Hospital & Medical Center Directory</h1>
          <p className="lead text-muted">
            Find verified hospitals and medical centers specializing in organ transplantation.
            Connect with leading healthcare providers in your area.
          </p>
        </Container>
      </section>

      <section className="py-4">
        <Container>
          <Card className="mb-4 shadow-sm p-3">
            <Row className="g-3">
              <Col md={6}>
                <InputGroup>
                  <InputGroup.Text><Search size={16} /></InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search hospitals, cities, or specialties..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Col>
              <Col md={3}>
                <InputGroup>
                  <InputGroup.Text><MapPin size={16} /></InputGroup.Text>
                  <Form.Select
                    value={selectedState}
                    onChange={e => setSelectedState(e.target.value)}
                  >
                    {states.map(state => (
                      <option key={state} value={state}>
                        {state === 'all' ? 'All States' : state}
                      </option>
                    ))}
                  </Form.Select>
                </InputGroup>
              </Col>
              <Col md={3}>
                <InputGroup>
                  <InputGroup.Text><Filter size={16} /></InputGroup.Text>
                  <Form.Select
                    value={selectedSpecialty}
                    onChange={e => setSelectedSpecialty(e.target.value)}
                  >
                    {specialties.map(specialty => (
                      <option key={specialty} value={specialty}>
                        {specialty === 'all' ? 'All Specialties' : specialty}
                      </option>
                    ))}
                  </Form.Select>
                </InputGroup>
              </Col>
            </Row>
          </Card>

          <p className="text-muted mb-3">
            Showing {filteredHospitals.length} of {hospitals.length} medical centers
          </p>

          {/* Hospital Cards */}
          <Row className="g-4">
            {filteredHospitals.length === 0 && (
              <Col>
                <div className="text-center py-5">
                  <div className="mb-3">
                    <Search size={48} className="text-secondary" />
                  </div>
                  <h4 className="fw-bold">No Results Found</h4>
                  <p className="text-muted">Try adjusting your search criteria or browse all available medical centers.</p>
                </div>
              </Col>
            )}

            {filteredHospitals.map(hospital => (
              <Col lg={6} key={hospital.id}>
                <Card className="h-100 shadow-sm">
                  <div className="position-relative">
                    <Card.Img variant="top" src={hospital.image} height={200} style={{ objectFit: 'cover' }} />
                    {hospital.verified && (
                      <Badge bg="success" className="position-absolute top-2 end-2 d-flex align-items-center">
                        <Award size={14} className="me-1" /> Verified
                      </Badge>
                    )}
                  </div>
                  <Card.Body>
                    <div className="mb-2">
                      <h5 className="fw-bold">{hospital.name}</h5>
                      <div>{renderStars(hospital.rating)} <span className="text-muted">({hospital.rating})</span></div>
                    </div>
                    <Card.Text>{hospital.description}</Card.Text>
                    <div className="mb-2">
                      <div className="d-flex align-items-center mb-1">
                        <MapPin size={16} className="me-2 text-secondary" />
                        <small>{hospital.address}, {hospital.city}, {hospital.state}</small>
                      </div>
                      <div className="d-flex align-items-center mb-1">
                        <Phone size={16} className="me-2 text-secondary" />
                        <small>{hospital.phone}</small>
                      </div>
                      <div className="d-flex align-items-center mb-1">
                        <Mail size={16} className="me-2 text-secondary" />
                        <small>{hospital.email}</small>
                      </div>
                      {hospital.website && (
                        <div className="d-flex align-items-center">
                          <Globe size={16} className="me-2 text-secondary" />
                          <a href={hospital.website} target="_blank" rel="noopener noreferrer">{hospital.website}</a>
                        </div>
                      )}
                    </div>
                    <div className="mb-3">
                      <h6>Specialties:</h6>
                      {hospital.specialties.map(spec => (
                        <Badge key={spec} bg="info" text="dark" className="me-2 mb-1">{spec}</Badge>
                      ))}
                    </div>
                    <div className="d-flex gap-2">
                      <Button variant="success" className="flex-fill">Contact Hospital</Button>
                      <Button variant="outline-secondary" className="flex-fill">View Details</Button>
                    </div>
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

export default Directory;
