import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Heart, User, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AppNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/become-a-donor", label: "Become Donor" },
    { path: "/stories", label: "Stories" },
    { path: "/directory", label: "Directory" },
    { path: "/faq", label: "FAQ" },
    { path: "/contact", label: "Contact" },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <Navbar
      expand="md"
      fixed="top"
      bg="light"
      variant="light"
      className={isScrolled ? "shadow-sm" : ""}
    >
      <Container>
        {/* Logo */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <Heart size={28} color="green" className="me-2" />
          <span className="fw-bold fs-4">OrganLink</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Nav Links */}
          <Nav className="me-auto">
            {navLinks.map((link) => (
              <Nav.Link
                as={Link}
                key={link.path}
                to={link.path}
                active={location.pathname === link.path}
              >
                {link.label}
              </Nav.Link>
            ))}
          </Nav>

          {/* Right Side */}
          <Nav>
            {user ? (
              <>
                <Nav.Link as={Link} to="/dashboard" className="d-flex align-items-center">
                  <User size={18} className="me-1" /> Dashboard
                </Nav.Link>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="d-flex align-items-center ms-2"
                  onClick={handleLogout}
                >
                  <LogOut size={18} className="me-1" /> Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
                <Button
                  as={Link}
                  to="/register"
                  variant="success"
                  size="sm"
                  className="ms-2"
                >
                  Register
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
