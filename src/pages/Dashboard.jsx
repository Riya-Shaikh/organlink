import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Heart, Users, Calendar, Bell, Activity } from 'lucide-react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';

const Dashboard = () => {
  const { user } = useAuth();

  const getDashboardContent = () => {
    switch (user?.role) {
      case 'donor':
        return <DonorDashboard />;
      case 'recipient':
        return <RecipientDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <DonorDashboard />;
    }
  };

  return (
    <div className="pt-5 bg-light min-vh-100">
      <Container className="py-4">
        <div className="mb-4">
          <h1 className="fw-bold">Welcome back, {user?.firstName}!</h1>
          <p className="text-muted mt-2">
            {user?.role === 'donor' && 'Thank you for being a life-saver.'}
            {user?.role === 'recipient' && "We're here to help you on your journey."}
            {user?.role === 'doctor' && 'Managing life-saving connections.'}
            {user?.role === 'admin' && 'Overseeing the platform operations.'}
          </p>
        </div>
        {getDashboardContent()}
      </Container>
    </div>
  );
};

const DonorDashboard = () => {
  const stats = [
    { icon: Heart, label: 'Organs Registered', value: '3', color: 'text-danger' },
    { icon: Users, label: 'Potential Matches', value: '12', color: 'text-primary' },
    { icon: Calendar, label: 'Days Since Registration', value: '45', color: 'text-success' },
    { icon: Bell, label: 'New Notifications', value: '2', color: 'text-warning' },
  ];

  return (
    <>
      {/* Stats */}
      <Row className="g-4 mb-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Col md={6} lg={3} key={idx}>
              <Card className="shadow-sm h-100">
                <Card.Body className="d-flex align-items-center">
                  <div className={`p-3 rounded-circle bg-light ${stat.color}`}>
                    <Icon size={22} />
                  </div>
                  <div className="ms-3">
                    <p className="mb-1 text-muted small">{stat.label}</p>
                    <h4 className="fw-bold mb-0">{stat.value}</h4>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Recent Activity + Quick Actions */}
      <Row className="g-4">
        <Col lg={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Recent Activity</Card.Title>
              <div className="d-flex align-items-center p-3 bg-success-subtle rounded mb-3">
                <Activity className="me-3 text-success" size={18} />
                <div>
                  <strong>Profile Updated</strong>
                  <div className="text-muted small">2 days ago</div>
                </div>
              </div>
              <div className="d-flex align-items-center p-3 bg-primary-subtle rounded">
                <Bell className="me-3 text-primary" size={18} />
                <div>
                  <strong>New Match Found</strong>
                  <div className="text-muted small">1 week ago</div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Quick Actions</Card.Title>
              <div className="d-grid gap-2">
                <Button variant="success">Update Medical Information</Button>
                <Button variant="outline-secondary">View Donor Card</Button>
                <Button variant="outline-secondary">Contact Support</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

const RecipientDashboard = () => (
  <Card className="shadow-sm">
    <Card.Body>
      <h3 className="fw-bold mb-4">Your Waiting List Status</h3>
      <div className="p-4 bg-info-subtle rounded">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-semibold">Kidney Transplant</h5>
          <Badge bg="warning" text="dark">Active</Badge>
        </div>
        <Row>
          <Col md={4}>
            <p className="text-muted small">Days Waiting</p>
            <h4 className="fw-bold">127</h4>
          </Col>
          <Col md={4}>
            <p className="text-muted small">Position in Queue</p>
            <h4 className="fw-bold">#23</h4>
          </Col>
          <Col md={4}>
            <p className="text-muted small">Compatibility Score</p>
            <h4 className="fw-bold text-success">High</h4>
          </Col>
        </Row>
      </div>
    </Card.Body>
  </Card>
);

const DoctorDashboard = () => (
  <Row className="g-4">
    {[
      { label: 'Active Cases', value: '24', color: 'text-primary' },
      { label: 'Pending Reviews', value: '8', color: 'text-warning' },
      { label: 'Completed This Month', value: '12', color: 'text-success' },
    ].map((item, idx) => (
      <Col md={4} key={idx}>
        <Card className="shadow-sm">
          <Card.Body>
            <h6 className="fw-semibold mb-2">{item.label}</h6>
            <h3 className={`fw-bold ${item.color}`}>{item.value}</h3>
          </Card.Body>
        </Card>
      </Col>
    ))}
  </Row>
);

const AdminDashboard = () => (
  <Row className="g-4">
    {[
      { label: 'Total Users', value: '25,847', color: 'text-primary' },
      { label: 'Active Donors', value: '18,234', color: 'text-success' },
      { label: 'Recipients', value: '3,456', color: 'text-warning' },
      { label: 'Matches Made', value: '1,247', color: 'text-danger' },
    ].map((item, idx) => (
      <Col md={6} lg={3} key={idx}>
        <Card className="shadow-sm">
          <Card.Body>
            <h6 className="fw-semibold mb-2">{item.label}</h6>
            <h3 className={`fw-bold ${item.color}`}>{item.value}</h3>
          </Card.Body>
        </Card>
      </Col>
    ))}
  </Row>
);

export default Dashboard;
