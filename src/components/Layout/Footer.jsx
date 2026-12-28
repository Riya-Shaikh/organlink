import React from "react";
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark mt-5">
      <Container className="py-5">
        <Row>
          <Col md={3} className="mb-4">
            <div className="d-flex align-items-center mb-3">
              <Heart size={28} className="text-success me-2" />
              <span className="h4 mb-0 text-white">OrganLink</span>
            </div>
            <p className="footer-text small">
              Connecting organ donors with recipients to save lives and give hope to families in need.
            </p>
            <div className="d-flex gap-3 mt-3">
              <Facebook size={20} className="footer-icon cursor-pointer" />
              <Twitter size={20} className="footer-icon cursor-pointer" />
              <Instagram size={20} className="footer-icon cursor-pointer" />
            </div>
          </Col>

          <Col md={3} className="mb-4">
            <h5 className="text-white mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/become-a-donor" className="footer-link">Become a Donor</Link></li>
              <li><Link to="/stories" className="footer-link">Success Stories</Link></li>
              <li><Link to="/faq" className="footer-link">FAQ</Link></li>
              <li><Link to="/directory" className="footer-link">Hospital Directory</Link></li>
            </ul>
          </Col>

          <Col md={3} className="mb-4">
            <h5 className="text-white mb-3">Resources</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Donation Process</a></li>
              <li><a href="#" className="footer-link">Medical Guidelines</a></li>
              <li><a href="#" className="footer-link">Legal Information</a></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
            </ul>
          </Col>

<Col md={3}>
  <h5 className="text-white mb-3">Contact Us</h5>
  <div className="mb-2 d-flex align-items-center">
    <Phone size={18} className="text-success me-2" />
    <span className="text-white">1-800-ORGANLINK</span>
  </div>
  <div className="mb-2 d-flex align-items-center">
    <Mail size={18} className="text-success me-2" />
    <span className="text-white">info@organlink.org</span>
  </div>
  <div className="d-flex align-items-center">
    <MapPin size={18} className="text-success me-2" />
    <span className="text-white">Emergency Hotline: 911</span>
  </div>
</Col>

        </Row>

        <div className="border-top border-secondary mt-4 pt-3">
          <Row className="text-center text-md-start">
            <Col md={6}>
              <p className="footer-bottom mb-0">
                © 2024 OrganLink. All rights reserved. Saving lives through organ donation.
              </p>
            </Col>
            <Col md={6} className="text-md-end mt-2 mt-md-0">
  <p className="footer-bottom mb-0 text-white">
    Built with ❤️ for humanity
  </p>
</Col>

          </Row>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
